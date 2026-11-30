import 'server-only';

import { createHash, createHmac, randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifySession } from './admin-auth.mjs';
import { AdminStoreError, gateway, storeConfigured } from './admin-store.mjs';
import { WEB3FORMS_ACCESS_KEY, SITE_URL } from './config';

export function adminConfigured() {
  return storeConfigured() && /^[a-f0-9]{32}:[a-f0-9]{64}$/.test(process.env.ITO_ADMIN_PASSWORD_HASH ?? '')
    && (process.env.ITO_ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  return verifySession((await cookies()).get(ADMIN_COOKIE)?.value, process.env.ITO_ADMIN_SESSION_SECRET);
}

export function privateJson(payload: unknown, status = 200) {
  return Response.json(payload, { status, headers: {
    'Cache-Control': 'private, no-store, max-age=0', Pragma: 'no-cache', Vary: 'Cookie',
    'X-Robots-Tag': 'noindex, nofollow, noarchive', 'X-Content-Type-Options': 'nosniff',
  } });
}

export async function readJson(request: Request, limit = 16384): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('invalid-body');
  if (Number(request.headers.get('content-length')) > limit) throw new Error('invalid-body');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('invalid-body');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) { await reader.cancel(); throw new Error('invalid-body'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid-body');
  return parsed;
}

export function digest(value: string) { return createHash('sha256').update(value).digest('hex'); }

export async function allowedRequest(request: Request, kind: 'login' | 'form' | 'feedback') {
  // Vercel supplies the forwarded client address. Only a keyed digest is stored,
  // and the shared login bucket also bounds attempts across rotating addresses.
  const address = kind === 'login' ? 'all-admin-logins' :
    (request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim().slice(0, 128);
  const secret = process.env.ITO_ADMIN_SESSION_SECRET;
  if (!secret || !storeConfigured()) return false;
  const bucket = createHmac('sha256', secret).update(`${kind}:${address}`).digest('hex');
  const result = await gateway('rate', { kind, bucket }) as { allowed?: boolean };
  return result.allowed === true;
}

export function validId(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function validRevision(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function storeErrorResponse(error: unknown) {
  if (error instanceof AdminStoreError) {
    return privateJson({ error: error.code }, error.code === 'record-not-found' ? 404 : 409);
  }
  return privateJson({ error: 'unavailable' }, 503);
}

type NotificationLead = {
  id: string; revision: number;
  notification_status: string; notification_attempts: number;
};

/** A conditional claim prevents overlapping sends; provider acceptance is not inbox delivery. */
export async function notifyStoredLead(id: string, revision?: number) {
  const claimId = randomUUID();
  const claim = await gateway('claim-notification', { id, claimId, ...(revision === undefined ? {} : { revision }) }) as {
    claimed: boolean; lead: NotificationLead; leaseUntil?: string; reason?: string;
  };
  if (!claim.claimed) return { lead: claim.lead, attempted: false, reason: claim.reason };
  // Do not start external work with a claim too close to expiry to cover the request.
  if (!claim.leaseUntil || Date.parse(claim.leaseUntil) - Date.now() < 15000) throw new Error('notification-lease-expired');
  let status: 'accepted' | 'failed' = 'failed';
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(8000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: SITE_URL },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'New enquiry in the ITO inbox',
        from_name: 'Itinerary of Türkiye',
        message: `An enquiry was saved. Sign in to the ITO inbox to review it: ${SITE_URL}/admin`,
      }),
    });
    if (response.ok && (await response.json())?.success === true) status = 'accepted';
  } catch { /* The saved enquiry remains available if the provider is unavailable. */ }
  try {
    const result = await gateway('notify', { id, status, claimId }) as { lead: NotificationLead };
    return { lead: result.lead, attempted: true, providerAccepted: status === 'accepted' };
  } catch {
    // An unknown tracking result must not be labelled sent or trigger an immediate duplicate.
    console.error('ITO notification tracking update failed');
    return { lead: claim.lead, attempted: true, providerAccepted: status === 'accepted', trackingPending: true };
  }
}
