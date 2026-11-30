import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { productionSearch } from './load-production.mjs';

const args = process.argv.slice(2);
if (args.some((arg) => arg !== '--report-only' && !arg.startsWith('--output='))) {
  throw new Error('Usage: npm run search:acceptance -- [--report-only] [--output=/absolute/report.json]');
}
const caseFile = new URL('./high-intent-en-30.json', import.meta.url);
const caseText = readFileSync(caseFile, 'utf8');
const suite = JSON.parse(caseText);
if (suite.cases.length !== 30 || new Set(suite.cases.map((item) => item.id)).size !== 30) {
  throw new Error('The independent acceptance set must contain 30 uniquely identified cases.');
}
const { catalog, guideQueryTerms, guideSearchWords, getGuideListing, sourceCatalog } = productionSearch();
const allWords = new Set(catalog.flatMap((entry) => guideSearchWords([
  entry.slug, entry.title, entry.excerpt, entry.searchKeywords, entry.searchText,
].filter(Boolean).join(' '))));
const catalogByHref = new Map(catalog.map((entry) => [entry.href, entry]));

function linkedHostInArticle(href, host) {
  const slug = href.split('/').at(-1);
  const record = sourceCatalog.library.getLibraryArticles().find((entry) => entry.plannedPath === href)
    ?? sourceCatalog.content.getContentArticles('en').find((entry) => entry.slug === slug);
  // Legacy bodies are indexed with their original Markdown source links.
  const text = record ? JSON.stringify(record) : catalogByHref.get(href)?.searchText ?? '';
  const urls = text.match(/https?:\/\/[^\s"<>\\)\]]+/g) ?? [];
  return urls.some((url) => { try { return new URL(url).hostname === host; } catch { return false; } });
}

const cases = suite.cases.map((item) => {
  for (const href of item.expectedHrefs) {
    if (!catalogByHref.has(href)) throw new Error(`${item.id}: expected canonical target is absent: ${href}`);
    if (href.startsWith('/blog/') && sourceCatalog.aliases.getCanonicalBlogSlug(href.slice(6)) !== href.slice(6)) {
      throw new Error(`${item.id}: expected target is an alias: ${href}`);
    }
  }
  const listing = getGuideListing(catalog, { q: item.query });
  const expected = new Set(item.expectedHrefs);
  const matchedIndex = listing.entries.findIndex((entry) => expected.has(entry.href));
  const matchedRank = matchedIndex < 0 ? null : matchedIndex + 1;
  const matchedEntry = matchedIndex < 0 ? null : listing.entries[matchedIndex];
  const linkedSourcePass = !item.requiredLinkedHost || Boolean(matchedEntry && linkedHostInArticle(matchedEntry.href, item.requiredLinkedHost));
  const resourceTypePass = !item.expectedResourceType || matchedEntry?.resourceType === item.expectedResourceType;
  const terms = guideQueryTerms(item.query);
  return {
    ...item, terms, unknownTerms: terms.filter((term) => !allWords.has(term)), totalResults: listing.total,
    matchedRank, top3: matchedRank !== null && matchedRank <= 3, top5: matchedRank !== null && matchedRank <= 5,
    linkedSourcePass, resourceTypePass,
    results: Array.from(listing.entries.slice(0, 5), (entry) => ({ href: entry.href, title: entry.title, resourceType: entry.resourceType, excerpt: entry.excerpt })),
  };
});

const healthPage = catalogByHref.get('/services/medical-tourism');
const healthScopePass = healthPage?.resourceType === 'Travel reference'
  && /general information/i.test(healthPage.excerpt)
  && !/\b(?:we|ito) (?:arrange|coordinate|book|refer)\b/i.test(healthPage.excerpt);
const codeFiles = ['lib/guide-search.ts', 'lib/guide-search-catalog.ts', 'lib/guide-topics.ts'];
const report = {
  suiteId: suite.id,
  baselineCommit: suite.baselineCommit,
  testedCommit: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  generatedAt: new Date().toISOString(),
  description: suite.description,
  scoring: suite.scoring,
  caseHash: createHash('sha256').update(caseText).digest('hex'),
  implementationHashes: Object.fromEntries(codeFiles.map((file) => [file, createHash('sha256').update(readFileSync(file)).digest('hex')])),
  catalogSize: catalog.length,
  catalogHash: createHash('sha256').update(JSON.stringify(catalog)).digest('hex'),
  counts: {
    total: cases.length,
    top3: cases.filter((item) => item.top3).length,
    top5: cases.filter((item) => item.top5).length,
    zeroResults: cases.filter((item) => item.totalResults === 0).length,
    linkedSourceFailures: cases.filter((item) => !item.linkedSourcePass).length,
    resourceTypeFailures: cases.filter((item) => !item.resourceTypePass).length,
  },
  healthScopePass,
  cases,
};
const output = args.find((arg) => arg.startsWith('--output='))?.slice('--output='.length);
if (output) writeFileSync(path.resolve(output), `${JSON.stringify(report, null, 2)}\n`);
console.log(`${suite.id}: top 3 ${report.counts.top3}/30; top 5 ${report.counts.top5}/30; zero results ${report.counts.zeroResults}/30; health information scope ${healthScopePass ? 'PASS' : 'FAIL'}.`);
console.log('This is a new acceptance set, not a rerun of the original audit metrics.');
for (const item of cases.filter((entry) => !entry.top3 || !entry.linkedSourcePass || !entry.resourceTypePass)) {
  console.log(`${item.id}: rank ${item.matchedRank ?? 'outside first 24'}; ${item.totalResults} results; ${item.query}`);
  console.log(`  Top 5: ${item.results.map((entry) => entry.href).join(', ') || '(none)'}`);
  if (item.unknownTerms.length) console.log(`  Unknown terms: ${item.unknownTerms.join(', ')}`);
}
if (output) console.log(`Report: ${path.resolve(output)}`);
if (!args.includes('--report-only') && (report.counts.top3 !== cases.length || report.counts.linkedSourceFailures || report.counts.resourceTypeFailures || !healthScopePass)) {
  process.exitCode = 1;
}
