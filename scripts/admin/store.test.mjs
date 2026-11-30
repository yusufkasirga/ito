import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { BlobPreconditionFailedError } from '@vercel/blob';
import { AdminStoreError, gateway, getBlobCredentials, storeConfigured } from '../../lib/admin-store.mjs';

const env = { BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_teststore_test_only_dummy_token' };
const time = 1_800_000_000_000;
const id = '00000000-0000-4000-8000-000000000001';
const valid = { interest: 'Tourism', country: 'Germany', timeline: '1–2 months', contact: 'Email',
  name: 'Test Visitor', email: 'visitor@example.test', phone: '', locale: 'de', page: '/de',
  requestId: id, request_hash: 'a'.repeat(64) };
const pathname = `ito/leads/${id}.json`;
const claimId = '00000000-0000-4000-8000-000000000010';
const nextClaimId = '00000000-0000-4000-8000-000000000011';

function fakeBlob() {
  const files = new Map();
  const calls = [];
  let sequence = 0;
  function seed(name, data, uploadedAt = time) {
    const record = { body: typeof data === 'string' ? data : JSON.stringify(data), etag: `"${++sequence}"`, uploadedAt: new Date(uploadedAt) };
    files.set(name, record);
    return record;
  }
  const sdk = {
    async get(name, options) {
      calls.push({ method: 'get', name, options });
      const record = files.get(name);
      if (!record) return null;
      return { statusCode: 200, stream: new Response(record.body).body,
        blob: { pathname: name, etag: record.etag, size: Buffer.byteLength(record.body) } };
    },
    async put(name, body, options) {
      calls.push({ method: 'put', name, options, body });
      const existing = files.get(name);
      if (options.ifMatch && existing?.etag !== options.ifMatch) throw new BlobPreconditionFailedError();
      if (existing && !options.allowOverwrite) throw new Error('already exists');
      const result = seed(name, body);
      return { pathname: name, etag: result.etag };
    },
    async list(options) {
      calls.push({ method: 'list', options });
      const all = [...files].filter(([name]) => name.startsWith(options.prefix)).sort(([a], [b]) => a.localeCompare(b));
      const offset = Number(options.cursor ?? 0);
      const count = Math.min(options.limit, 100);
      const selected = all.slice(offset, offset + count);
      return { blobs: selected.map(([name, file]) => ({ pathname: name, uploadedAt: file.uploadedAt })),
        hasMore: offset + count < all.length, cursor: String(offset + count) };
    },
  };
  return { files, calls, seed, sdk, options: { env, blobImpl: sdk, now: () => time } };
}

test('private immutable create and replay never expose storage details', async () => {
  const mock = fakeBlob();
  assert.deepEqual(await gateway('create', valid, mock.options), { id, inserted: true, notification_status: 'pending' });
  const first = mock.files.get(pathname).body;
  assert.deepEqual(await gateway('create', valid, mock.options), { id, inserted: false, notification_status: 'pending' });
  assert.equal(mock.files.get(pathname).body, first);
  await assert.rejects(gateway('create', { ...valid, request_hash: 'b'.repeat(64) }, mock.options), /^Error: admin-store-unavailable$/);
  assert.equal(mock.files.size, 1);
  const stored = JSON.parse(first);
  assert.equal(stored.name, valid.name);
  assert.equal(stored.request_hash, valid.request_hash);
  assert.equal(stored.status, 'new');
  assert.equal(stored.notes, '');
  for (const call of mock.calls) {
    assert.equal(call.options.token, env.BLOB_READ_WRITE_TOKEN);
    assert.ok(call.options.abortSignal instanceof AbortSignal);
    if (call.method === 'get') { assert.equal(call.options.access, 'private'); assert.equal(call.options.useCache, false); }
    if (call.method === 'put') {
      assert.equal(call.options.access, 'private'); assert.equal(call.options.allowOverwrite, false);
      assert.equal(call.options.addRandomSuffix, false);
    }
  }
});

test('two concurrent creates save one immutable record', async () => {
  const mock = fakeBlob();
  const outcomes = await Promise.all([gateway('create', valid, mock.options), gateway('create', valid, mock.options)]);
  assert.equal(outcomes.filter(result => result.inserted).length, 1);
  assert.equal(mock.files.size, 1);
});

test('stale admin edits cannot overwrite a concurrent operator update', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  let competed = false;
  const originalPut = mock.sdk.put;
  mock.sdk.put = async (name, body, options) => {
    if (options.ifMatch && !competed) {
      competed = true;
      mock.seed(name, { ...JSON.parse(mock.files.get(name).body), revision: 1, notes: 'Another operator replied' });
    }
    return originalPut(name, body, options);
  };
  await assert.rejects(gateway('update', { id, status: 'contacted', notes: 'Follow up tomorrow', revision: 0 }, mock.options),
    error => error instanceof AdminStoreError && error.code === 'stale-record');
  assert.equal(JSON.parse(mock.files.get(pathname).body).notes, 'Another operator replied');
  const { lead } = await gateway('update', { id, status: 'contacted', notes: 'Follow up tomorrow', revision: 1 }, mock.options);
  assert.equal(lead.revision, 2);
  assert.equal(lead.status, 'contacted');
  assert.equal(Object.hasOwn(lead, 'request_hash'), false);
  assert.ok(mock.calls.filter(call => call.method === 'put' && call.options.allowOverwrite).every(call => call.options.ifMatch));
});

test('rate counters enforce separate login, form and feedback caps without raw addresses', async () => {
  const mock = fakeBlob();
  const bucket = 'b'.repeat(64);
  for (const [kind, cap, duration] of [['login', 5, 900000], ['form', 10, 3600000], ['feedback', 30, 3600000]]) {
    for (let attempt = 0; attempt < cap; attempt += 1) assert.deepEqual(await gateway('rate', { kind, bucket }, mock.options), { allowed: true });
    assert.deepEqual(await gateway('rate', { kind, bucket }, mock.options), { allowed: false });
    assert.deepEqual(await gateway('rate', { kind, bucket }, { ...mock.options, now: () => time + duration }), { allowed: true });
  }
  for (const [name, record] of mock.files) {
    assert.match(name, /^ito\/rate\/(login|form|feedback)\/[a-f\d]{64}\/\d+\.json$/);
    assert.deepEqual(Object.keys(JSON.parse(record.body)).sort(), ['attempts', 'bucket', 'kind', 'window']);
  }
  await assert.rejects(gateway('rate', { kind: 'form', bucket: '192.0.2.1' }, mock.options), /admin-store-unavailable/);
});

test('concurrent rate calls cannot exceed the cap, including conditional-write races', async () => {
  const mock = fakeBlob();
  const payload = { kind: 'login', bucket: 'c'.repeat(64) };
  const results = await Promise.all(Array.from({ length: 12 }, () => gateway('rate', payload, mock.options)));
  const allowed = results.filter(result => result.allowed).length;
  const record = JSON.parse([...mock.files.values()][0].body);
  assert.ok(allowed >= 1 && allowed <= 5);
  assert.equal(record.attempts, allowed);
  for (let attempt = allowed; attempt < 5; attempt += 1) assert.equal((await gateway('rate', payload, mock.options)).allowed, true);
  assert.equal((await gateway('rate', payload, mock.options)).allowed, false);
});

test('list follows metadata cursors, loads only newest 200 and projects safe UI fields', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  const template = JSON.parse(mock.files.get(pathname).body);
  mock.files.clear();
  for (let index = 0; index < 205; index += 1) {
    const leadId = `00000000-0000-4000-8000-${index.toString().padStart(12, '0')}`;
    mock.seed(`ito/leads/${leadId}.json`, { ...template, id: leadId, name: `Visitor ${index}`,
      created_at: new Date(time + index * 1000).toISOString(), internal_secret: 'must not reach client' }, time + index * 1000);
  }
  mock.seed('ito/rate/login/unrelated.json', { private: true });
  const { leads } = await gateway('list', {}, mock.options);
  assert.equal(leads.length, 200);
  assert.equal(leads[0].name, 'Visitor 204');
  assert.equal(leads.at(-1).name, 'Visitor 5');
  assert.equal(mock.calls.filter(call => call.method === 'list').length, 3);
  assert.equal(mock.calls.filter(call => call.method === 'get').length, 200);
  for (const lead of leads) {
    assert.equal(Object.hasOwn(lead, 'request_hash'), false);
    assert.equal(Object.hasOwn(lead, 'internal_secret'), false);
    assert.equal(Object.hasOwn(lead, 'url'), false);
  }
});

test('rotating Vercel OIDC is resolved by the SDK instead of captured as a static token', async () => {
  const mock = fakeBlob();
  const oidcEnv = { BLOB_STORE_ID: 'store_testonly1234567890', VERCEL: '1' };
  assert.equal(storeConfigured(oidcEnv), true);
  assert.deepEqual(getBlobCredentials(oidcEnv), { storeId: oidcEnv.BLOB_STORE_ID });
  assert.equal(storeConfigured({ BLOB_STORE_ID: oidcEnv.BLOB_STORE_ID, VERCEL_OIDC_TOKEN: 'test-only-oidc' }), true);
  await gateway('list', {}, { ...mock.options, env: oidcEnv });
  assert.equal(mock.calls[0].options.storeId, oidcEnv.BLOB_STORE_ID);
  assert.equal(Object.hasOwn(mock.calls[0].options, 'token'), false);
  assert.equal(Object.hasOwn(mock.calls[0].options, 'oidcToken'), false);
});

test('missing configuration, unsupported actions and invalid input never write', async () => {
  for (const invalidEnv of [null, {}, { BLOB_READ_WRITE_TOKEN: '' }, { BLOB_READ_WRITE_TOKEN: 'short' },
    { BLOB_READ_WRITE_TOKEN: 'vercel_blob_client_not_a_server_token' }, { BLOB_STORE_ID: 'store_testonly1234567890' },
    { BLOB_STORE_ID: 'https://evil.example', VERCEL: '1' }]) {
    assert.equal(storeConfigured(invalidEnv), false);
    const mock = fakeBlob();
    await assert.rejects(gateway('list', {}, { ...mock.options, env: invalidEnv }), /admin-store-unavailable/);
    assert.equal(mock.calls.length, 0);
  }
  const mock = fakeBlob();
  for (const [action, payload] of [['delete', {}], ['list', null], ['list', []], ['list', { includeSecrets: true }],
    ['create', { ...valid, requestId: '../escape' }], ['create', { ...valid, status: 'closed' }],
    ['create', { ...valid, name: 'Untrimmed ' }], ['create', { ...valid, contact: 'Unknown' }],
    ['create', { ...valid, locale: 'xx' }], ['create', { ...valid, page: '//evil.example' }],
    ['update', { id, status: 'deleted', notes: '' }], ['update', { id, status: 'new', notes: 'x'.repeat(5001) }],
    ['notify', { id, status: 'pending' }]]) {
    await assert.rejects(gateway(action, payload, mock.options), /^Error: admin-store-unavailable$/);
  }
  assert.equal(mock.files.size, 0);
});

test('SDK failures, malformed records and exhausted edit conflicts fail without secret leakage', async () => {
  const mock = fakeBlob();
  mock.sdk.list = async () => { throw new Error(`private ${env.BLOB_READ_WRITE_TOKEN}`); };
  await assert.rejects(gateway('list', {}, mock.options), (error) => error.message === 'admin-store-unavailable' && error.cause === undefined);
  mock.seed(pathname, '{invalid-json');
  await assert.rejects(gateway('update', { id, status: 'new', notes: '', revision: 0 }, mock.options), /admin-store-unavailable/);
  mock.files.clear();
  await gateway('create', valid, mock.options);
  mock.sdk.put = async () => { throw new BlobPreconditionFailedError(); };
  await assert.rejects(gateway('update', { id, status: 'closed', notes: '', revision: 0 }, mock.options), /admin-store-unavailable/);
  assert.equal(JSON.parse(mock.files.get(pathname).body).status, 'new');
});

test('ten-second timeout aborts stalled operations and late reads cannot write', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const mock = fakeBlob();
  let signal;
  let finish;
  mock.sdk.get = async (_name, options) => {
    signal = options.abortSignal;
    return new Promise(resolve => { finish = resolve; });
  };
  const pending = gateway('rate', { kind: 'login', bucket: 'd'.repeat(64) }, mock.options);
  const rejection = assert.rejects(pending, /^Error: admin-store-unavailable$/);
  t.mock.timers.tick(10000);
  await rejection;
  assert.equal(signal.aborted, true);
  finish(null);
  await new Promise(resolve => queueMicrotask(resolve));
  assert.equal(mock.files.size, 0);
});

test('only one concurrent notification claim can dispatch and stale completions are fenced', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  const results = await Promise.all([
    gateway('claim-notification', { id, claimId }, mock.options),
    gateway('claim-notification', { id, claimId: nextClaimId }, mock.options),
  ]);
  assert.equal(results.filter(result => result.claimed).length, 1);
  const first = JSON.parse(mock.files.get(pathname).body);
  assert.equal(first.notification_attempts, 1);
  assert.equal(first.notification_status, 'sending');
  await assert.rejects(gateway('delete', { id, revision: first.revision }, mock.options),
    error => error.code === 'notification-in-progress');
  const later = { ...mock.options, now: () => time + 61000 };
  const replacementId = first.notification_claim_id === claimId ? nextClaimId : claimId;
  const recovered = await gateway('claim-notification', { id, claimId: replacementId }, later);
  assert.equal(recovered.claimed, true);
  assert.equal(recovered.lead.notification_attempts, 2);
  await assert.rejects(gateway('notify', { id, status: 'accepted', claimId: first.notification_claim_id }, later),
    error => error.code === 'stale-record');
  const result = await gateway('notify', { id, status: 'accepted', claimId: replacementId }, later);
  assert.equal(result.lead.notification_status, 'accepted');
  assert.equal((await gateway('claim-notification', { id, claimId }, later)).claimed, false);
  assert.equal(Object.hasOwn(JSON.parse(mock.files.get(pathname).body), 'notification_claim_id'), false);
});

test('notification completion preserves newer operator notes and retries stop after five attempts', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const claim = await gateway('claim-notification', { id, claimId }, mock.options);
    assert.equal(claim.claimed, true);
    if (attempt === 1) await gateway('update', { id, status: 'contacted', notes: 'Phone follow-up agreed', revision: claim.lead.revision }, mock.options);
    const result = await gateway('notify', { id, status: 'failed', claimId }, mock.options);
    assert.equal(result.lead.notes, 'Phone follow-up agreed');
    assert.equal(result.lead.status, 'contacted');
  }
  const exhausted = await gateway('claim-notification', { id, claimId }, mock.options);
  assert.equal(exhausted.claimed, false);
  assert.equal(exhausted.reason, 'attempt-limit');
  assert.equal(exhausted.lead.notification_attempts, 5);
});

test('removal erases personal fields and request hash, hides the record and blocks identity resurrection', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  assert.deepEqual(await gateway('delete', { id, revision: 0 }, mock.options), { id, deleted: true });
  assert.deepEqual(JSON.parse(mock.files.get(pathname).body), { kind: 'deleted-lead', id, deleted_at: new Date(time).toISOString() });
  for (const sensitive of [valid.name, valid.email, valid.country, valid.request_hash]) assert.equal(mock.files.get(pathname).body.includes(sensitive), false);
  assert.deepEqual(await gateway('list', {}, mock.options), { leads: [] });
  assert.deepEqual(await gateway('delete', { id, revision: 0 }, mock.options), { id, deleted: true });
  for (const [action, payload] of [
    ['create', valid], ['create', { ...valid, request_hash: 'b'.repeat(64), name: 'Different visitor' }],
    ['update', { id, revision: 0, status: 'new', notes: 'Restore me' }],
    ['claim-notification', { id, claimId }], ['notify', { id, status: 'accepted', claimId }],
  ]) await assert.rejects(gateway(action, payload, mock.options), error => error.code === 'record-deleted');
  assert.equal(Object.keys(JSON.parse(mock.files.get(pathname).body)).length, 3);
});

test('an in-flight edit cannot recreate a concurrently erased record', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  const originalPut = mock.sdk.put;
  let removed = false;
  mock.sdk.put = async (name, body, options) => {
    if (options.ifMatch && !removed) {
      removed = true;
      mock.seed(name, { kind: 'deleted-lead', id, deleted_at: new Date(time).toISOString() });
    }
    return originalPut(name, body, options);
  };
  await assert.rejects(gateway('update', { id, status: 'contacted', notes: 'Stale edit', revision: 0 }, mock.options),
    error => error.code === 'record-deleted');
  assert.equal(JSON.parse(mock.files.get(pathname).body).kind, 'deleted-lead');
});

test('stale removal does not erase a newly edited record', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  await gateway('update', { id, status: 'contacted', notes: 'New information', revision: 0 }, mock.options);
  await assert.rejects(gateway('delete', { id, revision: 0 }, mock.options), error => error.code === 'stale-record');
  assert.equal(JSON.parse(mock.files.get(pathname).body).notes, 'New information');
});

test('legacy stored enquiries gain revisions without losing data or resending accepted notifications', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  const legacy = JSON.parse(mock.files.get(pathname).body);
  delete legacy.revision; delete legacy.notification_attempts;
  legacy.notification_status = 'sent';
  mock.seed(pathname, legacy);
  const { leads } = await gateway('list', {}, mock.options);
  assert.equal(leads[0].revision, 0);
  assert.equal(leads[0].notification_attempts, 0);
  assert.equal((await gateway('claim-notification', { id, claimId }, mock.options)).claimed, false);
  const { lead } = await gateway('update', { id, status: 'contacted', notes: '', revision: 0 }, mock.options);
  assert.equal(lead.name, valid.name);
  assert.equal(lead.revision, 1);
});

test('retired identities do not displace the newest 200 active records from the list', async () => {
  const mock = fakeBlob();
  await gateway('create', valid, mock.options);
  const template = JSON.parse(mock.files.get(pathname).body);
  mock.files.clear();
  for (let index = 0; index < 210; index += 1) {
    const leadId = `00000000-0000-4000-8000-${index.toString().padStart(12, '0')}`;
    mock.seed(`ito/leads/${leadId}.json`, index >= 200 ? { kind: 'deleted-lead', id: leadId, deleted_at: new Date(time).toISOString() }
      : { ...template, id: leadId }, time + index * 1000);
  }
  const { leads } = await gateway('list', {}, mock.options);
  assert.equal(leads.length, 200);
  assert.ok(leads.every(lead => Number(lead.id.slice(-12)) < 200));
});

test('client import trees do not include the store adapter or storage credentials', async () => {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const sourceExtensions = ['.tsx', '.ts', '.jsx', '.js', '.mjs'];
  const sourceFiles = [];
  async function collect(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) await collect(file);
      else if (sourceExtensions.includes(path.extname(file))) sourceFiles.push(file);
    }
  }
  await collect(path.join(root, 'app'));
  const contents = new Map(await Promise.all(sourceFiles.map(async file => [file, await readFile(file, 'utf8')])));
  const visited = new Set();
  async function inspect(file) {
    if (visited.has(file)) return;
    visited.add(file);
    const source = contents.get(file) ?? await readFile(file, 'utf8');
    assert.notEqual(path.basename(file), 'admin-store.mjs', `Store adapter imported by client tree: ${file}`);
    for (const forbidden of ['BLOB_READ_WRITE_TOKEN', 'VERCEL_OIDC_TOKEN', 'ITO_BACKEND_KEY']) {
      assert.equal(source.includes(forbidden), false, `Credential referenced by client tree: ${file}`);
    }
    for (const match of source.matchAll(/(?:import\s+(?!type\b)(?:[^'";]*?\s+from\s+)?|export\s+[^'";]*?\s+from\s+|import\s*\()(['"])([^'"]+)\1/g)) {
      const specifier = match[2];
      if (!specifier.startsWith('.') && !specifier.startsWith('@/')) continue;
      const base = specifier.startsWith('@/') ? path.join(root, specifier.slice(2)) : path.resolve(path.dirname(file), specifier);
      const choices = path.extname(base) ? [base] : [...sourceExtensions.map(extension => base + extension), ...sourceExtensions.map(extension => path.join(base, 'index' + extension))];
      for (const candidate of choices) {
        if (!sourceExtensions.includes(path.extname(candidate))) continue;
        try { await readFile(candidate); } catch { continue; }
        await inspect(candidate);
        break;
      }
    }
  }
  const clients = [...contents].filter(([, source]) => /^\s*['"]use client['"]/.test(source));
  assert.ok(clients.length > 0);
  for (const [file] of clients) await inspect(file);
});

test('existing enquiries remain visible and editable after their public interest is retired', async () => {
  for (const interest of ['Medical Tourism', 'Investment / Real Estate', 'Business']) {
    const mock = fakeBlob();
    await gateway('create', valid, mock.options);
    mock.seed(pathname, { ...JSON.parse(mock.files.get(pathname).body), interest });
    const { leads } = await gateway('list', {}, mock.options);
    assert.equal(leads[0].interest, interest);
    const { lead } = await gateway('update', { id, status: 'closed', notes: 'Request handled', revision: 0 }, mock.options);
    assert.equal(lead.interest, interest);
    assert.equal(lead.status, 'closed');
  }
});
