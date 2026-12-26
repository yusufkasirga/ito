// Weekly enquiry counts for the team: which page, language and entry point
// brought each enquiry. The output holds counts only, never a visitor's details.

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
// The team works on Istanbul time (UTC+3 all year), so weeks run Monday to Sunday there.
const ISTANBUL_OFFSET_MS = 3 * 60 * 60 * 1000;
// 1 January 1970 was a Thursday; the first Monday in Istanbul time started here.
const FIRST_MONDAY_MS = 4 * 24 * 60 * 60 * 1000 - ISTANBUL_OFFSET_MS;
const TEST_NAME = /(^|[^\p{L}])(test|testi|testing|deneme|silinebilir)([^\p{L}]|$)/iu;
const TEST_EMAIL = /@(example\.[a-z]+|[^@]+\.test|[^@]+\.invalid)$|^itineraryofturkiye@gmail\.com$/i;

export const REPORT_GATES = ['quote', 'call', 'fit-check', 'compare', 'question', 'form'];

/** The team's own trial submissions are kept out of the counts. */
export function isTestLead(lead) {
  return TEST_NAME.test(String(lead?.name ?? '')) || TEST_EMAIL.test(String(lead?.email ?? '').trim());
}

/** Which of the site's entry points an enquiry came through. */
export function leadGate(lead) {
  const note = String(lead?.tripNote ?? '');
  const page = String(lead?.page ?? '');
  if (page.endsWith('#quote') || note.includes('Quote review request')) return 'quote';
  if (page.endsWith('#call') || note.includes('15-minute video call request')) return 'call';
  if (note.includes('Fit check:')) return 'fit-check';
  if (note.includes('I am comparing these on the ITO List')) return 'compare';
  if (lead?.interest === 'Other') return 'question';
  return 'form';
}

export function weekStart(time) {
  return FIRST_MONDAY_MS + Math.floor((time - FIRST_MONDAY_MS) / WEEK_MS) * WEEK_MS;
}

/** The earliest moment a report over `weeks` complete weeks needs. */
export function reportSince(now, weeks = 4) {
  return weekStart(now) - weeks * WEEK_MS;
}

function istanbulDate(time) {
  return new Date(time + ISTANBUL_OFFSET_MS).toISOString().slice(0, 10);
}

function ranked(counts) {
  return [...counts].map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

function emptyWeek(start, complete) {
  return { from: istanbulDate(start), to: istanbulDate(start + WEEK_MS - 1), complete, total: 0, tests: 0,
    pages: new Map(), locales: new Map(), gates: new Map() };
}

/**
 * Counts per Istanbul week, newest first: the running week, then `weeks` complete ones.
 * `leads` need only created_at, page, locale, interest, tripNote, name and email.
 */
export function weeklyReport(leads, { now = Date.now(), weeks = 4 } = {}) {
  const current = weekStart(now);
  const buckets = new Map();
  for (let index = 0; index <= weeks; index += 1) {
    const start = current - index * WEEK_MS;
    buckets.set(start, emptyWeek(start, index > 0));
  }
  for (const lead of leads) {
    const created = Date.parse(lead?.created_at);
    if (!Number.isFinite(created) || created > now) continue;
    const bucket = buckets.get(weekStart(created));
    if (!bucket) continue;
    if (isTestLead(lead)) { bucket.tests += 1; continue; }
    bucket.total += 1;
    for (const [counts, key] of [[bucket.pages, String(lead.page)], [bucket.locales, String(lead.locale)], [bucket.gates, leadGate(lead)]]) {
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return {
    generated_at: new Date(now).toISOString(),
    timezone: 'Europe/Istanbul',
    weeks: [...buckets.values()].map(week => ({ ...week,
      pages: ranked(week.pages), locales: ranked(week.locales), gates: ranked(week.gates) })),
  };
}
