// The languages of the site, in one place.
//
// A language is 'live' once it has pages on the site; 'planned' reserves its
// place without publishing anything. The order of the planned languages follows
// foreign visitor arrivals to Türkiye (Ministry of Culture and Tourism border
// statistics, January to November 2026), grouped by the language visitors read.
//
// To open a language: see docs/LANGUAGES.md.
//
//   code  URL prefix, lower case ('' for English, which has no prefix)
//   tag   BCP 47 tag for <html lang> and hreflang
//   dir   text direction; 'rtl' flips the page for Arabic and Persian
//   og    Open Graph locale
//   core  true once the language has its own home page, menu and enquiry form
//         (text in lib/i18n/messages/<code>.ts); it then appears in the language menu.
//         Without it a live language only has guides.

/** @type {ReadonlyArray<Readonly<{ code: string; core?: boolean; tag: string; name: string; english: string; dir: 'ltr' | 'rtl'; og: string; status: 'live' | 'planned'; wave: 1 | 2 }>>} */
export const LOCALES = [
  { code: 'en', core: true, tag: 'en', name: 'English', english: 'English', dir: 'ltr', og: 'en_US', status: 'live', wave: 1 },
  { code: 'de', core: true, tag: 'de', name: 'Deutsch', english: 'German', dir: 'ltr', og: 'de_DE', status: 'live', wave: 1 },
  { code: 'ru', core: true, tag: 'ru', name: 'Русский', english: 'Russian', dir: 'ltr', og: 'ru_RU', status: 'live', wave: 1 },
  { code: 'es', core: true, tag: 'es', name: 'Español', english: 'Spanish', dir: 'ltr', og: 'es_ES', status: 'live', wave: 1 },
  { code: 'zh-cn', core: true, tag: 'zh-CN', name: '简体中文', english: 'Chinese (Simplified)', dir: 'ltr', og: 'zh_CN', status: 'live', wave: 1 },
  { code: 'ko', core: true, tag: 'ko', name: '한국어', english: 'Korean', dir: 'ltr', og: 'ko_KR', status: 'live', wave: 2 },
  { code: 'ar', core: true, tag: 'ar', name: 'العربية', english: 'Arabic', dir: 'rtl', og: 'ar_AR', status: 'live', wave: 1 },
  { code: 'fa', core: true, tag: 'fa', name: 'فارسی', english: 'Persian', dir: 'rtl', og: 'fa_IR', status: 'live', wave: 1 },
  { code: 'pl', core: true, tag: 'pl', name: 'Polski', english: 'Polish', dir: 'ltr', og: 'pl_PL', status: 'live', wave: 1 },
  { code: 'nl', core: true, tag: 'nl', name: 'Nederlands', english: 'Dutch', dir: 'ltr', og: 'nl_NL', status: 'live', wave: 1 },
  { code: 'fr', core: true, tag: 'fr', name: 'Français', english: 'French', dir: 'ltr', og: 'fr_FR', status: 'live', wave: 1 },

  { code: 'it', core: true, tag: 'it', name: 'Italiano', english: 'Italian', dir: 'ltr', og: 'it_IT', status: 'live', wave: 2 },
  { code: 'ro', core: true, tag: 'ro', name: 'Română', english: 'Romanian', dir: 'ltr', og: 'ro_RO', status: 'live', wave: 2 },
  { code: 'uk', core: true, tag: 'uk', name: 'Українська', english: 'Ukrainian', dir: 'ltr', og: 'uk_UA', status: 'live', wave: 2 },
  { code: 'bg', core: true, tag: 'bg', name: 'Български', english: 'Bulgarian', dir: 'ltr', og: 'bg_BG', status: 'live', wave: 2 },
  { code: 'el', core: true, tag: 'el', name: 'Ελληνικά', english: 'Greek', dir: 'ltr', og: 'el_GR', status: 'live', wave: 2 },
  { code: 'sv', core: true, tag: 'sv', name: 'Svenska', english: 'Swedish', dir: 'ltr', og: 'sv_SE', status: 'live', wave: 2 },
  { code: 'cs', core: true, tag: 'cs', name: 'Čeština', english: 'Czech', dir: 'ltr', og: 'cs_CZ', status: 'live', wave: 2 },
  { code: 'ka', core: true, tag: 'ka', name: 'ქართული', english: 'Georgian', dir: 'ltr', og: 'ka_GE', status: 'live', wave: 2 },
  { code: 'az', core: true, tag: 'az', name: 'Azərbaycanca', english: 'Azerbaijani', dir: 'ltr', og: 'az_AZ', status: 'live', wave: 2 },
];

export const DEFAULT_LOCALE = 'en';

export function getLocale(code) {
  return LOCALES.find((locale) => locale.code === String(code).toLowerCase());
}

export function liveLocales() {
  return LOCALES.filter((locale) => locale.status === 'live');
}

/** Languages with their own home page, menu and enquiry form. */
export function coreLocales() {
  return liveLocales().filter((locale) => locale.core);
}

/** URL prefix of a language: '' for English, '/de' for German. */
export function localePrefix(code) {
  return code === DEFAULT_LOCALE ? '' : `/${code}`;
}
