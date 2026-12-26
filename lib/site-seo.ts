import type { Metadata } from 'next';
import { SITE_URL } from './config';
import { getLocale } from './i18n/locales.mjs';
import { LANGUAGE_GROUPS } from './seo/routes.mjs';

export function getStaticPageLanguages(path: string): Record<string, string> | undefined {
  const group = LANGUAGE_GROUPS.find((languages) => Object.values(languages).includes(path));
  if (!group) return undefined;
  const languages = Object.fromEntries(Object.entries(group).map(([locale, route]) => [getLocale(locale)?.tag ?? locale, new URL(route, SITE_URL).href]));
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
