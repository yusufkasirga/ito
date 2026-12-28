import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { articleOffer, offers, offerUI } from '../../app/(en)/blog/articleOffers.ts';

const root = new URL('../../', import.meta.url);
const read = (path) => existsSync(new URL(path, root)) ? JSON.parse(readFileSync(new URL(path, root), 'utf8')) : null;
const guide = (locale, slug) => read(`content/blog/${locale.toLowerCase()}/${slug}.json`) ?? (locale === 'en' ? read(`content/library/${slug}.json`) : null);

test('every offer sits in a published guide and leads to a published guide in the same language', () => {
  for (const [slug, { text }] of Object.entries(offers)) {
    for (const [locale, offer] of Object.entries(text)) {
      const where = `${locale}/${slug}`;
      const article = guide(locale, slug);
      assert.equal(article?.status, 'published', where);
      const sections = article.body.filter((block) => block.type === 'h2').length;
      for (const position of [offer.beforeSection, offer.next.beforeSection]) assert.ok(position >= 1 && position <= sections, `${where}: section ${position}`);
      assert.notEqual(offer.beforeSection, offer.next.beforeSection, `${where}: offer and next read in one place`);
      const next = guide(locale, offer.next.slug);
      assert.equal(next?.status, 'published', `${where}: next read`);
      if (next.plannedPath) assert.equal(offer.next.href, next.plannedPath, `${where}: next read address`);
      assert.ok(offerUI[locale], where);
    }
  }
});

test('a guide with translations carries its offer in each of them', () => {
  for (const [slug, { text }] of Object.entries(offers)) {
    for (const locale of ['de', 'es', 'ko', 'zh-CN']) if (guide(locale, slug)) assert.ok(text[locale], `${locale}/${slug}`);
  }
});

test('a dated offer ends with its last day in Istanbul', () => {
  const slug = 'istanbul-new-years-eve-2027-transport';
  assert.ok(articleOffer(slug, 'en', new Date('2026-12-31T20:59:00Z')));
  assert.equal(articleOffer(slug, 'en', new Date('2026-12-31T21:01:00Z')), undefined);
  assert.equal(articleOffer('a-guide-without-an-offer', 'en'), undefined);
});
