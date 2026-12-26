import { acceptsMutation } from '@/lib/admin-auth.mjs';
import { gateway } from '@/lib/admin-store.mjs';
import { adminConfigured, allowedRequest, digest, privateJson, readJson, validId } from '@/lib/admin-server';
import { leadEmail, normalizeLead, validateLeadStep } from '@/lib/lead-form.mjs';
import { WEB3FORMS_ACCESS_KEY, SITE_URL } from '@/lib/config';
import { coreLocales } from '@/lib/i18n/locales.mjs';

export const runtime = 'nodejs';
export const maxDuration = 30;

// Web3Forms refuses submissions made from a server on its free plan (403), so
// the route hands the ready email back and the visitor's browser delivers it.
function teamEmail(lead: Record<string, unknown>) {
  return {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: 'Itinerary of Türkiye',
    ...leadEmail(lead, { locale: String(lead.locale), page: String(lead.page), adminUrl: `${SITE_URL}/admin` }),
  };
}

export async function POST(request: Request) {
  if (!acceptsMutation(request)) return privateJson({ error: 'forbidden' }, 403);
  // A saved enquiry needs a configured inbox that the operator can access.
  if (!adminConfigured()) return privateJson({ error: 'unavailable' }, 503);
  try {
    const body = await readJson(request);
    if (typeof body.website === 'string' && body.website.trim()) return privateJson({ success: true });
    const data = normalizeLead(body);
    const errors = Object.assign({}, ...[1, 2, 3].map(step => validateLeadStep(body, step)));
    if (Object.keys(errors).length || !validId(body.requestId)
      || !['Tourism', 'Other'].includes(data.interest)
      || !coreLocales().some((language) => language.code === String(body.locale))
      || typeof body.page !== 'string' || !body.page.startsWith('/') || body.page.startsWith('//') || body.page.length > 512) return privateJson({ error: 'invalid-input' }, 400);
    if (!(await allowedRequest(request, 'form'))) return privateJson({ error: 'try-later' }, 429);
    const payload = { ...data, locale: body.locale, page: body.page, requestId: body.requestId };
    const saved = await gateway('create', { ...payload, request_hash: digest(JSON.stringify(payload)) }) as { id?: string; inserted?: boolean };
    if (!saved.id) throw new Error('not-saved');
    // A repeated request identity is accepted without a second email.
    return privateJson(saved.inserted ? { success: true, email: teamEmail(payload) } : { success: true });
  } catch { return privateJson({ error: 'unavailable' }, 503); }
}
