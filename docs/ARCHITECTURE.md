# How the site is built

A map for someone opening this repository for the first time. It says what
each part is for, where it is, and how to make the common changes without
breaking search visibility.

## 1. The parts

```
app/            Pages and their components (Next.js App Router), one folder group per language
content/        Articles as JSON files, one file per article and language
lib/            Shared logic with no page of its own
  seo/          Everything search engines and AI crawlers are told
  i18n/         The list of languages
public/         Images, videos, llms.txt
scripts/        Checks and tests that run before every build
config/         Settings of the article pipeline
docs/           Working notes, plans and procedures
```

Files ending in `.mjs` (with a `.d.mts` next to them for types) are plain
JavaScript on purpose: the tests in `scripts/` run in Node without a build
step, so anything a test must import is written this way.

## 2. Pages and addresses

| Address | Source |
| --- | --- |
| `/`, `/about`, `/contact`, `/services`, legal pages | `app/(en)/<path>/page.tsx` |
| `/de/...`, `/ru/...` | `app/(de)/de/`, `app/(ru)/ru/` (hand-written translations of fixed pages) |
| `/blog`, `/blog/<slug>` | `app/(en)/blog/` |
| `/<language>/blog/...` for es, ko, zh-cn | `app/[locale]/blog/` |
| `/destinations/<slug>` | `app/(en)/destinations/` |
| `/services/<slug>` | `app/(en)/services/[slug]/` (library articles filed under services) |
| `/admin`, `/api/...` | Private. Blocked in `robots.txt`, sent with `noindex` headers |
| `/preview/...` | Design previews. `noindex`, not in the sitemap |

### Languages and root layouts

The site has no single `app/layout.tsx`. Each language owns a root layout so
that `<html lang>` and the text direction are correct in the HTML itself:

| Folder | Serves | Root layout |
| --- | --- | --- |
| `app/(en)/` | English, no URL prefix. Also holds the shared components | `app/(en)/layout.tsx` |
| `app/(de)/de/`, `app/(ru)/ru/` | German and Russian fixed pages | `app/(de)/layout.tsx`, `app/(ru)/layout.tsx` |
| `app/[locale]/` | Every other language, by URL prefix | `app/[locale]/layout.tsx` |

All of them render one document, `app/_root/RootDocument.tsx`, and export the
same defaults from `lib/seo/root-metadata.ts`. Folders in brackets like `(en)`
do not appear in addresses. A new page file must sit inside one of these
folders; a page placed directly under `app/` has no document and fails the
build. `app/global-not-found.tsx` is the 404 page for addresses that match
nothing. The list of languages is `lib/i18n/locales.mjs`; see
`docs/LANGUAGES.md`.
The text of the shared parts (menu, translated home page, enquiry form) is in
`lib/i18n/messages/<code>.ts`, one file per language; see `docs/LANGUAGES.md`.


Fixed pages are listed once in `lib/seo/routes.mjs`. That register feeds the
sitemap and the language links, and `scripts/seo/routes.test.mjs` fails the
build when the register and the `app/` folder disagree.

## 3. Content collections

Every article address is produced by one catalog, `app/(en)/blog/blogCatalog.ts`,
which merges these sources:

| Source | Where | Notes |
| --- | --- | --- |
| `library` | `content/library/*.json` | The large guide library. Schema: `lib/library-content.d.mts`. Checked by `scripts/library/validate.mjs` |
| `content` | `content/blog/<language>/*.json` | Dated articles in five languages. Schema: `lib/blog-content.d.mts`. Procedure: `docs/blog-automation.md` |
| `translation` | `content/article-translations/published.json` | Approved translations of older articles |
| `journal`, `guide` | `app/(en)/blog/blogPosts.ts`, `app/(en)/blogs/blogData*.ts` | The first hand-written articles, kept in code |

City pages are data, not articles: `app/(en)/destinations/destinationData.ts` holds
the core cities and `app/(en)/destinations/entries/` holds one file per province
added later (`docs/destination-pages.md`).

All articles render through one template, `app/(en)/blog/ArticleLayout.tsx`, so a
change to dates, bylines, sources or structured data is made once.

Merged and renamed articles keep their old addresses alive through
`lib/guide-merges.mjs` and `lib/blog-aliases.mjs`, which `next.config.ts` turns
into permanent redirects.

## 4. Search engines (SEO)

| Concern | Single place |
| --- | --- |
| Site name, email, social profiles, default share image | `lib/seo/identity.ts` |
| Which fixed pages exist, which are in the sitemap, which are translations of each other | `lib/seo/routes.mjs` |
| Canonical and language links of fixed pages | `getStaticPageAlternates()` in `lib/site-seo.ts` |
| Canonical and language links of articles | `getBlogAlternates()` in `app/(en)/blog/blogCatalog.ts` |
| Structured data (schema.org) | Builders in `lib/seo/schema.ts`, rendered by `app/(en)/components/JsonLd.tsx` |
| `sitemap.xml` | `app/sitemap.ts` |
| `robots.txt` | `app/robots.ts` |
| Preview and development builds stay out of search | `isSearchPreview()` in `lib/site-seo.ts` |

Each page sets its own title and description through Next.js `metadata` or
`generateMetadata`. Each page needs a canonical link to itself, exactly one
`<h1>`, and a title no other page uses.

`npm run seo:check` reads the built HTML and enforces these rules, including
the language and text direction stated in `<html>`. It runs in CI after the
build. Its warnings (long titles and descriptions, pages without a share
image) are a to-do list, not noise.

## 5. AI search and assistants (GEO)

Assistants read the same HTML as search engines, so the rules above apply
first. On top of that:

- `public/llms.txt` is the short description of the organisation and its key
  pages for AI assistants. It must stay true to the visible site; the SEO check
  fails when it links to a page that does not exist.
- `lib/seo/crawlers.ts` names the AI crawlers the site admits. `robots.ts`
  reads it.
- Articles open with a direct answer, carry visible publication and update
  dates, and list their sources. `ArticleLayout.tsx` renders these and the
  matching `Article`, `FAQPage` and `BreadcrumbList` data.
- Pages are prerendered. Content must be in the HTML, not added by scripts
  after load, because most AI crawlers do not run JavaScript.

What keeps the site out of "mass-produced content" filters is editorial, not
technical: one article per real question, no near-duplicates (merge instead,
with a redirect), real sources, honest dates, and no claim the team cannot
prove. The checks in `scripts/` guard the format; they cannot judge substance.

## 6. Enquiries

`app/(en)/components/LeadForm.tsx` validates with `lib/lead-form.mjs` and posts to
`app/api/leads/route.ts`, which stores the enquiry in private Vercel Blob
storage. The browser then sends the notification email through Web3Forms.
The password-protected panel at `/admin` lists stored enquiries
(`docs/admin-panel.md`).

## 7. Analytics

`app/(en)/components/SiteAnalytics.tsx` starts Vercel Web Analytics only after a
human signal, to keep bots out of the numbers (`lib/bot-signals.mjs`).
Google Tag Manager loads on the live site only (`lib/gtm.ts`). Its script is not fetched while the page loads: it starts on the visitor's first touch, pointer move, key press or wheel, or after 20 seconds, and is remembered for the tab. This keeps the mobile load light; consent defaults and `dataLayer` are set at once, so early events wait in the queue.

## 8. Configuration

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_E164_NUMBER` | WhatsApp links and the phone number in structured data |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Enquiry email (a public key; a default is in `lib/config.ts`) |
| Admin and Blob variables | See `docs/admin-panel.md` |
| `VERCEL_ENV` | Set by Vercel. `preview` makes the whole build `noindex` |

## 9. Checks

`npm run build` first runs `prebuild`: library validation, article validation
and the test suites for articles, forms, admin, analytics and SEO routes.
CI (`.github/workflows/ci.yml`) lints changed files, builds, then runs
`npm run seo:check`.

## 10. Recipes

**Add a fixed page**
1. Create `app/(en)/<path>/page.tsx` with `metadata` that includes
   `alternates: getStaticPageAlternates('/<path>')`.
2. Add the path to `STATIC_PAGES` in `lib/seo/routes.mjs`.
3. If it is a translation of an existing page, add it to that page's entry in
   `LANGUAGE_GROUPS`.

**Add an article**: follow `docs/blog-automation.md`. Add the JSON file; the
catalog, the sitemap and the language links pick it up.

**Add structured data to a page**: add or reuse a builder in
`lib/seo/schema.ts` and render `<JsonLd data={...} />`. Do not write a
`<script type="application/ld+json">` tag by hand.

**Retire or rename an address**: add the redirect (`lib/guide-merges.mjs` for
merged guides, `lib/blog-aliases.mjs` for renamed ones, `next.config.ts` for
anything else) in the same change.

**Change who the organisation says it is** (name, email, profiles): edit
`lib/seo/identity.ts`, then bring `public/llms.txt` and the About page in line.
