import assert from 'node:assert/strict';
import test from 'node:test';
import { isTestLead, leadGate, reportSince, weekStart, weeklyReport } from '../../lib/lead-report.mjs';

// Saturday 26 December 2026, 21:00 UTC: already Sunday 27 December in Istanbul.
const now = Date.parse('2026-12-26T21:00:00Z');
const lead = (created_at, extra = {}) => ({ created_at, page: '/', locale: 'en', interest: 'Tourism',
  name: 'Sample Visitor', email: 'visitor@mail.example.org', ...extra });

test('weeks run Monday to Sunday on Istanbul time', () => {
  assert.equal(new Date(weekStart(now)).toISOString(), '2026-12-20T21:00:00.000Z');
  assert.equal(weekStart(Date.parse('2026-12-20T20:59:59Z')), Date.parse('2026-12-13T21:00:00Z'));
  assert.equal(new Date(reportSince(now, 4)).toISOString(), '2026-11-22T21:00:00.000Z');
  const { weeks, timezone } = weeklyReport([], { now });
  assert.equal(timezone, 'Europe/Istanbul');
  assert.deepEqual(weeks.map(week => [week.from, week.to, week.complete]), [
    ['2026-12-21', '2026-12-27', false], ['2026-12-14', '2026-12-20', true], ['2026-12-07', '2026-12-13', true],
    ['2026-11-30', '2026-12-06', true], ['2026-11-23', '2026-11-29', true],
  ]);
});

test('each entry point is recognised from what the form saved', () => {
  assert.equal(leadGate({ page: '/#quote', tripNote: 'Need: A trip.\nQuote review request' }), 'quote');
  assert.equal(leadGate({ page: '/clinic-quote-check', tripNote: 'Quote review request. Travel date not asked.\n\nPrice: 1,990' }), 'quote');
  assert.equal(leadGate({ page: '/#call', tripNote: '15-minute video call request' }), 'call');
  assert.equal(leadGate({ page: '/', tripNote: 'Fit check: two travellers. Suggested level: Planned.' }), 'fit-check');
  assert.equal(leadGate({ page: '/the-ito-list/compare', tripNote: 'I am comparing these on the ITO List: A, B.' }), 'compare');
  assert.equal(leadGate({ page: '/contact', interest: 'Other', question: 'Hello' }), 'question');
  assert.equal(leadGate({ page: '/de', interest: 'Tourism' }), 'form');
});

test('trial submissions are recognised and real names are not', () => {
  for (const name of ['ITO site testi (silinebilir)', 'ITO form test', 'Test', 'deneme kaydı']) assert.equal(isTestLead({ name }), true, name);
  for (const name of ['Sample Visitor', 'Tester Jones', 'Contessa Rossi', 'Protest Lee']) assert.equal(isTestLead({ name, email: 'a@mail.example.org' }), false, name);
  assert.equal(isTestLead({ name: 'Anyone', email: 'someone@example.com' }), true);
  assert.equal(isTestLead({ name: 'Anyone', email: 'ItineraryOfTurkiye@gmail.com' }), true);
});

test('counts are grouped by week, page, language and entry point without visitor details', () => {
  const report = weeklyReport([
    lead('2026-12-26T10:00:00Z', { page: '/#quote', tripNote: 'Quote review request' }),
    lead('2026-12-25T10:00:00Z', { page: '/de', locale: 'de' }),
    lead('2026-12-24T10:00:00Z', { page: '/de', locale: 'de' }),
    lead('2026-12-26T12:00:00Z', { name: 'ITO form test' }),
    lead('2026-12-20T20:00:00Z', { page: '/contact', interest: 'Other' }),
    lead('2026-10-01T10:00:00Z'),
    lead('2026-12-27T10:00:00Z'),
    lead('not a date'),
  ], { now });
  const [running, last] = report.weeks;
  assert.equal(running.total, 3);
  assert.equal(running.tests, 1);
  assert.deepEqual(running.pages, [{ key: '/de', count: 2 }, { key: '/#quote', count: 1 }]);
  assert.deepEqual(running.locales, [{ key: 'de', count: 2 }, { key: 'en', count: 1 }]);
  assert.deepEqual(running.gates, [{ key: 'form', count: 2 }, { key: 'quote', count: 1 }]);
  assert.equal(last.total, 1);
  assert.deepEqual(last.gates, [{ key: 'question', count: 1 }]);
  assert.equal(report.weeks.slice(2).every(week => week.total === 0), true);
  assert.doesNotMatch(JSON.stringify(report), /Sample Visitor|mail\.example\.org|ITO form test/);
});
