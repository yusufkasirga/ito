export type SiteLocale = Readonly<{
  code: string; tag: string; name: string; english: string;
  dir: 'ltr' | 'rtl'; og: string; status: 'live' | 'planned'; wave: 1 | 2;
}>;
export const LOCALES: readonly SiteLocale[];
export const DEFAULT_LOCALE: 'en';
export function getLocale(code: string): SiteLocale | undefined;
export function liveLocales(): SiteLocale[];
export function localePrefix(code: string): string;
