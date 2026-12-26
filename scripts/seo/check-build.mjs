// Checks the built site the way a crawler sees it. Run after `npm run build`:
//
//   npm run seo:check
//
// It reads the prerendered HTML in .next/server/app and fails on anything that
// would mislead a search engine or an AI crawler: a page without a title,
// description or canonical, more than one <h1>, broken structured data, one-way
// language links, or a sitemap that disagrees with what was built.
// Softer findings are printed as warnings and do not fail the build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRIVATE_PREFIXES, STATIC_PAGES } from '../../lib/seo/routes.mjs';
import { DEFAULT_LOCALE, LOCALES as LANGUAGES } from '../../lib/i18n/locales.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const appOut = path.join(root, '.next/server/app');
const SITE = 'https://itineraryofturkiye.com';
const LOCALES = LANGUAGES.filter((language) => language.code !== DEFAULT_LOCALE).map((language) => language.code);

if (!fs.existsSync(appOut)) {
  console.error('No build found. Run `npm run build` first.');
  process.exit(1);
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const first = (html, pattern) => html.match(pattern)?.[1] ?? null;
const decode = (text) => text?.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>') ?? null;
const isPrivate = (route) => route.startsWith('/_') || PRIVATE_PREFIXES.some((prefix) => route === prefix || route.startsWith(`${prefix}/`));
const absolute = (route) => SITE + (route === '/' ? '' : route);
const trim = (url) => url.replace(/\/$/, '');

const pages = htmlFiles(appOut).map((file) => {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(appOut, file).replace(/\.html$/, '');
  const route = relative === 'index' ? '/' : `/${relative}`;
  const structured = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((match) => {
    try { return JSON.parse(match[1]); } catch { return null; }
  });
  return {
    route,
    title: decode(first(html, /<title>(.*?)<\/title>/s)),
    description: decode(first(html, /<meta name="description" content="(.*?)"/)),
    canonical: first(html, /<link rel="canonical" href="(.*?)"/),
    noindex: [...html.matchAll(/<meta name="robots" content="(.*?)"/g)].some((match) => match[1].includes('noindex')),
    h1: (html.match(/<h1[\s>]/g) ?? []).length,
    lang: first(html, /<html[^>]*\slang="(.*?)"/),
    dir: first(html, /<html[^>]*\sdir="(.*?)"/),
    languages: [...html.matchAll(/<link rel="alternate" hrefLang="(.*?)" href="(.*?)"/g)].map((match) => ({ tag: match[1], url: match[2] })),
    structured,
    shareImage: first(html, /<meta property="og:image" content="(.*?)"/),
  };
}).filter((page) => !isPrivate(page.route));

const errors = [];
const warnings = [];
const report = (list, label, routes) => { if (routes.length) list.push({ label, routes }); };
const indexable = pages.filter((page) => !page.noindex);

report(errors, 'No <title>', indexable.filter((p) => !p.title).map((p) => p.route));
report(errors, 'No meta description', indexable.filter((p) => !p.description).map((p) => p.route));
report(errors, 'No canonical link', indexable.filter((p) => !p.canonical).map((p) => p.route));
report(errors, 'Canonical points at another page', indexable.filter((p) => p.canonical && trim(p.canonical) !== trim(absolute(p.route))).map((p) => `${p.route} -> ${p.canonical}`));
report(errors, 'Not exactly one <h1>', pages.filter((p) => p.h1 !== 1).map((p) => `${p.route} (${p.h1})`));
report(errors, 'Structured data is not valid JSON', pages.filter((p) => p.structured.includes(null)).map((p) => p.route));
report(errors, 'Organization or WebSite schema missing', pages.filter((p) => {
  const types = p.structured.filter(Boolean).flat().map((item) => item['@type']);
  return !types.includes('Organization') || !types.includes('WebSite');
}).map((p) => p.route));

// One title for one page: duplicates make pages compete with each other.
const byTitle = new Map();
for (const page of indexable) if (page.title) byTitle.set(page.title, [...(byTitle.get(page.title) ?? []), page.route]);
report(errors, 'Same <title> on several pages', [...byTitle.values()].filter((routes) => routes.length > 1).map((routes) => routes.join(' = ')));
const byDescription = new Map();
for (const page of indexable) if (page.description) byDescription.set(page.description, [...(byDescription.get(page.description) ?? []), page.route]);
report(warnings, 'Same meta description on several pages', [...byDescription.values()].filter((routes) => routes.length > 1).map((routes) => routes.join(' = ')));

// Language links must be answered by the page they point at, and include the page itself.
const byUrl = new Map(pages.map((page) => [trim(absolute(page.route)), page]));
// Routes rendered on request have no HTML file: the registered fixed pages and
// the guide index of each language (app/[locale]/blog).
const dynamicRoutes = new Set([...STATIC_PAGES.map((page) => page.path), ...LOCALES.map((code) => `/${code}/blog`)]);
const oneWay = [];
for (const page of pages) {
  const self = trim(absolute(page.route));
  if (page.languages.length && !page.languages.some((link) => trim(link.url) === self)) oneWay.push(`${page.route} does not list itself`);
  for (const link of page.languages) {
    const target = byUrl.get(trim(link.url));
    const targetRoute = trim(link.url).replace(SITE, '') || '/';
    if (!target) { if (!dynamicRoutes.has(targetRoute)) oneWay.push(`${page.route} -> ${link.url} (no such page)`); continue; }
    if (!target.languages.some((back) => trim(back.url) === self)) oneWay.push(`${page.route} -> ${link.url} (no link back)`);
  }
}
report(errors, 'Language links (hreflang) are not mutual', oneWay);

// Sitemap against the build.
const sitemapFile = path.join(appOut, 'sitemap.xml.body');
if (fs.existsSync(sitemapFile)) {
  const listed = [...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => trim(match[1]).replace(SITE, '') || '/');
  const listedSet = new Set(listed);
  const leftOut = new Set(STATIC_PAGES.filter((page) => page.sitemap === false).map((page) => page.path));
  report(errors, 'Sitemap lists a URL twice', listed.filter((route, index) => listed.indexOf(route) !== index));
  report(errors, 'Sitemap lists a noindex page', pages.filter((p) => p.noindex && listedSet.has(p.route)).map((p) => p.route));
  report(errors, 'Sitemap lists a page that was not built', listed.filter((route) => !byUrl.has(trim(absolute(route))) && !dynamicRoutes.has(route)));
  report(errors, 'Indexable page is missing from the sitemap', indexable.filter((p) => !listedSet.has(p.route) && !leftOut.has(p.route)).map((p) => p.route));
} else {
  warnings.push({ label: 'Sitemap was not prerendered, so it was not checked', routes: ['(preview or development build)'] });
}

// llms.txt must only send AI assistants to pages that exist.
const llmsFile = path.join(root, 'public/llms.txt');
if (fs.existsSync(llmsFile)) {
  const links = [...fs.readFileSync(llmsFile, 'utf8').matchAll(/https:\/\/itineraryofturkiye\.com(\/[^\s)]*)?/g)].map((match) => trim(match[0]));
  report(errors, 'llms.txt links to a page that does not exist', [...new Set(links)].filter((url) => !byUrl.has(url) && !dynamicRoutes.has(url.replace(SITE, '') || '/')));
}

// The raw HTML must state its language and direction: most AI crawlers and
// some search engines never run the scripts that could correct it later.
report(errors, '<html lang> or dir does not match the page language', pages.filter((p) => {
  const code = LOCALES.find((prefix) => p.route === `/${prefix}` || p.route.startsWith(`/${prefix}/`)) ?? DEFAULT_LOCALE;
  const language = LANGUAGES.find((entry) => entry.code === code);
  return p.lang !== language.tag || p.dir !== language.dir;
}).map((p) => `${p.route} (lang=${p.lang}, dir=${p.dir})`));
report(errors, 'Page published in a language that is not open yet', pages.filter((p) => {
  const code = LOCALES.find((prefix) => p.route === `/${prefix}` || p.route.startsWith(`/${prefix}/`));
  return code && LANGUAGES.find((entry) => entry.code === code).status !== 'live';
}).map((p) => p.route));
report(warnings, 'Title longer than 65 characters (may be cut in results)', indexable.filter((p) => p.title && p.title.length > 65).map((p) => p.route));
report(warnings, 'Description shorter than 70 characters', indexable.filter((p) => p.description && p.description.length < 70).map((p) => p.route));
report(warnings, 'Description longer than 170 characters', indexable.filter((p) => p.description && p.description.length > 170).map((p) => p.route));
report(warnings, 'No share image (og:image)', indexable.filter((p) => !p.shareImage).map((p) => p.route));

const print = (heading, list) => {
  if (!list.length) return;
  console.log(`\n${heading}`);
  for (const { label, routes } of list) {
    console.log(`  ${label}: ${routes.length}`);
    for (const route of routes.slice(0, 8)) console.log(`    ${route}`);
    if (routes.length > 8) console.log(`    ... and ${routes.length - 8} more`);
  }
};

console.log(`SEO check: ${pages.length} public pages, ${indexable.length} indexable.`);
print('Warnings', warnings);
print('Errors', errors);
if (errors.length) process.exit(1);
console.log('\nNo errors.');
