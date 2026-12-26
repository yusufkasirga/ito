import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { isSearchPreview } from '@/lib/site-seo';
import { AI_CRAWLERS, DISALLOWED_PATHS } from '@/lib/seo/crawlers';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOWED_PATHS },
      // Same access for AI search crawlers, stated by name. See lib/seo/crawlers.ts.
      { userAgent: AI_CRAWLERS, allow: '/', disallow: DISALLOWED_PATHS },
    ],
    // Preview HTML carries noindex; keep it crawlable so that rule can be read.
    ...(!isSearchPreview() ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
