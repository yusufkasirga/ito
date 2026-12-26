import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'content', 'ito-list');
const read = (file) => JSON.parse(readFileSync(path.join(dir, file), 'utf8'));
const files = readdirSync(dir).filter((file) => file.endsWith('.json') && !file.startsWith('_'));
const statuses = new Set(['verified', 'stated', 'partial', 'open']);
const https = (value) => typeof value === 'string' && value.startsWith('https://');

test('the sitemap index names every ITO List record, once', () => {
  const index = read('_index.json');
  assert.deepEqual(index.map((row) => row.id).sort(), files.map((file) => file.replace(/\.json$/, '')).sort());
  for (const row of index) assert.equal(row.checkedISO, read(`${row.id}.json`).checkedISO);
});

test('every ITO List record is sourced, dated and honest about its tier', () => {
  for (const file of files) {
    const entry = read(file);
    assert.equal(`${entry.id}.json`, file);
    assert.match(entry.checkedISO, /^\d{4}-\d{2}-\d{2}$/, file);
    assert.ok(['hair', 'dental', 'hotel', 'restaurant', 'transfer'].includes(entry.category), file);
    assert.ok(entry.summary.length >= 80 && entry.unknowns.length >= 1 && entry.ask.length >= 1 && entry.checks.length >= 2, file);
    for (const item of entry.independent) assert.ok(item.text && https(item.source?.url), `${file}: independent statements need an HTTPS source`);
    for (const check of entry.checks) assert.ok(statuses.has(check.status) && check.note, file);
    for (const review of entry.reviews) assert.ok(https(review.url), file);
    if (entry.officialUrl !== null) assert.ok(https(entry.officialUrl), file);
    // A place is on the list only when an independent source backs it and no
    // entry question beyond the local-clientele measure is still open.
    if (entry.tier === 'list') {
      assert.ok(entry.independent.length >= 1, file);
      assert.ok(entry.checks.filter((check) => check.status !== 'verified').length <= (entry.category === 'restaurant' ? 1 : 0), `${file}: open questions on a listed place`);
    }
  }
});

test('scan counts add up', () => {
  for (const row of read('_scan.json').categories) {
    const out = row.eliminated.reduce((sum, item) => sum + item.count, 0);
    assert.equal(row.published + row.pending + out, row.examined, row.category);
    assert.equal(row.onList + row.reviewed, row.published, row.category);
    assert.equal(files.filter((file) => read(file).category === row.category).length, row.published, row.category);
  }
});
