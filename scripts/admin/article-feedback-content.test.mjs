import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import * as crypto from 'node:crypto';
import test from 'node:test';
import ts from 'typescript';
import * as aliases from '../../lib/blog-aliases.mjs';
import * as content from '../../lib/blog-content.mjs';
import * as library from '../../lib/library-content.mjs';
import * as contract from '../../lib/article-feedback-contract.mjs';

// Read the real published catalog and source records, without Next build artifacts.
const root = process.cwd();
const cache = new Map();
function loadTs(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {}; cache.set(filename, exports);
  const require = specifier => {
    if (specifier === 'server-only') return {};
    if (specifier === 'node:crypto') return crypto;
    if (specifier.endsWith('/blog-aliases.mjs')) return aliases;
    if (specifier.endsWith('/blog-content.mjs')) return content;
    if (specifier.endsWith('/library-content.mjs')) return library;
    if (specifier.endsWith('/article-feedback-contract.mjs')) return contract;
    const target = specifier.startsWith('@/') ? path.join(root, specifier.slice(2)) : path.resolve(path.dirname(filename), specifier);
    const resolved = [target, `${target}.ts`, `${target}.tsx`].find(existsSync);
    if (!resolved) throw new Error(`Unexpected dependency: ${specifier}`);
    return loadTs(resolved);
  };
  const code = ts.transpileModule(readFileSync(filename, 'utf8'), { fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  new vm.Script(code, { filename }).runInNewContext({ exports, require, URL, process: { env: {} } }, { timeout: 2000 });
  return exports;
}
const catalog = loadTs('app/blog/blogCatalog.ts');
const { articleFeedbackContext } = loadTs('lib/article-feedback-content.ts');

test('every actual canonical article resolves to its published language, path and source digest', () => {
  let checked = 0;
  for (const locale of catalog.blogLocales) {
    for (const entry of catalog.getBlogEntries(locale)) {
      const path = catalog.blogPath(locale, entry.slug);
      const context = articleFeedbackContext(path);
      assert.equal(context?.path, path);
      assert.equal(context?.locale, locale);
      assert.match(context.revision, /^[a-f0-9]{64}$/);
      checked++;
    }
  }
  for (const article of library.getLibraryArticles().filter(article => !article.plannedPath.startsWith('/blog/'))) {
    const context = articleFeedbackContext(article.plannedPath);
    assert.equal(context?.path, article.plannedPath);
    assert.equal(context?.locale, 'en');
    checked++;
  }
  assert.ok(checked > 700, `Catalog coverage unexpectedly small: ${checked}`);
});

test('retired aliases, made-up articles, unsupported languages and query URLs cannot be scored', () => {
  for (const alias of aliases.BLOG_SLUG_ALIASES) assert.equal(articleFeedbackContext(catalog.blogPath(alias.locale, alias.slug)), null);
  for (const path of ['/blog/a-guide-that-does-not-exist', '/ru/blog/istanbul', '/zh-CN/blog/istanbul', '/admin',
    '/blog?query=health', '/blog/test-guide#email', '//other.example/blog/test-guide', '/de/services/test-guide']) {
    assert.equal(articleFeedbackContext(path), null);
  }
});

test('the source revision changes after a real content edit even when publication dates do not change', () => {
  const entry = catalog.getBlogEntries('en').find(entry => entry.source === 'journal');
  assert.ok(entry);
  const article = loadTs('app/blog/blogPosts.ts').getArticle(entry.slug);
  const path = catalog.blogPath('en', entry.slug);
  const original = article.excerpt;
  const before = articleFeedbackContext(path).revision;
  try {
    article.excerpt = `${original} Test-only revision change.`;
    assert.notEqual(articleFeedbackContext(path).revision, before);
  } finally { article.excerpt = original; }
  assert.equal(articleFeedbackContext(path).revision, before);
});
