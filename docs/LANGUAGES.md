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
| Arabic | live: home, services, menu, enquiry form | Iraq 0.99 m, Saudi Arabia 0.80 m, Algeria 0.33 m, plus the Gulf | Strong demand for health travel and higher-budget private trips |
| Persian | live: home, services, menu, enquiry form | Iran 2.86 m | Fourth largest source market |
| Polish | live: home, services, menu, enquiry form | Poland 1.81 m | Sixth largest source market |
| Dutch | live: home, services, menu, enquiry form | Netherlands 1.21 m, part of Belgium 0.56 m | |
| French | live: home, services, menu, enquiry form | France 0.97 m, parts of Belgium, Switzerland and North Africa | |
| Spanish | open | Spain 0.42 m, plus Latin America | Already published; wide reach beyond Spain |
| Chinese (Simplified) | open | China 0.54 m, up 38.7% on 2025 | Already published; fastest growing market |

All ten have a home page, menu, enquiry form and services page. German,
Russian, Spanish and Chinese also have guides in their own language; the Spanish
and Chinese menus point at those guides, the other languages at the English ones.

The ITO List page in each language explains the list and its two tiers and
names the places; the profiles themselves are English and are marked so. The
records in `content/ito-list` are not translated.

After a language goes live, send one enquiry from its form on the live site
and check that it is saved in the panel. A page that renders is not proof
that the form works.

Menu labels must fit the desktop header: after adding a language, load its home
page at 1100, 1280 and 1440 px and shorten the labels if the page scrolls sideways.

### Second ten

Korean (open: core pages and guides), Italian (open, 0.77 m), Romanian (open,
1.06 m), Ukrainian (open, 1.03 m), Bulgarian (open, 2.46 m), Greek (open,
0.54 m), Swedish (open, 0.40 m), Czech (open, 0.38 m), Georgian (open, 1.23 m)
and Azerbaijani (open, 0.87 m). All twenty languages now have their core pages.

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
3. **Write the text file.** Copy `lib/i18n/messages/<a language you read>.ts`
   to `lib/i18n/messages/<code>.ts`, rewrite it for the new audience (their
   countries in the examples, their phone format, links to guides they can
   read), and add it to `lib/i18n/messages/index.ts`. That one file holds the
   menu, the home page, the services page, The ITO List page, the footer, the
   enquiry form and the enquiry block.
   **Then write the home page text** the same way in
   `lib/i18n/home/<code>.ts` (shape and notes in `lib/i18n/home/en.ts`) and
   add it to `lib/i18n/home/index.ts`. Every language shows the same home
   page as English (`app/(en)/components/HomeView.tsx`); a language without
   this file fails the build. Use departure cities with direct flights to
   Istanbul for that audience, or leave `abroad.origins` empty.
4. **Set the status to `live` and `core: true`** in `lib/i18n/locales.mjs`,
   and add the home, services and The ITO List pages to `STATIC_PAGES` and to their groups in
   `LANGUAGE_GROUPS` in `lib/seo/routes.mjs`. The home page is then served by
   `app/[locale]/page.tsx`, the language appears in the language menu, and
   the enquiry API accepts it. No new route or component is needed.
5. **Have a native reader go through the pages** before the language is
   promoted. The Arabic, Persian, Polish, Dutch and French texts were written by the
   site's AI assistant and are
   waiting for that review.
6. **Checks.** `npm run build` validates every article file. `npm run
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
- Text of the menu, home page, enquiry form and enquiry block:
  `lib/i18n/messages/<code>.ts` (shape in `types.ts`). English is built into
  the client components; every other language is read on the server and
  passed down as props, so no visitor downloads a language they do not read.
  Client components must not import `lib/i18n/messages/index.ts`.
- Text of the home page sections: `lib/i18n/home/<code>.ts`, read through
  `lib/i18n/home/index.ts` on the server. The comparison on the home page
  uses The ITO List records, whose notes exist in English only; translated
  pages say so and mark links to English pages with a small "English" tag.
- Which language our people speak: `TEAM_LANGUAGES` in `lib/i18n/home/index.ts`.
  Only those home pages promise a call and replies in the reader's language. The
  others say English, with the sentences in `lib/i18n/home/english-replies.ts`,
  so a new language needs an entry there too.
- Arabic and Persian read right to left. The document sets `dir="rtl"` for
  them and puts Noto Sans Arabic and Noto Naskh Arabic at the head of the two
  font variables (`app/_root/RootDocument.tsx`); the base rules are at the
  end of `app/globals.css`. Styles should use logical properties
  (`margin-inline-start`, not `margin-left`). Latin fragments that must keep
  their order (the wordmark, phone numbers) get `dir="ltr"` or the isolate
  characters U+2066 and U+2069.
- A link from a translated page to an English page carries the small
  "English" label, so nobody lands in another language by surprise.
