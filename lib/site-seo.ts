import type { Metadata } from 'next';
import { SITE_URL } from './config';

// Only published, equivalent pages belong in a language group. Guide translations
// keep their article-level groups in blogCatalog; do not invent missing versions.
const staticLanguageGroups: ReadonlyArray<Readonly<Record<string, string>>> = [
  { en: '/', de: '/de', ru: '/ru' },
  { en: '/about', de: '/de/about', ru: '/ru/about' },
  { en: '/services', de: '/de/services', ru: '/ru/services' },
  { en: '/privacy', de: '/de/privacy' },
  { en: '/terms', de: '/de/terms' },
  { en: '/legal-notice', de: '/de/impressum' },
  { en: '/testimonials', de: '/de/testimonials' },
  { en: '/future-services', de: '/de/future-services', ru: '/ru/future-services' },
];

export function getStaticPageLanguages(path: string): Record<string, string> | undefined {
  const group = staticLanguageGroups.find((languages) => Object.values(languages).includes(path));
  if (!group) return undefined;
  const languages = Object.fromEntries(Object.entries(group).map(([locale, route]) => [locale, new URL(route, SITE_URL).href]));
  if (languages.en) languages['x-default'] = languages.en;
  return languages;
}

export function getStaticPageAlternates(path: string): Metadata['alternates'] {
  const languages = getStaticPageLanguages(path);
  return { canonical: new URL(path, SITE_URL).href, ...(languages ? { languages } : {}) };
}

export const homeAlternates = getStaticPageAlternates('/');

/** A build-time signal: a production build without Vercel remains indexable. */
export function isSearchPreview(environment: Record<string, string | undefined> = process.env): boolean {
  return environment.NODE_ENV === 'development'
    || environment.VERCEL_ENV === 'preview'
    || environment.VERCEL_ENV === 'development';
}
