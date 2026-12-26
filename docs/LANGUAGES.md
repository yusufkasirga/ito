# Languages

The site is built to carry twenty languages. Six are open today; the rest are
reserved in `lib/i18n/locales.mjs` with the status `planned` and publish
nothing until they are opened.

## Which languages, and why

The order follows who actually visits Türkiye. Source: border statistics of
the Ministry of Culture and Tourism, January to November 2026 (49.0 million
foreign visitors), grouped by the language those visitors read.

### First ten

| Language | Status | Visitors, Jan to Nov 2026 | Why |
| --- | --- | --- | --- |
| English | open | UK 3.75 m, USA 1.38 m, Canada 0.31 m | Main language of the site and the common second language |
| Russian | open | Russia 6.72 m, Kazakhstan 0.78 m, Belarus 0.29 m | Largest source market |
| German | open | Germany 6.34 m, Austria 0.52 m, Switzerland 0.38 m | Second largest source market |
| Arabic | planned | Iraq 0.99 m, Saudi Arabia 0.80 m, Algeria 0.33 m, plus the Gulf | Strong demand for health travel and higher-budget private trips |
| Persian | planned | Iran 2.86 m | Fourth largest source market |
| Polish | planned | Poland 1.81 m | Sixth largest source market |
| Dutch | planned | Netherlands 1.21 m, part of Belgium 0.56 m | |
| French | planned | France 0.97 m, parts of Belgium, Switzerland and North Africa | |
| Spanish | open | Spain 0.42 m, plus Latin America | Already published; wide reach beyond Spain |
| Chinese (Simplified) | open | China 0.54 m, up 38.7% on 2025 | Already published; fastest growing market |

### Second ten

Korean (open, already published), Italian (0.77 m), Romanian (1.06 m),
Ukrainian (1.03 m), Bulgarian (2.46 m), Greek (0.54 m), Swedish (0.40 m),
Czech (0.38 m), Georgian (1.23 m) and Azerbaijani (0.87 m).

Bulgaria and Georgia rank high by head count, but most of those crossings are
short border and shopping visits, not the planned private trips the service is
for. They are in the second ten for that reason. Kazakh and Uzbek visitors are
served by Russian first.

## How a language is opened

1. **Core pages first.** Home, The ITO List, services and the enquiry form,
   written in that language by someone who reads it natively or reviewed by
   one. No language opens with guides only.
2. **Guides by demand, not in bulk.** Translate the guides that are searched
   for in that language. A guide is adapted (prices in the reader's context,
   flight origins, visa rules for that passport), not converted sentence by
   sentence. Translating all guides into all languages at once would create
   thousands of near-identical pages, which search engines treat as
   mass-produced content.
3. **Set the status to `live`** in `lib/i18n/locales.mjs`. Until then the
   build refuses pages in that language.
4. **Checks.** `npm run build` validates every article file. `npm run
   seo:check` then confirms that each page states its language and direction,
   that language links are mutual, and that the sitemap matches.

## Where a language lives in the code

- Articles: `content/blog/<code>/<slug>.json`, registered in
  `lib/blog-content.mjs` (`CONTENT_LOCALES`, `CONTENT_LOCALE_PATHS`).
- Fixed pages: under `app/[locale]/`. German and Russian still have
  hand-written folders (`app/(de)/de/`, `app/(ru)/ru/`) from before this
  structure; new languages do not get a folder of their own.
- Translations of the same fixed page are tied together in `LANGUAGE_GROUPS`
  in `lib/seo/routes.mjs`; article translations by sharing a slug.
- Arabic and Persian read right to left. The document sets `dir="rtl"` for
  them; styles written for them should use logical properties
  (`margin-inline-start`, not `margin-left`).
