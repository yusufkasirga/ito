const CONTACT_METHODS = new Set(['Email', 'WhatsApp', 'Phone call', 'Video meeting']);
const EMAIL_CONTACTS = new Set(['Email', 'Video meeting']);
const PHONE_CONTACTS = new Set(['WhatsApp', 'Phone call']);

export const LEAD_TIMELINES = ['Within 2 weeks', '2–4 weeks', '1–2 months', '2–3 months', '3–6 months', 'More than 6 months', 'Exploratory only'];
const SAMPLE_STYLES = new Map([
  ['istanbul-3-days', ''],
  ['istanbul-food-days', 'food'],
  ['kas-3-days', 'coast'],
  ['turkiye-5-days', 'culture'],
  ['istanbul-car-free-family', 'family'],
]);
export const TRIP_DETAILS = {
  groupSize: ['1', '2', '3–5', '6–9', '10+'],
  destination: ['istanbul', 'cappadocia', 'aegean', 'mediterranean', 'multiple', 'other', 'undecided'],
  support: ['route', 'stay', 'transport', 'whole-trip'],
  tripSample: [...SAMPLE_STYLES.keys()],
};
export const TRIP_STYLES = ['culture', 'food', 'coast', 'family'];
export const LEAD_DETAIL_FIELDS = [...Object.keys(TRIP_DETAILS), 'question', 'tripStyles', 'tripNote'];
export const QUESTION_LIMIT = 800;
// The note also carries a clinic's pasted offer, which is often longer than a question.
export const NOTE_LIMIT = 4000;
const GENERAL_ENQUIRY_TIMELINE = 'Exploratory only';

export function readTripContext(search) {
  const params = new URLSearchParams(search);
  const requestedStyle = params.get('style');
  const sample = params.get('sample');
  const style = TRIP_STYLES.includes(requestedStyle) ? requestedStyle : SAMPLE_STYLES.get(sample);
  return {
    ...(style ? { tripStyles: style } : {}),
    ...(SAMPLE_STYLES.has(sample) ? { tripSample: sample } : {}),
  };
}

export function normalizeLead(data) {
  const normalized = Object.fromEntries(
    ['interest', 'country', 'timeline', 'contact', 'name', 'email', 'phone']
      .map((field) => [field, typeof data[field] === 'string' ? data[field].trim() : '']),
  );
  // Older inbox readers expect an existing timeline code even for a general enquiry.
  if (normalized.interest === 'Other' && !normalized.timeline) normalized.timeline = GENERAL_ENQUIRY_TIMELINE;
  // Keep the original field order and shape for replays from before details were added.
  for (const field of LEAD_DETAIL_FIELDS) {
    if (typeof data[field] === 'string' && data[field].trim()) normalized[field] = data[field].trim();
  }
  return normalized;
}

export function contactRequirements(contact) {
  return { email: EMAIL_CONTACTS.has(contact), phone: PHONE_CONTACTS.has(contact) };
}

function invalidMessage(input, value, allowed, limit) {
  return (input !== undefined && typeof input !== 'string')
    || (value && (!allowed || value.length > limit || [...value].some((character) => {
      const code = character.charCodeAt(0);
      return (code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127;
    })));
}

export function validateLeadStep(input, step, { requireQuestion = false } = {}) {
  const data = normalizeLead(input);
  const errors = {};
  if (step === 1 && (!data.interest || data.interest.length > 100)) errors.interest = 'select';
  if (step === 2) {
    if (!LEAD_TIMELINES.includes(data.timeline)) errors.timeline = 'select';
    for (const [field, options] of Object.entries(TRIP_DETAILS)) {
      if ((input[field] !== undefined && typeof input[field] !== 'string')
        || (data[field] && (data.interest !== 'Tourism' || !options.includes(data[field])))) errors[field] = 'select';
    }
    const styles = data.tripStyles?.split(',') ?? [];
    if ((input.tripStyles !== undefined && typeof input.tripStyles !== 'string')
      || (styles.length && (data.interest !== 'Tourism' || new Set(styles).size !== styles.length
        || styles.some(style => !TRIP_STYLES.includes(style))))) errors.tripStyles = 'select';
    if (invalidMessage(input.question, data.question, data.interest === 'Other', QUESTION_LIMIT)) errors.question = 'question';
    if (invalidMessage(input.tripNote, data.tripNote, data.interest === 'Tourism', NOTE_LIMIT)) errors.tripNote = 'question';
    if (requireQuestion && data.interest === 'Other' && !data.question && !errors.question) errors.question = 'required';
  }
  if (step === 3) {
    if (!data.name || data.name.length > 150) errors.name = 'required';
    if ((!data.country && data.interest !== 'Tourism') || data.country.length > 100) errors.country = 'required';
    if (!CONTACT_METHODS.has(data.contact)) errors.contact = 'select';
    const required = contactRequirements(data.contact);
    if (required.email && !data.email) errors.email = 'required';
    else if (data.email && (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) errors.email = 'email';
    if (required.phone && !data.phone) errors.phone = 'required';
    else if (data.phone.length > 40 || (required.phone && !/^\+[1-9]\d{6,14}$/.test(data.phone.replace(/[\s().-]/g, '')))) errors.phone = 'phone';
  }
  return errors;
}

const EMAIL_LABELS = [
  ['name', 'Ad'], ['email', 'E-posta'], ['phone', 'Telefon'], ['contact', 'Tercih ettiği iletişim'],
  ['country', 'Ülke'], ['interest', 'Konu'], ['timeline', 'Zamanlama'], ['destination', 'Bölge'],
  ['groupSize', 'Kişi sayısı'], ['support', 'İstediği destek'], ['tripStyles', 'Gezi tarzı'],
  ['tripSample', 'İncelediği örnek plan'], ['tripNote', 'Gezi notu'], ['question', 'Sorusu'],
];

/**
 * The team works from its mailbox, so the notification carries the whole
 * enquiry. `replyto` lets the operator answer the visitor straight from it.
 */
export function leadEmail(input, { locale = '', page = '', adminUrl = '' } = {}) {
  const data = normalizeLead(input);
  const lines = EMAIL_LABELS.filter(([field]) => data[field]).map(([field, label]) => `${label}: ${data[field]}`);
  if (page) lines.push(`Sayfa: ${page}${locale ? ` (${locale})` : ''}`);
  if (adminUrl) lines.push('', `Panel kaydı: ${adminUrl}`);
  const topic = [data.interest, data.destination, data.timeline].filter(Boolean).join(' · ');
  return {
    subject: `Yeni başvuru: ${data.name}${topic ? ` · ${topic}` : ''}`.replace(/[\r\n]+/g, ' ').slice(0, 200),
    message: lines.join('\n'),
    ...(data.email ? { replyto: data.email } : {}),
  };
}

/** Only resolves when the site's intake endpoint explicitly confirms acceptance. */
export async function sendLead(input, {
  requestId,
  locale = 'en',
  page = '-',
  website = '',
  fetchImpl = globalThis.fetch,
  timeoutMs = 15000,
} = {}) {
  const data = normalizeLead(input);
  const errors = Object.assign({}, ...[1, 2, 3].map((step) => validateLeadStep(input, step)));
  if (Object.keys(errors).length) throw new Error('invalid-form');
  const submissionId = requestId ?? globalThis.crypto.randomUUID();
  if (typeof submissionId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(submissionId)) throw new Error('invalid-request-id');
  const controller = new AbortController();
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error('request-timeout'));
    }, timeoutMs);
  });
  let email;
  try {
    email = await Promise.race([
      (async () => {
        const response = await fetchImpl('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            ...data,
            locale,
            page,
            requestId: submissionId,
            website,
          }),
        });
        if (!response.ok) throw new Error('provider-http-error');
        const result = await response.json();
        if (result?.success !== true) throw new Error('provider-rejected');
        return result.email;
      })(),
      timeout,
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
  await deliverEmail(email, fetchImpl);
}

export const EMAIL_ENDPOINT = 'https://api.web3forms.com/submit';

// The enquiry is already saved when this runs. The email service only accepts
// browser submissions, so the saved enquiry's email leaves from here; a failure
// never turns a saved enquiry into an error for the visitor.
async function deliverEmail(email, fetchImpl) {
  if (!email || typeof email !== 'object' || typeof email.access_key !== 'string') return;
  try {
    await fetchImpl(EMAIL_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      keepalive: true,
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify(email),
    });
  } catch { /* the saved enquiry stays in the team inbox */ }
}
