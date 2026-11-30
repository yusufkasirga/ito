import { acceptsMutation } from '@/lib/admin-auth.mjs';
import { gateway } from '@/lib/admin-store.mjs';
import { adminConfigured, allowedRequest, digest, notifyStoredLead, privateJson, readJson, storeErrorResponse, validId } from '@/lib/admin-server';
import { normalizeLead, validateLeadStep } from '@/lib/lead-form.mjs';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!acceptsMutation(request)) return privateJson({ error: 'forbidden' }, 403);
  // A saved enquiry needs a configured inbox that the operator can access.
  if (!adminConfigured()) return privateJson({ error: 'unavailable' }, 503);
  try {
    const body = await readJson(request);
    if (typeof body.website === 'string' && body.website.trim()) return privateJson({ success: true });
    const data = normalizeLead(body);
    const errors = Object.assign({}, ...[1, 2, 3].map(step => validateLeadStep(data, step)));
    if (Object.keys(errors).length || !validId(body.requestId)
      || !['Tourism', 'Other'].includes(data.interest)
      || !['Within 2 weeks', '1–2 months', '3–6 months', 'Exploratory only'].includes(data.timeline)
      || !['en', 'de', 'ru'].includes(String(body.locale))
      || typeof body.page !== 'string' || !body.page.startsWith('/') || body.page.startsWith('//') || body.page.length > 512) return privateJson({ error: 'invalid-input' }, 400);
    if (!(await allowedRequest(request, 'form'))) return privateJson({ error: 'try-later' }, 429);
    const payload = { ...data, locale: body.locale, page: body.page, requestId: body.requestId };
    const saved = await gateway('create', { ...payload, request_hash: digest(JSON.stringify(payload)) }) as { id?: string; inserted?: boolean; notification_status?: string };
    if (!saved.id) throw new Error('not-saved');
    if (saved.inserted || ['pending', 'sending'].includes(saved.notification_status ?? '')) {
      try { await notifyStoredLead(saved.id); }
      catch { console.error('ITO notification needs operator review'); }
    }
    // A saved enquiry is accepted even if its secondary email notification fails.
    return privateJson({ success: true, status: 'recorded' });
  } catch (error) { return storeErrorResponse(error); }
}
