// Server-side entry to the language files. Client components must not import
// this file (it would ship every language to the browser); they take the text
// they need as props, with English from ./en as the fallback.
import * as ar from './ar';
import * as de from './de';
import * as en from './en';
import * as fa from './fa';
import * as es from './es';
import * as fr from './fr';
import * as it from './it';
import * as ko from './ko';
import * as nl from './nl';
import * as pl from './pl';
import * as ru from './ru';
import * as zhCn from './zh-cn';
import * as ro from './ro';
import * as uk from './uk';
import * as bg from './bg';
import * as el from './el';
import * as sv from './sv';
import * as cs from './cs';
import * as ka from './ka';
import * as az from './az';
import type { Messages } from './types';

const MESSAGES: Record<string, Messages> = { en, de, ru, es, 'zh-cn': zhCn, ar, fa, pl, nl, fr, ko, it, ro, uk, bg, el, sv, cs, ka, az };

/** The text of a language, or undefined when the language has no core pages yet. */
export function getMessages(code: string): Messages | undefined {
  return Object.hasOwn(MESSAGES, code) ? MESSAGES[code] : undefined;
}

export type { EnquiryMessages, FooterMessages, ServicesMessages, HeaderMessages, HomeMessages, LeadFormMessages, Messages } from './types';
