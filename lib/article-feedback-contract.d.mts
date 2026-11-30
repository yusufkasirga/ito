export type ArticleFeedbackLocale = 'en' | 'de' | 'es' | 'ko' | 'zh-CN';
export type ArticleFeedbackReason = 'answered' | 'missing-information' | 'unclear' | 'outdated' | 'broken-link' | 'wrong-language';
export type ArticleFeedbackContext = { path: string; locale: ArticleFeedbackLocale; revision: string };
export type ArticleFeedbackInput = ArticleFeedbackContext & { requestId: string; helpful: boolean; reason: ArticleFeedbackReason };
export const ARTICLE_FEEDBACK_LOCALES: ArticleFeedbackLocale[];
export const ARTICLE_FEEDBACK_REASONS: ArticleFeedbackReason[];
export function validArticlePath(value: unknown): value is string;
export function validArticleFeedback(value: unknown): value is ArticleFeedbackInput;
