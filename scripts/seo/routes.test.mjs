import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { coreLocales } from '../../lib/i18n/locales.mjs';
import { LANGUAGE_GROUPS, PRIVATE_PREFIXES, STATIC_PAGES } from '../../lib/seo/routes.mjs';

const appDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../app');

/** Fixed routes on disk: every page.tsx whose path has no dynamic segment. */
function fixedRoutes(dir = appDir, route = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (entry.name.startsWith('[') || entry.name.startsWith('_')) return [];
      const segment = entry.name.startsWith('(') ? '' : `/${entry.name}`;
      return fixedRoutes(path.join(dir, entry.name), route + segment);
    }
    return entry.name === 'page.tsx' ? [route || '/'] : [];
  }).filter((found) => !PRIVATE_PREFIXES.some((prefix) => found === prefix || found.startsWith(`${prefix}/`)));
}

/**
 * Pages served by app/[locale]/ from lib/i18n/messages/<code>.ts: the home page
 * of every core language without a page folder of its own, and its services
 * page when the text file exports `services`.
 */
function messagePages() {
  return coreLocales()
    .filter((language) => language.code !== 'en' && !fs.existsSync(path.join(appDir, `(${language.code})`)))
    .flatMap((language) => {
      const file = path.join(appDir, `../lib/i18n/messages/${language.code}.ts`);
      if (!fs.existsSync(file)) return [];
      const text = fs.readFileSync(file, 'utf8');
      // One page per exported block: services -> /<code>/services, itoList -> /<code>/the-ito-list.
      const pages = [['services', 'services'], ['itoList', 'the-ito-list']].filter(([name]) => new RegExp(`^export const ${name}\\b`, 'm').test(text));
      return [`/${language.code}`, ...pages.map(([, segment]) => `/${language.code}/${segment}`)];
    });
}

const registered = STATIC_PAGES.map((page) => page.path);

test('every fixed page on disk is in the route register', () => {
  const missing = [...fixedRoutes(), ...messagePages()].filter((route) => !registered.includes(route));
  assert.deepEqual(missing, [], 'Add these pages to STATIC_PAGES in lib/seo/routes.mjs');
});

test('the route register lists no page that does not exist', () => {
  const onDisk = [...fixedRoutes(), ...messagePages()];
  assert.deepEqual(registered.filter((route) => !onDisk.includes(route)), []);
  assert.equal(new Set(registered).size, registered.length, 'duplicate path in STATIC_PAGES');
});

test('pages left out of the sitemap say why', () => {
  for (const page of STATIC_PAGES) if (page.sitemap === false) assert.ok(page.why, `${page.path} needs a "why"`);
});

test('language groups only point at registered pages, once each', () => {
  const grouped = LANGUAGE_GROUPS.flatMap((group) => Object.values(group));
  assert.deepEqual(grouped.filter((route) => !registered.includes(route)), []);
  assert.equal(new Set(grouped).size, grouped.length, 'a page appears in two language groups');
  for (const group of LANGUAGE_GROUPS) assert.ok(group.en, 'each group needs its English page (x-default)');
});
