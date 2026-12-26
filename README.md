# Itinerary of Türkiye (ITO)

The website at <https://itineraryofturkiye.com>: travel guides to Türkiye and an
enquiry form for private trip planning. English is the main language; parts of
the site are also published in German, Russian, Spanish, Korean and Chinese.

Built with Next.js 16 (App Router), React 19 and TypeScript. Hosted on Vercel:
every push to `main` goes live.

> Next.js 16 differs from older versions. Before changing framework code, read
> the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # runs every content check and test first (prebuild)
npm run seo:check  # after a build: checks the pages the way a crawler sees them
```

Environment variables are optional for local work. They are listed in
`docs/ARCHITECTURE.md` under "Configuration".

## Where things are

| You want to change | Look in |
| --- | --- |
| A fixed page (home, about, contact, services) | `app/(en)/<path>/page.tsx` |
| A guide or blog article | `content/blog/<language>/` and `content/library/` (JSON) |
| A city page | `app/(en)/destinations/` |
| The languages of the site | `lib/i18n/locales.mjs`, `docs/LANGUAGES.md` |
| What search engines and AI crawlers are told | `lib/seo/`, `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt` |
| The enquiry form and where enquiries go | `app/(en)/components/LeadForm.tsx`, `lib/lead-form.mjs`, `app/api/leads/` |
| The admin panel | `app/(en)/admin/`, `docs/admin-panel.md` |
| Redirects and response headers | `next.config.ts` |
| Checks that run before every build | `scripts/` |

`docs/ARCHITECTURE.md` explains how these parts fit together and gives
step-by-step recipes for the common changes.

## Rules that keep the site healthy

1. A page that exists must be registered. Fixed pages go in
   `lib/seo/routes.mjs`; the build fails if one is missing.
2. Structured data is built in `lib/seo/schema.ts` and rendered with
   `<JsonLd>`. It may only state what the visible page also says.
3. An address never changes without a redirect in `next.config.ts`.
4. Content is checked before it ships. `npm run build` stops on a failed check;
   do not skip or weaken a check to get a build through.
5. Nothing is published that the team cannot stand behind: no invented visits,
   reviews, credentials or prices. See `/editorial-policy` on the site and
   `docs/blog-automation.md`.
