// Single register of the fixed (non-article) pages of the site.
//
// Every `page.tsx` that is not behind a dynamic segment must appear here, so
// that the sitemap, the language links (hreflang) and the tests agree on what
// the site publishes. `scripts/seo/routes.test.mjs` fails the build when a page
// exists on disk but is missing from this list, or the other way round.
//
// Articles, city pages and library pages are NOT listed here: they come from
// their own collections (see docs/ARCHITECTURE.md, "Content collections").

/**
 * sitemap:
 *   'static'     listed in sitemap.xml from this register
 *   'collection' listed in sitemap.xml by its content collection (guide indexes, The ITO List)
 *   false        deliberately left out; `why` says why
 */
export const STATIC_PAGES = [
  { path: '/', sitemap: 'static' },
  { path: '/about', sitemap: 'static' },
  { path: '/services', sitemap: 'static' },
  { path: '/services/tourism', sitemap: 'static' },
  { path: '/services/medical-tourism', sitemap: 'static' },
  { path: '/contact', sitemap: 'static' },
  { path: '/clinic-quote-check', sitemap: 'static' },
  { path: '/all-turkiye-destinations', sitemap: 'static' },
  { path: '/destinations/compare', sitemap: 'static' },
  { path: '/urgent-help', sitemap: 'static' },
  { path: '/future-services', sitemap: 'static' },
  { path: '/privacy', sitemap: 'static' },
  { path: '/terms', sitemap: 'static' },
  { path: '/legal-notice', sitemap: 'static' },
  { path: '/standard', sitemap: 'static' },
  { path: '/how-we-work', sitemap: 'static' },
  { path: '/editorial-policy', sitemap: 'static' },
  { path: '/de', sitemap: 'static' },
  { path: '/de/impressum', sitemap: 'static' },
  { path: '/de/about', sitemap: 'static' },
  { path: '/de/services', sitemap: 'static' },
  { path: '/de/privacy', sitemap: 'static' },
  { path: '/de/terms', sitemap: 'static' },
  { path: '/de/future-services', sitemap: 'static' },
  { path: '/ru', sitemap: 'static' },
  { path: '/ru/about', sitemap: 'static' },
  { path: '/ru/services', sitemap: 'static' },
  { path: '/ru/future-services', sitemap: 'static' },
  // Served by app/[locale]/page.tsx from lib/i18n/messages/<code>.ts.
  { path: '/ar', sitemap: 'static' },
  { path: '/fa', sitemap: 'static' },
  { path: '/pl', sitemap: 'static' },
  { path: '/nl', sitemap: 'static' },
  { path: '/fr', sitemap: 'static' },
  { path: '/es', sitemap: 'static' },
  { path: '/zh-cn', sitemap: 'static' },
  { path: '/ko', sitemap: 'static' },
  { path: '/it', sitemap: 'static' },
  { path: '/az', sitemap: 'static' },
  { path: '/ka', sitemap: 'static' },
  { path: '/cs', sitemap: 'static' },
  { path: '/sv', sitemap: 'static' },
  { path: '/el', sitemap: 'static' },
  { path: '/bg', sitemap: 'static' },
  { path: '/uk', sitemap: 'static' },
  { path: '/ro', sitemap: 'static' },
  { path: '/ar/services', sitemap: 'static' },
  { path: '/fa/services', sitemap: 'static' },
  { path: '/pl/services', sitemap: 'static' },
  { path: '/nl/services', sitemap: 'static' },
  { path: '/fr/services', sitemap: 'static' },
  { path: '/es/services', sitemap: 'static' },
  { path: '/zh-cn/services', sitemap: 'static' },
  { path: '/ko/services', sitemap: 'static' },
  { path: '/it/services', sitemap: 'static' },
  { path: '/az/services', sitemap: 'static' },
  { path: '/ka/services', sitemap: 'static' },
  { path: '/cs/services', sitemap: 'static' },
  { path: '/sv/services', sitemap: 'static' },
  { path: '/el/services', sitemap: 'static' },
  { path: '/bg/services', sitemap: 'static' },
  { path: '/uk/services', sitemap: 'static' },
  { path: '/ro/services', sitemap: 'static' },
  { path: '/de/the-ito-list', sitemap: 'static' },
  { path: '/ru/the-ito-list', sitemap: 'static' },
  { path: '/ar/the-ito-list', sitemap: 'static' },
  { path: '/fa/the-ito-list', sitemap: 'static' },
  { path: '/pl/the-ito-list', sitemap: 'static' },
  { path: '/nl/the-ito-list', sitemap: 'static' },
  { path: '/fr/the-ito-list', sitemap: 'static' },
  { path: '/es/the-ito-list', sitemap: 'static' },
  { path: '/zh-cn/the-ito-list', sitemap: 'static' },
  { path: '/ko/the-ito-list', sitemap: 'static' },
  { path: '/it/the-ito-list', sitemap: 'static' },
  { path: '/az/the-ito-list', sitemap: 'static' },
  { path: '/ka/the-ito-list', sitemap: 'static' },
  { path: '/cs/the-ito-list', sitemap: 'static' },
  { path: '/sv/the-ito-list', sitemap: 'static' },
  { path: '/el/the-ito-list', sitemap: 'static' },
  { path: '/bg/the-ito-list', sitemap: 'static' },
  { path: '/uk/the-ito-list', sitemap: 'static' },
  { path: '/ro/the-ito-list', sitemap: 'static' },

  { path: '/blog', sitemap: 'collection' },
  { path: '/de/blog', sitemap: 'collection' },
  { path: '/ru/blog', sitemap: 'collection' },
  { path: '/the-ito-list', sitemap: 'collection' },
  { path: '/the-ito-list/compare', sitemap: 'static' },

  { path: '/testimonials', sitemap: false, why: 'Indexable, but never listed in the sitemap. Add it once the quotes carry a source.' },
  { path: '/de/testimonials', sitemap: false, why: 'Same as /testimonials.' },
  { path: '/links', sitemap: false, why: 'noindex: link-in-bio page for social profiles.' },
  { path: '/de/links', sitemap: false, why: 'noindex: link-in-bio page for social profiles.' },
];

/** Route prefixes that are never public search pages. */
export const PRIVATE_PREFIXES = ['/admin', '/api', '/preview'];

// Only published, equivalent pages belong in a language group. Guide translations
// keep their article-level groups in app/blog/blogCatalog.ts; do not invent
// missing versions.
export const LANGUAGE_GROUPS = [
  { en: '/', de: '/de', ru: '/ru', ar: '/ar', fa: '/fa', pl: '/pl', nl: '/nl', fr: '/fr', es: '/es', 'zh-cn': '/zh-cn', ko: '/ko', it: '/it', ro: '/ro', uk: '/uk', bg: '/bg', el: '/el', sv: '/sv', cs: '/cs', ka: '/ka', az: '/az' },
  { en: '/about', de: '/de/about', ru: '/ru/about' },
  { en: '/services', de: '/de/services', ru: '/ru/services', ar: '/ar/services', fa: '/fa/services', pl: '/pl/services', nl: '/nl/services', fr: '/fr/services', es: '/es/services', 'zh-cn': '/zh-cn/services', ko: '/ko/services', it: '/it/services', ro: '/ro/services', uk: '/uk/services', bg: '/bg/services', el: '/el/services', sv: '/sv/services', cs: '/cs/services', ka: '/ka/services', az: '/az/services' },
  { en: '/the-ito-list', de: '/de/the-ito-list', ru: '/ru/the-ito-list', ar: '/ar/the-ito-list', fa: '/fa/the-ito-list', pl: '/pl/the-ito-list', nl: '/nl/the-ito-list', fr: '/fr/the-ito-list', es: '/es/the-ito-list', 'zh-cn': '/zh-cn/the-ito-list', ko: '/ko/the-ito-list', it: '/it/the-ito-list', ro: '/ro/the-ito-list', uk: '/uk/the-ito-list', bg: '/bg/the-ito-list', el: '/el/the-ito-list', sv: '/sv/the-ito-list', cs: '/cs/the-ito-list', ka: '/ka/the-ito-list', az: '/az/the-ito-list' },
  { en: '/privacy', de: '/de/privacy' },
  { en: '/terms', de: '/de/terms' },
  { en: '/legal-notice', de: '/de/impressum' },
  { en: '/testimonials', de: '/de/testimonials' },
  { en: '/future-services', de: '/de/future-services', ru: '/ru/future-services' },
];

export function sitemapStaticPaths() {
  return STATIC_PAGES.filter((page) => page.sitemap === 'static').map((page) => page.path);
}
