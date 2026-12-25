export function isBotUserAgent(ua: unknown): boolean;
export function isLikelyAutomation(nav: { webdriver?: boolean; userAgent?: string } | null | undefined): boolean;
export const ENGAGED_MIN_VISIBLE_MS: number;
export function isEngaged(input: { visibleMs: number; interacted: boolean }): boolean;
export const SPAM_REFERRER_HOSTS: string[];
export function isSpamReferrer(referrer: unknown, list?: string[]): boolean;
export const HUMAN_SIGNAL_EVENTS: string[];
export const HUMAN_FALLBACK_VISIBLE_MS: number;
export function shouldStartAnalytics(input: { interacted: boolean; visibleMs: number }): boolean;
