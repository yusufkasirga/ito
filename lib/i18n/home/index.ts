// Server-side entry to the home page text. Client components must not import
// this file (it would ship every language to the browser); they take their text
// as props, with English from ./en as the fallback.
import { homeText as ar } from './ar';
import { homeText as az } from './az';
import { homeText as bg } from './bg';
import { homeText as cs } from './cs';
import { homeText as de } from './de';
import { homeText as el } from './el';
import { homeText as es } from './es';
import { homeText as fa } from './fa';
import { homeText as fr } from './fr';
import { homeText as it } from './it';
import { homeText as ka } from './ka';
import { homeText as ko } from './ko';
import { homeText as nl } from './nl';
import { homeText as pl } from './pl';
import { homeText as ro } from './ro';
import { homeText as ru } from './ru';
import { homeText as sv } from './sv';
import { homeText as uk } from './uk';
import { homeText as zhCn } from './zh-cn';
import { homeText, type HomeText } from './en';

const TEXT: Record<string, HomeText> = {
  en: homeText,
  de,
  ru,
  es,
  'zh-cn': zhCn,
  ko,
  ar,
  fa,
  pl,
  nl,
  fr,
  it,
  ro,
  uk,
  bg,
  el,
  sv,
  cs,
  ka,
  az,
};

/** The home page text of a language, or undefined when it has none yet. */
export function getHomeText(code: string): HomeText | undefined {
  return Object.hasOwn(TEXT, code) ? TEXT[code] : undefined;
}

export type { HomeText };
