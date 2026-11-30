import assert from 'node:assert/strict';
import test from 'node:test';
import { validArticleFeedback } from '../../lib/article-feedback-contract.mjs';
import { ArticleFeedbackConflict, articleFeedbackConfigured, articleFeedbackStore } from '../../lib/article-feedback-store.mjs';

const env = { ITO_FEEDBACK_ENABLED: 'true', BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_teststore_test_only_dummy_token',
  ITO_ADMIN_SESSION_SECRET: 'test-only-secret-at-least-thirty-two-characters', ITO_ADMIN_PASSWORD_HASH: `${'a'.repeat(32)}:${'b'.repeat(64)}` };
const now = Date.parse('2026-11-30T10:00:00Z');
const input = { requestId: '00000000-0000-4000-8000-000000000001', path: '/blog/test-guide', locale: 'en',
  revision: 'a'.repeat(64), helpful: false, reason: 'missing-information' };

function fakeBlob() {
  const files = new Map();
  const calls = [];
  const seed = (path, data, uploadedAt = now) => files.set(path, { body: typeof data === 'string' ? data : JSON.stringify(data), uploadedAt: new Date(uploadedAt) });
  const sdk = {
    async put(path, body, options) {
      calls.push({ method: 'put', path, options });
      if (files.has(path)) throw new Error('exists');
      seed(path, body);
    },
    async get(path, options) {
      calls.push({ method: 'get', path, options });
      const record = files.get(path);
      return record ? { statusCode: 200, stream: new Response(record.body).body, blob: { pathname: path, size: Buffer.byteLength(record.body) } } : null;
    },
    async list(options) {
      calls.push({ method: 'list', options });
      const all = [...files].filter(([path]) => path.startsWith(options.prefix)).sort(([a], [b]) => a.localeCompare(b));
      const start = Number(options.cursor ?? 0);
      const selected = all.slice(start, start + options.limit);
      return { blobs: selected.map(([pathname, record]) => ({ pathname, uploadedAt: record.uploadedAt })),
        hasMore: start + selected.length < all.length, cursor: String(start + selected.length) };
    },
  };
  return { files, calls, seed, sdk, options: { env, blobImpl: sdk, now: () => now } };
}

test('article feedback is off by default and missing operational configuration performs no storage work', async () => {
  for (const patch of [{ ITO_FEEDBACK_ENABLED: undefined }, { ITO_FEEDBACK_ENABLED: 'false' },
    { BLOB_READ_WRITE_TOKEN: '' }, { ITO_ADMIN_PASSWORD_HASH: '' }, { ITO_ADMIN_SESSION_SECRET: 'short' }]) {
    const mock = fakeBlob();
    const disabled = { ...env, ...patch };
    assert.equal(articleFeedbackConfigured(disabled), false);
    await assert.rejects(articleFeedbackStore('save', input, { ...mock.options, env: disabled }), /article-feedback-unavailable/);
    assert.equal(mock.calls.length, 0);
  }
  assert.equal(articleFeedbackConfigured(env), true);
});

test('the feedback contract rejects personal fields, arbitrary text, query strings and inconsistent choices', () => {
  assert.equal(validArticleFeedback(input), true);
  assert.equal(validArticleFeedback({ ...input, helpful: true, reason: 'answered' }), true);
  for (const bad of [null, [], { ...input, email: 'visitor@example.test' }, { ...input, comment: 'A free-text answer' },
    { ...input, reason: 'Someone typed this' }, { ...input, helpful: 'false' }, { ...input, helpful: true },
    { ...input, reason: 'answered' }, { ...input, locale: 'ru' }, { ...input, revision: 'today' },
    { ...input, requestId: '../escape' }, { ...input, path: '/blog/test-guide?email=visitor@example.test' },
    { ...input, path: '/blog/test-guide#section' }, { ...input, path: '//example.test/blog/test-guide' },
    { ...input, path: '/blog/../test-guide' }, { ...input, path: '/admin' }]) assert.equal(validArticleFeedback(bad), false);
});

test('immutable private feedback stores only its fixed schema and identical retries work across dates', async () => {
  const mock = fakeBlob();
  assert.deepEqual(await articleFeedbackStore('save', input, mock.options), { recorded: true, inserted: true });
  const first = [...mock.files.values()][0].body;
  const record = JSON.parse(first);
  assert.deepEqual(Object.keys(record).sort(), ['created_at', 'helpful', 'id', 'locale', 'path', 'reason', 'revision', 'schema_version']);
  assert.equal(record.created_at, new Date(now).toISOString());
  assert.deepEqual(await articleFeedbackStore('save', input, { ...mock.options, now: () => now + 86400000 }), { recorded: true, inserted: false });
  assert.equal(mock.files.size, 1);
  assert.equal([...mock.files.values()][0].body, first);
  for (const call of mock.calls) {
    assert.equal(call.options.access, 'private');
    if (call.method === 'put') { assert.equal(call.options.allowOverwrite, false); assert.equal(call.options.addRandomSuffix, false); }
    else assert.equal(call.options.useCache, false);
  }
});

test('concurrent votes with one identity store one event and mismatching replays cannot rewrite it', async () => {
  const mock = fakeBlob();
  const results = await Promise.all([articleFeedbackStore('save', input, mock.options), articleFeedbackStore('save', input, mock.options)]);
  assert.equal(results.filter(result => result.inserted).length, 1);
  await assert.rejects(articleFeedbackStore('save', { ...input, helpful: true, reason: 'answered' }, mock.options),
    error => error instanceof ArticleFeedbackConflict);
  assert.equal(JSON.parse([...mock.files.values()][0].body).helpful, false);
});

test('storage errors never become recorded votes or reveal provider credentials', async () => {
  const mock = fakeBlob();
  mock.sdk.put = async () => { throw new Error(`private ${env.BLOB_READ_WRITE_TOKEN}`); };
  await assert.rejects(articleFeedbackStore('save', input, mock.options), error => error.message === 'article-feedback-unavailable' && error.cause === undefined);
  assert.equal(mock.files.size, 0);
  mock.seed(`ito/article-feedback/${input.requestId}.json`, '{invalid-json');
  await assert.rejects(articleFeedbackStore('summary', {}, mock.options), /article-feedback-unavailable/);
});

test('summary counts source revisions separately and reads at most 500 feedback documents', async () => {
  const mock = fakeBlob();
  for (let i = 0; i < 520; i++) {
    const id = `00000000-0000-4000-8000-${i.toString().padStart(12, '0')}`;
    mock.seed(`ito/article-feedback/${id}.json`, { schema_version: 1, id, path: input.path, locale: 'en',
      revision: (i % 2 ? 'a' : 'b').repeat(64), helpful: i % 2 === 0, reason: i % 2 === 0 ? 'answered' : 'outdated',
      created_at: new Date(now + i).toISOString() }, now + i);
  }
  const result = await articleFeedbackStore('summary', {}, mock.options);
  assert.equal(result.sampled, 500);
  assert.equal(result.helpful, 250);
  assert.equal(result.notHelpful, 250);
  assert.equal(result.rows.length, 2);
  assert.equal(result.sampleLimited, true);
  assert.equal(result.scanLimitReached, false);
  assert.equal(mock.calls.filter(call => call.method === 'get').length, 500);
  assert.ok(result.rows.every(row => !Object.hasOwn(row, 'id')));
});

test('empty summary is explicit and malformed paginated responses cannot loop indefinitely', async () => {
  const mock = fakeBlob();
  const result = await articleFeedbackStore('summary', {}, mock.options);
  assert.equal(result.sampled, 0);
  assert.deepEqual(result.rows, []);
  mock.sdk.list = async () => ({ blobs: [], hasMore: true, cursor: 'next' });
  await assert.rejects(articleFeedbackStore('summary', {}, mock.options), /article-feedback-unavailable/);
});

test('summary stops metadata traversal at its cap and labels the incomplete sample', async () => {
  const mock = fakeBlob();
  for (let i = 0; i < 2001; i++) {
    const id = `00000000-0000-4000-8000-${i.toString().padStart(12, '0')}`;
    mock.seed(`ito/article-feedback/${id}.json`, { schema_version: 1, id, path: input.path, locale: input.locale,
      revision: input.revision, helpful: true, reason: 'answered', created_at: new Date(now + i).toISOString() }, now + i);
  }
  const result = await articleFeedbackStore('summary', {}, mock.options);
  assert.equal(result.scanLimitReached, true);
  assert.equal(result.sampleLimited, true);
  assert.equal(result.sampled, 500);
  assert.equal(mock.calls.filter(call => call.method === 'list').length, 4);
  assert.equal(mock.calls.filter(call => call.method === 'get').length, 500);
});

test('a stalled feedback write aborts at its deadline and cannot be reported as a success', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const mock = fakeBlob();
  let signal;
  mock.sdk.put = async (_path, _body, options) => { signal = options.abortSignal; return new Promise(() => {}); };
  const rejected = assert.rejects(articleFeedbackStore('save', input, mock.options), /article-feedback-unavailable/);
  t.mock.timers.tick(10000);
  await rejected;
  assert.equal(signal.aborted, true);
});
