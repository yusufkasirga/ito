import assert from 'node:assert/strict';
import * as crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
import * as auth from '../../lib/admin-auth.mjs';
import { AdminStoreError } from '../../lib/admin-store.mjs';
import * as contract from '../../lib/article-feedback-contract.mjs';
import { ArticleFeedbackConflict } from '../../lib/article-feedback-store.mjs';

const origin = 'https://itineraryofturkiye.com';
const secret = 'test-only-session-secret-at-least-32-characters';
const input = { requestId: '00000000-0000-4000-8000-000000000001', path: '/blog/test-guide', locale: 'en',
  revision: 'a'.repeat(64), helpful: true, reason: 'answered' };
const codeCache = new Map();
function harness({ enabled = true, authorized = false, allowed = true, resolve, save } = {}) {
  const calls = [];
  const rates = [];
  const cookie = authorized ? auth.createSession(secret) : undefined;
  const env = { ITO_ADMIN_PASSWORD_HASH: `${'a'.repeat(32)}:${'b'.repeat(64)}`, ITO_ADMIN_SESSION_SECRET: secret };
  const store = { AdminStoreError, storeConfigured: () => true,
    gateway: async (action, payload) => { assert.equal(action, 'rate'); rates.push(payload); return { allowed }; } };
  const modules = {
    'server-only': {}, 'node:crypto': crypto, './admin-auth.mjs': auth, '@/lib/admin-auth.mjs': auth,
    'next/headers': { cookies: async () => ({ get: () => cookie ? { value: cookie } : undefined }) },
    './admin-store.mjs': store,
    './config': { SITE_URL: origin, WEB3FORMS_ACCESS_KEY: 'test-only-key' },
    '@/lib/article-feedback-contract.mjs': contract,
    '@/lib/article-feedback-content': { articleFeedbackContext: resolve ?? (path => path === input.path ? { path, locale: 'en', revision: input.revision } : null) },
    '@/lib/article-feedback-store.mjs': { ArticleFeedbackConflict, articleFeedbackConfigured: () => enabled,
      articleFeedbackStore: async (action, payload) => {
        calls.push({ action, payload });
        if (save) return save(action, payload);
        return action === 'save' ? { recorded: true } : { enabled: true, sampled: 0, rows: [] };
      } },
  };
  function load(path) {
    if (!codeCache.has(path)) codeCache.set(path, ts.transpileModule(readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText);
    const evaluated = { exports: {} };
    vm.runInNewContext(codeCache.get(path), { exports: evaluated.exports,
      require: name => { assert.ok(name in modules, `Unexpected dependency: ${name}`); return modules[name]; },
      process: { env }, Buffer, Response, AbortSignal,
      fetch: () => assert.fail('Article feedback must not contact an email or analytics provider'),
    });
    return evaluated.exports;
  }
  modules['@/lib/admin-server'] = load('lib/admin-server.ts');
  return { load, calls, rates };
}
function request(body = input, { originHeader = origin } = {}) {
  return new Request(`${origin}/api/article-feedback`, { method: 'POST',
    headers: { 'content-type': 'application/json', Origin: originHeader, 'x-forwarded-for': '192.0.2.20' }, body: JSON.stringify(body) });
}
function assertPrivate(response) {
  assert.match(response.headers.get('cache-control'), /no-store/);
  assert.match(response.headers.get('cache-control'), /private/);
  assert.match(response.headers.get('x-robots-tag'), /noindex/);
}

test('feedback disabled or cross-origin requests perform no rate or persistence operations', async () => {
  for (const [options, req, status] of [[{ enabled: false }, request(), 503], [{}, request(input, { originHeader: 'https://other.example' }), 403]]) {
    const host = harness(options);
    const response = await host.load('app/api/article-feedback/route.ts').POST(req);
    assert.equal(response.status, status);
    assert.equal(host.calls.length, 0); assert.equal(host.rates.length, 0);
    assertPrivate(response);
  }
});

test('unrecognized fields, oversized bodies, invented articles and a mismatched locale are rejected before storage', async () => {
  for (const body of [{ ...input, name: 'Someone' }, { ...input, comment: 'x'.repeat(3000) },
    { ...input, path: '/blog/unknown' }, { ...input, locale: 'de' }, { ...input, helpful: 'true' }, { ...input, reason: 'free text' }]) {
    const host = harness();
    const response = await host.load('app/api/article-feedback/route.ts').POST(request(body));
    assert.equal(response.status, 400);
    assert.equal(host.calls.length, 0); assert.equal(host.rates.length, 0);
  }
});

test('a stale article revision is identified without accepting a vote for the current text', async () => {
  const host = harness();
  const response = await host.load('app/api/article-feedback/route.ts').POST(request({ ...input, revision: 'b'.repeat(64) }));
  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), { error: 'article-changed' });
  assert.equal(host.calls.length, 0);
});

test('accepted feedback uses its own rate bucket and stores no address or transport metadata', async () => {
  const host = harness();
  const response = await host.load('app/api/article-feedback/route.ts').POST(request());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.deepEqual(JSON.parse(JSON.stringify(host.calls)), [{ action: 'save', payload: input }]);
  assert.equal(host.rates[0].kind, 'feedback');
  assert.match(host.rates[0].bucket, /^[a-f0-9]{64}$/);
  assert.equal(JSON.stringify(host.rates).includes('192.0.2.20'), false);
  assertPrivate(response);
});

test('rate denial and storage failures never produce a successful feedback confirmation', async () => {
  const limited = harness({ allowed: false });
  assert.equal((await limited.load('app/api/article-feedback/route.ts').POST(request())).status, 429);
  assert.equal(limited.calls.length, 0);
  for (const [failure, status] of [[new Error('private storage credentials'), 503], [new ArticleFeedbackConflict(), 409]]) {
    const host = harness({ save: async () => { throw failure; } });
    const response = await host.load('app/api/article-feedback/route.ts').POST(request());
    assert.equal(response.status, status);
    assert.equal((await response.text()).includes('private storage credentials'), false);
  }
});

test('feedback summary requires an admin session and a disabled feature reports no sample', async () => {
  const unauthorized = harness();
  const rejected = await unauthorized.load('app/api/admin/article-feedback/route.ts').GET();
  assert.equal(rejected.status, 401);
  assert.equal(unauthorized.calls.length, 0);
  const disabled = harness({ authorized: true, enabled: false });
  const response = await disabled.load('app/api/admin/article-feedback/route.ts').GET();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { enabled: false });
  assert.equal(disabled.calls.length, 0);
  assertPrivate(response);
});

test('an authorized summary exposes aggregates with private caching policy', async () => {
  const host = harness({ authorized: true });
  const response = await host.load('app/api/admin/article-feedback/route.ts').GET();
  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(JSON.stringify(host.calls)), [{ action: 'summary', payload: {} }]);
  assertPrivate(response);
});
