import type { MetadataRoute } from 'next';
import { blogLocales, blogPath, getBlogEntries, getBlogLanguages } from '@/app/(en)/blog/blogCatalog';
import { destinationSlugs } from '@/app/(en)/destinations/destinationData';
import { getLibraryArticles } from '@/lib/library-content.mjs';
import { SITE_URL } from '@/lib/config';
import { getStaticPageLanguages, isSearchPreview } from '@/lib/site-seo';
import { sitemapStaticPaths } from '@/lib/seo/routes.mjs';
import listIndex from '@/content/ito-list/_index.json';

const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  if (isSearchPreview()) return [];

  // Static pages have no maintained content-update field. Omit lastmod rather
  // than advertise a single, unrelated date for every page.
  const staticPages: MetadataRoute.Sitemap = sitemapStaticPaths().map((path) => {
    const languages = getStaticPageLanguages(path);
    return { url: `${BASE}${path}`, ...(languages ? { alternates: { languages } } : {}) };
  });

  const blogPages: MetadataRoute.Sitemap = blogLocales.flatMap((locale) => {
    const entries = getBlogEntries(locale);
    if (!entries.length) return [];
    return [
      { url: `${BASE}${blogPath(locale)}`, alternates: { languages: getBlogLanguages() } },
      ...entries.map((entry) => ({
        url: `${BASE}${blogPath(locale, entry.slug)}`,
        lastModified: entry.updatedISO ?? entry.dateISO,
        alternates: { languages: getBlogLanguages(entry.slug) },
      })),
    ];
  });

  const destinations: MetadataRoute.Sitemap = destinationSlugs.map((slug) => ({
    url: `${BASE}/destinations/${slug}`,
  }));

  // /blog library pages are already in blogPages via the catalog.
  const libraryPages: MetadataRoute.Sitemap = [...getLibraryArticles('services'), ...getLibraryArticles('destinations')].map((a) => ({
    url: `${BASE}${a.plannedPath}`,
    lastModified: a.updatedISO ?? a.dateISO,
  }));

  const listPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/the-ito-list` },
    ...(listIndex as { id: string; checkedISO: string }[]).map((entry) => ({ url: `${BASE}/the-ito-list/${entry.id}`, lastModified: entry.checkedISO })),
  ];

  return [...staticPages, ...blogPages, ...destinations, ...libraryPages, ...listPages];
}
