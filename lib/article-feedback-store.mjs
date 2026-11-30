import { Buffer } from 'node:buffer';
import { BlobNotFoundError, get, list, put } from '@vercel/blob';
import { getBlobCredentials } from './admin-store.mjs';
import { validArticleFeedback } from './article-feedback-contract.mjs';

const SDK = { get, list, put };
const PREFIX = 'ito/article-feedback/';
const PATH = /^ito\/article-feedback\/[a-f0-9-]{36}\.json$/;
const MAX_BYTES = 2048;
const MAX_SCAN = 2000;
const MAX_SAMPLE = 500;
const TIMEOUT_MS = 10000;

export class ArticleFeedbackConflict extends Error {
  constructor() { super('feedback-identity-conflict'); }
}

export function articleFeedbackConfigured(env = process.env) {
  return env?.ITO_FEEDBACK_ENABLED === 'true' && getBlobCredentials(env) !== null
    && (env?.ITO_ADMIN_SESSION_SECRET?.length ?? 0) >= 32
    && /^[a-f0-9]{32}:[a-f0-9]{64}$/.test(env?.ITO_ADMIN_PASSWORD_HASH ?? '');
}

function fail() { throw new Error('article-feedback-unavailable'); }
function inputOf(record) {
  return { requestId: record.id, path: record.path, locale: record.locale,
    revision: record.revision, helpful: record.helpful, reason: record.reason };
}
function validRecord(record, pathname) {
  return record && typeof record === 'object' && !Array.isArray(record)
    && Object.keys(record).sort().join(',') === 'created_at,helpful,id,locale,path,reason,revision,schema_version'
    && record.schema_version === 1 && `${PREFIX}${record.id}.json` === pathname
    && validArticleFeedback(inputOf(record)) && typeof record.created_at === 'string'
    && Number.isFinite(Date.parse(record.created_at));
}

async function readRecord(pathname, context) {
  let result;
  try { result = await context.sdk.get(pathname, { ...context.options, access: 'private', useCache: false }); }
  catch (error) { if (error instanceof BlobNotFoundError) return null; throw error; }
  if (!result) return null;
  if (result.statusCode !== 200 || !result.stream || result.blob?.pathname !== pathname || result.blob?.size > MAX_BYTES) fail();
  const chunks = [];
  let bytes = 0;
  const reader = result.stream.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) { await reader.cancel(); fail(); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const record = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
  if (!validRecord(record, pathname)) fail();
  return record;
}

async function save(input, context) {
  if (!validArticleFeedback(input)) fail();
  const normalized = { ...input, requestId: input.requestId.toLowerCase() };
  const pathname = `${PREFIX}${normalized.requestId}.json`;
  const record = { schema_version: 1, id: normalized.requestId, path: input.path, locale: input.locale,
    revision: input.revision, helpful: input.helpful, reason: input.reason, created_at: new Date(context.now()).toISOString() };
  if (context.options.abortSignal.aborted) fail();
  try {
    await context.sdk.put(pathname, JSON.stringify(record), { ...context.options, access: 'private',
      contentType: 'application/json', addRandomSuffix: false, allowOverwrite: false, cacheControlMaxAge: 60 });
  } catch (error) {
    if (context.options.abortSignal.aborted) throw error;
    const existing = await readRecord(pathname, context);
    if (!existing) throw error;
    const previous = inputOf(existing);
    if (!Object.keys(normalized).every(key => normalized[key] === previous[key])) throw new ArticleFeedbackConflict();
    return { recorded: true, inserted: false };
  }
  return { recorded: true, inserted: true };
}

async function summarize(context) {
  const metadata = new Map();
  const cursors = new Set();
  let cursor;
  let scanned = 0;
  let scanLimitReached = false;
  for (;;) {
    const page = await context.sdk.list({ ...context.options, prefix: PREFIX, limit: Math.min(500, MAX_SCAN - scanned), ...(cursor ? { cursor } : {}) });
    if (!page || !Array.isArray(page.blobs) || typeof page.hasMore !== 'boolean' || page.blobs.length > 500) fail();
    scanned += page.blobs.length;
    if (scanned > MAX_SCAN) fail();
    for (const blob of page.blobs) {
      if (!PATH.test(blob.pathname)) continue;
      if (!Number.isFinite(new Date(blob.uploadedAt).getTime())) fail();
      metadata.set(blob.pathname, blob);
    }
    if (!page.hasMore) break;
    if (!page.blobs.length) fail();
    if (scanned >= MAX_SCAN) { scanLimitReached = true; break; }
    if (!page.cursor || typeof page.cursor !== 'string' || cursors.has(page.cursor)) fail();
    cursor = page.cursor; cursors.add(cursor);
  }
  const sample = [...metadata.values()].sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt) || b.pathname.localeCompare(a.pathname)).slice(0, MAX_SAMPLE);
  const groups = new Map();
  let helpful = 0;
  for (let offset = 0; offset < sample.length; offset += 10) {
    const records = await Promise.all(sample.slice(offset, offset + 10).map(blob => readRecord(blob.pathname, context)));
    if (records.some(record => !record)) fail();
    for (const record of records) {
      helpful += Number(record.helpful);
      const key = `${record.path}|${record.locale}|${record.revision}`;
      const row = groups.get(key) ?? { path: record.path, locale: record.locale, revision: record.revision,
        total: 0, helpful: 0, notHelpful: 0, reasons: {}, latest_at: record.created_at };
      row.total += 1;
      row.helpful += Number(record.helpful);
      row.notHelpful += Number(!record.helpful);
      row.reasons[record.reason] = (row.reasons[record.reason] ?? 0) + 1;
      if (record.created_at > row.latest_at) row.latest_at = record.created_at;
      groups.set(key, row);
    }
  }
  return { enabled: true, sampled: sample.length, helpful, notHelpful: sample.length - helpful,
    sampleLimited: scanLimitReached || metadata.size > MAX_SAMPLE, scanLimitReached,
    rows: [...groups.values()].sort((a, b) => b.notHelpful - a.notHelpful || b.total - a.total || a.path.localeCompare(b.path)) };
}

/** Only the authenticated summary route may request aggregates. Never returns individual votes. */
export async function articleFeedbackStore(action, payload, { env = process.env, blobImpl = SDK, now = Date.now } = {}) {
  if (!articleFeedbackConfigured(env) || !['save', 'summary'].includes(action)
    || !payload || typeof payload !== 'object' || Array.isArray(payload)
    || (action === 'summary' && Object.keys(payload).length)) fail();
  const controller = new AbortController();
  const context = { sdk: blobImpl, now, options: { ...getBlobCredentials(env), abortSignal: controller.signal } };
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => { controller.abort(); reject(new Error('article-feedback-unavailable')); }, TIMEOUT_MS);
  });
  try { return await Promise.race([action === 'save' ? save(payload, context) : summarize(context), timeout]); }
  catch (error) {
    if (error instanceof ArticleFeedbackConflict) throw error;
    fail();
  } finally { clearTimeout(timeoutId); }
}
