import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import * as aliases from '../../lib/blog-aliases.mjs';
import * as merges from '../../lib/guide-merges.mjs';
import * as content from '../../lib/blog-content.mjs';
import * as library from '../../lib/library-content.mjs';

// Exercise the production catalog and ranking code rather than a copied fixture.
const root = process.cwd();
const cache = new Map();
function loadTs(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename);
  if (filename.endsWith('.json')) {
    const data = JSON.parse(readFileSync(filename, 'utf8'));
    cache.set(filename, data);
    return data;
  }
  const exports = {};
  cache.set(filename, exports);
  const require = (specifier) => {
    if (specifier.endsWith('/guide-merges.mjs')) return merges;
    if (specifier.endsWith('/blog-aliases.mjs')) return aliases;
    if (specifier.endsWith('/blog-content.mjs')) return content;
    if (specifier.endsWith('/library-content.mjs')) return library;
    const target = specifier.startsWith('@/') ? path.join(root, specifier.slice(2)) : path.resolve(path.dirname(filename), specifier);
    const resolved = [target, `${target}.ts`, `${target}.tsx`].find(existsSync);
    if (!resolved) throw new Error(`Unexpected search dependency: ${specifier}`);
    return loadTs(resolved);
  };
  const code = ts.transpileModule(readFileSync(filename, 'utf8'), {
    fileName: filename, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
  new vm.Script(code, { filename }).runInNewContext({ exports, require, URL, URLSearchParams, process: { env: {} } }, { timeout: 1500 });
  return exports;
}

const { blogEntries } = loadTs('app/(en)/blog/blogCatalog.ts');
const { GUIDE_TOPICS, getGuideListing, getGuideTopic, guideListingHref } = loadTs('lib/guide-topics.ts');
const { getGuideReferenceEntries, getGuideSearchCatalog, guideIndexEntries } = loadTs('lib/guide-search-catalog.ts');
const { rankGuideSearch } = loadTs('lib/guide-search.ts');
const catalog = getGuideSearchCatalog(blogEntries);
const find = (q, params = {}) => getGuideListing(catalog, { q, ...params });
const top = (q, limit = 3) => Array.from(find(q).entries.slice(0, limit), (entry) => entry.href);

const travelerQuestions = [
  { q: 'How do I get from Istanbul Airport to Sultanahmet at night?', expected: '/blog/istanbul-airport-transfer' },
  { q: 'Do I need a visa to visit Turkey with a UK passport?', expected: '/blog/turkey-visa-requirements-2026' },
  { q: 'Where should I stay in Cappadocia without a car?', expected: '/blog/cappadocia-where-to-stay-base-town' },
  { q: 'How much should I budget for seven days in Turkey?', expected: '/blog/turkey-trip-cost-2026' },
  { q: 'What happens if my hair transplant clinic closes after I return home?', missing: true },
  { q: 'How can I check whether my dental implants are genuine?', expected: '/blog/dental-implant-brands-turkey' },
  { q: 'I use a wheelchair. Can I get help at Istanbul Airport?', expected: '/blog/wheelchair-assistance-istanbul-airport' },
  { q: 'Can I combine a hair transplant with sightseeing?', expected: '/blog/hair-transplant-sightseeing-order' },
  { q: 'Is Istanbul safe for a solo woman?', expected: '/blog/solo-travel-turkey' },
  { q: 'Can I pay by card or do I need cash in Turkey?', expected: '/blog/currency-money-in-turkey-2026' },
  { q: 'My flight is delayed. How do I get to my hotel?', relevant: /airport|arrival|transport/ },
  { q: 'Which Istanbul museum tickets will I need?', expected: '/blog/istanbul-museum-pass-or-single-tickets' },
];

for (const scenario of travelerQuestions) {
  test(`natural English question: ${scenario.q}`, () => {
    const results = find(scenario.q);
    if (scenario.missing) {
      assert.equal(results.total, 0, 'An unsupported clinic-closure answer must not be invented.');
      return;
    }
    assert.ok(results.total > 0);
    if (scenario.expected) assert.ok(top(scenario.q).includes(scenario.expected), `Expected a useful first-page lead: ${scenario.expected}`);
    if (scenario.relevant) assert.ok(top(scenario.q).some((href) => scenario.relevant.test(href)));
  });
}

test('airport and licensed-provider intent outrank incidental body mentions', () => {
  assert.equal(top('Istanbul airport')[0], '/blog/istanbul-airport-transfer');
  assert.equal(top('How do I get from Istanbul Airport to my hotel?')[0], '/blog/istanbul-airport-transfer');
  assert.ok(!top('Istanbul airport').includes('/blog/where-to-stay-for-ephesus'));
  assert.equal(top('How can I check a clinic is licensed?')[0], '/blog/verify-clinic-in-turkey');
});

test('clear requests about ITO, urgent help or overnight arrival lead to the relevant page', () => {
  const questions = [
    ['Who funds ITO? Do clinics pay for referrals?', '/standard'],
    ['How much does private itinerary planning cost?', '/how-we-work'],
    ['What is the starting price for ITO travel planning?', '/how-we-work'],
    ['What is the emergency number in Türkiye?', '/urgent-help'],
    ['Which number do I call for an ambulance in Turkey?', '/urgent-help'],
    ['I lost my passport in Istanbul, who can help?', '/urgent-help'],
    ['My flight lands after midnight in Istanbul, how do I reach my hotel?', '/destinations/late-night-arrival-istanbul'],
  ];
  for (const [query, destination] of questions) {
    const results = top(query, 5);
    assert.equal(results[0], destination);
    assert.equal(results.filter((href) => href === destination).length, 1);
  }
  assert.ok(!top('What is the emergency number for Greece?').includes('/urgent-help'));
  assert.ok(!top('I lost my passport in Paris, what should I do?').includes('/urgent-help'));
  assert.ok(!top('How much does hair transplant cost?').includes('/how-we-work'));
  assert.ok(!find('Who funds ITO?', { topic: 'experiences' }).entries.some((entry) => entry.href === '/standard'));
});

test('the blank English collection keeps every canonical guide and newest order', () => {
  const listing = getGuideListing(guideIndexEntries(blogEntries), {});
  assert.equal(listing.total, blogEntries.length);
  assert.equal(listing.entries.length, 24);
  assert.equal(listing.pageCount, Math.ceil(blogEntries.length / 24));
  assert.deepEqual(Array.from(listing.entries, (entry) => entry.slug), Array.from(blogEntries.slice(0, 24), (entry) => entry.slug));
  assert.equal(getGuideListing(guideIndexEntries(blogEntries), { p: '99999' }).entries.length, (blogEntries.length - 1) % 24 + 1);
});

test('written references are separately browsable with the same topics and pagination', () => {
  const references = getGuideReferenceEntries(blogEntries);
  const paths = Array.from(references, (entry) => entry.href);
  const libraryPaths = library.getLibraryArticles().map((article) => article.plannedPath)
    .filter((href) => !href.startsWith('/blog/'));
  assert.deepEqual(new Set(paths), new Set(libraryPaths));
  assert.ok(paths.every((href) => href.startsWith('/destinations/') || href.startsWith('/services/')));
  let covered = 0;
  for (const { id } of GUIDE_TOPICS) {
    const firstPage = getGuideListing(references, { topic: id });
    const pages = Array.from({ length: firstPage.pageCount }, (_, page) =>
      getGuideListing(references, { topic: id, p: String(page + 1) }).entries).flat();
    assert.equal(new Set(pages.map((entry) => entry.href)).size, firstPage.total);
    assert.ok(pages.every((entry) => getGuideTopic(entry).id === id));
    covered += firstPage.total;
  }
  assert.equal(covered, references.length);
  assert.equal(guideListingHref({ collection: 'references', topic: 'planning', page: 2 }), '/blog?collection=references&topic=planning&p=2');
});

test('query scope adds actual reference, city and help routes without duplicate canonical URLs', () => {
  assert.ok(catalog.length > blogEntries.length);
  assert.equal(new Set(catalog.map((entry) => entry.href)).size, catalog.length);
  for (const href of ['/services/istanbul-airport-ist-guide-2026', '/destinations/istanbul', '/destinations/compare', '/urgent-help']) assert.ok(catalog.some((entry) => entry.href === href));
  for (const entry of catalog.filter((item) => item.resourceType === 'Tool' || item.resourceType === 'Help' || item.resourceType === 'Planning service')) assert.equal(entry.dateISO, '', 'Do not invent publication dates for existing utility pages.');
  assert.equal(top('I lost my passport. What should I do?')[0], '/urgent-help');
  for (const alias of aliases.BLOG_SLUG_ALIASES.filter((item) => item.locale === 'en')) assert.ok(!catalog.some((entry) => entry.href === `/blog/${alias.slug}`));
});

test('punctuation, accents, word forms and country variants do not hide relevant pages', () => {
  assert.deepEqual(top('Istanbul AIRPORT?!'), top('istanbul airport'));
  assert.deepEqual(top('Türkiye visa'), top('Turkey visa'));
  assert.equal(top('Check my dental implants are genuine.')[0], '/blog/dental-implant-brands-turkey');
  assert.ok(top('licenced clinic').includes('/blog/verify-clinic-in-turkey'));
});

test('whole-word matching and unknown topics retain meaningful no-result states', () => {
  assert.equal(rankGuideSearch([{ slug: 'care', title: 'Care planning', excerpt: '' }], 'car').length, 0);
  assert.equal(find('Where can I see penguins on Mars?').total, 0);
  assert.equal(find('how to').total, 0);
});

test('health facets, invalid parameters and search pagination preserve their URL behavior', () => {
  const health = find('clinic', { topic: 'health', focus: 'verification' });
  assert.ok(health.total > 0);
  assert.ok(health.entries.every((entry) => getGuideTopic(entry).id === 'health'));
  assert.equal(find('airport', { topic: 'planning', focus: 'rights' }).focus, undefined);
  for (const p of ['0', '-2', '1.5', 'oops']) assert.equal(find('Istanbul', { p }).page, 1);
  assert.equal(find('Istanbul', { p: '99999' }).page, find('Istanbul').pageCount);
  assert.equal(guideListingHref({ q: 'clinic licence', topic: 'health', focus: 'verification', page: 2 }), '/blog?q=clinic+licence&topic=health&focus=verification&p=2');
  assert.deepEqual(Array.from(find(['Istanbul airport', 'ignored']).entries, (entry) => entry.href), Array.from(find('Istanbul airport').entries, (entry) => entry.href));
});

test('GET results describe relevance and provide a real, optional topic-suggestion route', () => {
  const source = readFileSync(path.join(root, 'app/(en)/blog/page.tsx'), 'utf8');
  assert.ok(source.includes('Most relevant first'));
  assert.ok(source.includes('Search English guides, destinations and practical travel pages.'));
  assert.match(source, /href="mailto:itineraryofturkiye@gmail\.com\?subject=Guide%20topic%20suggestion"[^>]*>Suggest a guide topic by email<\/a>/);
  assert.ok(source.includes('href={entry.href}'));
});
