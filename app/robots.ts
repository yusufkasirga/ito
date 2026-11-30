import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { isSearchPreview } from '@/lib/site-seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    // Preview HTML carries noindex; keep it crawlable so that rule can be read.
    ...(!isSearchPreview() ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
