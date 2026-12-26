export type SiteLocale = Readonly<{
  code: string; core?: boolean; tag: string; name: string; english: string;
  dir: 'ltr' | 'rtl'; og: string; status: 'live' | 'planned'; wave: 1 | 2;
}>;
export const LOCALES: readonly SiteLocale[];
export const DEFAULT_LOCALE: 'en';
export function getLocale(code: string): SiteLocale | undefined;
export function liveLocales(): SiteLocale[];
export function coreLocales(): SiteLocale[];
export function localePrefix(code: string): string;
