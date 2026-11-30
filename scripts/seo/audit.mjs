#!/usr/bin/env node
/** Read-only audit of the HTML a running build actually serves, including its head. */
import { writeFile } from 'node:fs/promises';
import { parse } from 'parse5';
import { XMLParser } from 'fast-xml-parser';
import { BLOG_SLUG_ALIASES } from '../../lib/blog-aliases.mjs';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index < 0 ? fallback : args[index + 1];
};
const base = new URL(option('--base', 'http://127.0.0.1:3000'));
const output = option('--output', '');
const limit = Number(option('--limit', '0'));
const production = 'https://itineraryofturkiye.com';
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' });
const array = (value) => value === undefined ? [] : Array.isArray(value) ? value : [value];
const attributes = (node) => Object.fromEntries((node?.attrs ?? []).map(({ name, value }) => [name, value]));
function nodes(node, tag) {
  if (!node) return [];
  return [...(node.tagName === tag ? [node] : []), ...(node.childNodes ?? []).flatMap((child) => nodes(child, tag))];
}
function text(node) {
  return node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
}
function expectedLanguage(path) {
  if (/^\/de(?:\/|$)/.test(path)) return 'de';
  if (/^\/ru(?:\/|$)/.test(path)) return 'ru';
  if (/^\/zh-cn(?:\/|$)/.test(path)) return 'zh-CN';
  if (/^\/ko(?:\/|$)/.test(path)) return 'ko';
  if (/^\/es(?:\/|$)/.test(path)) return 'es';
  return 'en';
}
async function fetchPage(path) {
  return fetch(new URL(path, base), {
    redirect: 'manual', signal: AbortSignal.timeout(15000),
    // Next's HTML-limited bot path must contain resolved metadata in <head>.
    headers: { 'User-Agent': 'Twitterbot/1.0 (ITO local SEO acceptance audit)' },
  });
}
function htmlEvidence(html) {
  const document = parse(html);
  const head = nodes(document, 'head')[0];
  const meta = nodes(head, 'meta').map(attributes);
  const links = nodes(head, 'link').map(attributes);
  const data = nodes(document, 'script').filter((node) => attributes(node).type === 'application/ld+json');
  let invalidJsonLd = 0;
  for (const node of data) { try { JSON.parse(text(node)); } catch { invalidJsonLd++; } }
  const sections = nodes(document, 'section');
  const answer = sections.find((node) => attributes(node)['aria-labelledby'] === 'article-answer-title');
  const answerLabel = nodes(answer, 'h2').map(text).join('').trim();
  const editorialLabels = new Set(['Quick answer', 'Kurzantwort', '简明解答', '핵심 답변', 'Respuesta breve']);
  const sourceSection = sections.find((node) => attributes(node)['aria-labelledby'] === 'article-sources');
  const sourceItems = nodes(sourceSection, 'li');
  return {
    lang: attributes(nodes(document, 'html')[0]).lang,
    titles: nodes(head, 'title').map(text),
    h1: nodes(document, 'h1').map(text),
    descriptions: meta.filter((value) => value.name === 'description').map((value) => value.content),
    robots: meta.filter((value) => value.name === 'robots').map((value) => value.content).join(','),
    canonicals: links.filter((value) => value.rel === 'canonical').map((value) => value.href),
    languages: Object.fromEntries(links.filter((value) => value.rel === 'alternate' && value.hreflang).map((value) => [value.hreflang, value.href])),
    hrefs: nodes(document, 'a').map(attributes).map((value) => value.href).filter(Boolean),
    invalidJsonLd,
    answerKind: attributes(answer)['data-answer-kind'] ?? (answer ? editorialLabels.has(answerLabel) ? 'editorial-answer' : 'summary' : null),
    sourceCount: sourceItems.length,
    sourceAccessDateCount: sourceItems.filter((item) => nodes(item, 'time').some((time) => attributes(time).datetime)).length,
  };
}
const findings = [];
const rows = [];
const finding = (url, rule, detail) => findings.push({ url, rule, detail, severity: rule === 'html-sitemap-language' ? 'consistency' : 'error' });
const normalizedUrl = (value) => { try { return new URL(value).href; } catch { return value; } };
const sitemapResponse = await fetchPage('/sitemap.xml');
if (!sitemapResponse.ok) throw new Error(`Sitemap returned HTTP ${sitemapResponse.status}`);
const sitemap = array(xml.parse(await sitemapResponse.text()).urlset?.url);
if (!sitemap.length) throw new Error('Sitemap has no URL entries');
const urls = new Set(sitemap.map((entry) => entry.loc));
const sitemapByUrl = new Map(sitemap.map((entry) => [entry.loc, entry]));
if (urls.size !== sitemap.length) finding('/sitemap.xml', 'duplicate-url', 'Repeated URL');
for (const entry of sitemap) {
  const ownLanguage = expectedLanguage(new URL(entry.loc).pathname);
  const translations = array(entry['xhtml:link']);
  if (translations.length && !translations.some((alternate) => alternate.hreflang === ownLanguage && alternate.href === entry.loc)) {
    finding(entry.loc, 'missing-self-alternate', ownLanguage);
  }
  for (const alternate of translations.filter((alternate) => alternate.hreflang !== 'x-default')) {
    const target = sitemapByUrl.get(alternate.href);
    if (target && !array(target['xhtml:link']).some((back) => back.hreflang === ownLanguage && back.href === entry.loc)) {
      finding(entry.loc, 'nonreciprocal-alternate', alternate.href);
    }
  }
}
const work = limit > 0 ? sitemap.slice(0, limit) : sitemap;
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < work.length) {
    const entry = work[cursor++];
    const url = new URL(entry.loc);
    if (url.origin !== production) { finding(entry.loc, 'sitemap-host', 'Unexpected canonical host'); continue; }
    try {
      const response = await fetchPage(`${url.pathname}${url.search}`);
      if (response.status !== 200) { finding(entry.loc, 'http-status', response.status); continue; }
      const evidence = htmlEvidence(await response.text());
      rows.push({ url: entry.loc, status: response.status, lang: evidence.lang, canonical: evidence.canonicals[0], robots: evidence.robots, answerKind: evidence.answerKind, sourceCount: evidence.sourceCount, sourceAccessDateCount: evidence.sourceAccessDateCount });
      if (evidence.lang !== expectedLanguage(url.pathname)) finding(entry.loc, 'document-language', { expected: expectedLanguage(url.pathname), actual: evidence.lang });
      if (evidence.titles.length !== 1 || !evidence.titles[0].trim()) finding(entry.loc, 'title', evidence.titles.length);
      if (evidence.h1.length !== 1 || !evidence.h1[0].trim()) finding(entry.loc, 'h1', evidence.h1.length);
      if (evidence.descriptions.length !== 1 || !evidence.descriptions[0].trim()) finding(entry.loc, 'description', evidence.descriptions.length);
      if (evidence.canonicals.length !== 1 || normalizedUrl(evidence.canonicals[0]) !== normalizedUrl(entry.loc)) finding(entry.loc, 'canonical', evidence.canonicals);
      if (/\bnoindex\b/i.test(evidence.robots)) finding(entry.loc, 'sitemap-noindex', evidence.robots);
      if (evidence.invalidJsonLd) finding(entry.loc, 'json-ld', evidence.invalidJsonLd);
      const languages = Object.fromEntries(array(entry['xhtml:link']).map((value) => [value.hreflang, value.href]));
      for (const locale of new Set([...Object.keys(languages), ...Object.keys(evidence.languages)])) {
        if (normalizedUrl(languages[locale]) !== normalizedUrl(evidence.languages[locale])) finding(entry.loc, 'html-sitemap-language', { locale, sitemap: languages[locale], html: evidence.languages[locale] });
        if (languages[locale] && !urls.has(languages[locale])) finding(entry.loc, 'alternate-not-in-sitemap', languages[locale]);
      }
      for (const href of evidence.hrefs) {
        let target;
        try { target = new URL(href, entry.loc); } catch { continue; }
        if (target.origin !== production) continue;
        const alias = BLOG_SLUG_ALIASES.find((value) => target.pathname === `${value.locale === 'en' ? '' : `/${value.locale}`}/blog/${value.slug}`);
        if (alias || /^\/(?:de\/)?blogs(?:\/|$)/.test(target.pathname)) finding(entry.loc, 'redirecting-internal-link', href);
      }
    } catch (error) { finding(entry.loc, 'fetch-error', error.message); }
  }
}));

const checks = [
  { path: '/blog?p=2', canonical: `${production}/blog?p=2`, noindex: false, noAlternates: true },
  { path: '/blog?p=1', canonical: `${production}/blog`, noindex: false },
  { path: '/blog?q=airport', canonical: `${production}/blog`, noindex: true, noAlternates: true },
  { path: '/blog?topic=health', canonical: `${production}/blog`, noindex: true, noAlternates: true },
  { path: '/blog?topic=health&focus=costs&p=2', canonical: `${production}/blog`, noindex: true, noAlternates: true },
  { path: '/blog?collection=references&p=2', canonical: `${production}/blog?collection=references&p=2`, noindex: false, noAlternates: true },
  { path: '/blog?collection=references&q=airport', canonical: `${production}/blog?collection=references`, noindex: true, noAlternates: true },
  { path: '/blog?p=999999', noindex: true, noAlternates: true },
  { path: '/blog?p=invalid', canonical: `${production}/blog`, noindex: true, noAlternates: true },
  { path: '/de/blog?p=2', canonical: `${production}/de/blog?p=2`, noindex: false, noAlternates: true },
  { path: '/de/blog?q=Flughafen', canonical: `${production}/de/blog`, noindex: true, noAlternates: true },
  { path: '/de/blog?category=Medizin', canonical: `${production}/de/blog`, noindex: true, noAlternates: true },
  { path: '/de/blog?p=999999', noindex: true, noAlternates: true },
  { path: '/de/blog?p=invalid', canonical: `${production}/de/blog`, noindex: true, noAlternates: true },
  { path: '/links', canonical: `${production}/links`, noindex: true },
  { path: '/de/links', canonical: `${production}/de/links`, noindex: true },
];
for (const check of checks) {
  try {
    const response = await fetchPage(check.path);
    if (response.status !== 200) { finding(check.path, 'http-status', response.status); continue; }
    const evidence = htmlEvidence(await response.text());
    if (check.canonical && (evidence.canonicals.length !== 1 || normalizedUrl(evidence.canonicals[0]) !== normalizedUrl(check.canonical))) finding(check.path, 'listing-canonical', evidence.canonicals);
    if (/\bnoindex\b/i.test(evidence.robots) !== check.noindex) finding(check.path, 'listing-index-policy', evidence.robots);
    if (check.noAlternates && Object.keys(evidence.languages).length) finding(check.path, 'listing-alternates', evidence.languages);
    rows.push({ url: check.path, status: response.status, canonical: evidence.canonicals[0], robots: evidence.robots });
  } catch (error) { finding(check.path, 'fetch-error', error.message); }
}
const report = {
  generatedAt: new Date().toISOString(), base: base.origin, scope: limit > 0 ? 'sample' : 'full sitemap',
  sitemapCount: sitemap.length, fetchedCount: rows.length,
  editorialAnswerPages: rows.filter((row) => row.answerKind === 'editorial-answer').length,
  summaryPages: rows.filter((row) => row.answerKind === 'summary').length,
  editorialEvidence: 'Structural content coverage only; source presence does not establish accuracy or expert review.',
  consistencyNote: 'HTML and sitemap hreflang are equivalent supported methods. Differences here are template consistency findings, not mandatory missing Google tags.',
  ruleCounts: Object.fromEntries([...new Set(findings.map((entry) => entry.rule))].map((rule) => [rule, findings.filter((entry) => entry.rule === rule).length])),
  findings, rows,
};
if (output) await writeFile(output, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ scope: report.scope, sitemapCount: report.sitemapCount, fetchedCount: report.fetchedCount, editorialAnswerPages: report.editorialAnswerPages, summaryPages: report.summaryPages, findingCount: findings.length, errorCount: findings.filter((entry) => entry.severity === 'error').length, consistencyCount: findings.filter((entry) => entry.severity === 'consistency').length, ruleCounts: report.ruleCounts, output: output || undefined }, null, 2));
process.exitCode = findings.some((entry) => entry.severity === 'error') ? 1 : 0;
