import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { getContentArticles, CONTENT_LOCALE_PATHS } from '../../lib/blog-content.mjs';

const root = process.cwd();
const app = path.join(root, 'app');
const baseline = JSON.parse(readFileSync(new URL('./route-baseline.json', import.meta.url), 'utf8'));
const read = (file) => readFileSync(path.join(root, file), 'utf8');
function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => entry.isDirectory()
    ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
}
const files = walk(app);
const route = (file) => `/${path.relative(app, path.dirname(file)).split(path.sep).filter((part) => part && !/^\(.+\)$/.test(part)).join('/')}`;
const pages = files.filter((file) => file.endsWith('/page.tsx'));
const api = files.filter((file) => file.endsWith('/route.ts'));

test('all published route patterns from the November 30 baseline survive without collisions', () => {
  const paths = pages.map(route);
  assert.equal(new Set(paths).size, paths.length, 'A route group must not introduce duplicate public URLs');
  assert.deepEqual(paths.sort(), baseline.pageRoutes);
  const apiPaths = new Set(api.map(route));
  for (const url of baseline.apiRoutes) assert.ok(apiPaths.has(url), `Preserve API route ${url}`);
  for (const file of baseline.metadataFiles) assert.ok(existsSync(path.join(root, file)), `Preserve root metadata ${file}`);
});

test('every previously generated dynamic page keeps a static parameter generator in its route', () => {
  for (const url of baseline.staticParamRoutes) {
    const page = pages.find((file) => route(file) === url);
    const candidates = [page];
    let parent = path.dirname(page);
    while (parent.startsWith(app)) {
      const layout = path.join(parent, 'layout.tsx');
      if (existsSync(layout)) candidates.push(layout);
      if (parent === app) break;
      parent = path.dirname(parent);
    }
    assert.ok(candidates.some((file) => /export\s+(?:async\s+)?function\s+generateStaticParams/.test(readFileSync(file, 'utf8'))), url);
  }
});

function evaluateLocaleEntry(filename) {
  const exports = {};
  const nodeRequire = createRequire(import.meta.url);
  const require = (specifier) => {
    if (specifier === 'next/navigation') return { notFound: () => { throw new Error('notFound'); } };
    if (specifier.includes('DocumentLayout')) return { default: () => null, documentMetadata: {}, documentViewport: {} };
    if (specifier.includes('blogCatalog')) return {
      getBlogEntries: (locale) => getContentArticles(locale),
      localeFromPath: (value) => Object.entries(CONTENT_LOCALE_PATHS).find(([, folder]) => folder === value)?.[0],
    };
    if (specifier.includes('ContentBlogArticle') || specifier.includes('contentPresentation')) return {};
    return nodeRequire(specifier);
  };
  const compiled = ts.transpileModule(read(filename), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  new vm.Script(compiled).runInNewContext({ exports, require }, { timeout: 1500 });
  return exports;
}

test('localized static generation preserves every existing Chinese, Korean and Spanish article', () => {
  const layout = evaluateLocaleEntry('app/[locale]/layout.tsx');
  const articles = evaluateLocaleEntry('app/[locale]/blog/[slug]/page.tsx');
  const roots = JSON.parse(JSON.stringify(layout.generateStaticParams()));
  assert.deepEqual(roots.map(({ locale }) => locale).sort(), ['es', 'ko', 'zh-cn']);
  assert.equal(layout.dynamicParams, false, 'Unknown locale prefixes must not create document roots');
  for (const params of roots) {
    const locale = Object.entries(CONTENT_LOCALE_PATHS).find(([, folder]) => folder === params.locale)[0];
    const generated = JSON.parse(JSON.stringify(articles.generateStaticParams({ params })));
    assert.deepEqual(generated.map(({ slug }) => slug).sort(), getContentArticles(locale).map(({ slug }) => slug).sort());
  }
});

test('document roots declare language without request headers or hydration effects', () => {
  assert.ok(!existsSync(path.join(app, 'layout.tsx')), 'A common English root would override localized document roots');
  const roots = ['app/(en)/layout.tsx', 'app/de/layout.tsx', 'app/ru/layout.tsx', 'app/[locale]/layout.tsx'];
  for (const file of roots) {
    const source = read(file);
    assert.ok(source.includes('DocumentLayout'), file);
    assert.ok(!source.includes('next/headers'), `Keep ${file} statically renderable`);
  }
  assert.ok(read('app/components/DocumentLayout.tsx').includes('<html lang={lang}'));
  assert.ok(!existsSync(path.join(app, 'components/LocalizedDocumentLanguage.tsx')));
  assert.ok(existsSync(path.join(app, 'global-not-found.tsx')));
});
