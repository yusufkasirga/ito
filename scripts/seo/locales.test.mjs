import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LOCALE, LOCALES, liveLocales } from '../../lib/i18n/locales.mjs';
import { CONTENT_LOCALE_PATHS } from '../../lib/blog-content.mjs';
import { LANGUAGE_GROUPS } from '../../lib/seo/routes.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('language codes are unique, lower case and well formed', () => {
  const codes = LOCALES.map((language) => language.code);
  assert.equal(new Set(codes).size, codes.length);
  for (const language of LOCALES) {
    assert.match(language.code, /^[a-z]{2}(-[a-z]{2})?$/, language.code);
    assert.equal(language.tag.toLowerCase(), language.code, `${language.code}: tag and code must name the same language`);
    assert.ok(['ltr', 'rtl'].includes(language.dir));
    assert.ok(language.name && language.english);
  }
  assert.equal(LOCALES[0].code, DEFAULT_LOCALE);
});

test('every language that has article folders or fixed pages is live', () => {
  const live = new Set(liveLocales().map((language) => language.code));
  for (const folder of Object.values(CONTENT_LOCALE_PATHS)) assert.ok(live.has(folder || DEFAULT_LOCALE), `content folder ${folder} has no live language`);
  for (const group of LANGUAGE_GROUPS) for (const code of Object.keys(group)) assert.ok(live.has(code), `${code} has fixed pages but is not live`);
});

test('a planned language has no pages yet', () => {
  for (const language of LOCALES.filter((entry) => entry.status === 'planned')) {
    assert.ok(!fs.existsSync(path.join(root, 'content/blog', language.code)), `content/blog/${language.code} exists but ${language.code} is still planned`);
    assert.ok(!fs.existsSync(path.join(root, 'app', `(${language.code})`)), `app/(${language.code}) exists but ${language.code} is still planned`);
  }
});

test('each wave has ten languages', () => {
  assert.equal(LOCALES.filter((language) => language.wave === 1).length, 10);
  assert.equal(LOCALES.filter((language) => language.wave === 2).length, 10);
});

test('a core language is live and has its text; no other language has a text file', () => {
  const messages = path.join(root, 'lib/i18n/messages');
  const files = fs.readdirSync(messages).filter((file) => !['index.ts', 'types.ts'].includes(file)).map((file) => file.replace(/\.ts$/, ''));
  const core = LOCALES.filter((language) => language.core);
  for (const language of core) assert.equal(language.status, 'live', `${language.code} is core but not live`);
  assert.deepEqual(files.sort(), core.map((language) => language.code).sort(), 'lib/i18n/messages/<code>.ts and the core languages of lib/i18n/locales.mjs must match');
  const index = fs.readFileSync(path.join(messages, 'index.ts'), 'utf8');
  for (const language of core) assert.match(index, new RegExp(`from './${language.code}'`), `${language.code} is missing from lib/i18n/messages/index.ts`);
});

test('right-to-left text keeps phone numbers in reading order', () => {
  for (const language of LOCALES.filter((entry) => entry.core && entry.dir === 'rtl')) {
    const text = fs.readFileSync(path.join(root, 'lib/i18n/messages', `${language.code}.ts`), 'utf8');
    for (const [number] of text.matchAll(/\+\d[\d ]{6,}/g)) assert.ok(text.includes(`\\u2066${number}\\u2069`), `${language.code}: wrap ${number} in \\u2066 ... \\u2069`);
  }
});
