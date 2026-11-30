import type { ArticleFeedbackInput, ArticleFeedbackContext, ArticleFeedbackReason } from './article-feedback-contract.mjs';
import type { StoreEnvironment } from './admin-store.mjs';
export type ArticleFeedbackEnvironment = StoreEnvironment & { ITO_FEEDBACK_ENABLED?: string; ITO_ADMIN_SESSION_SECRET?: string; ITO_ADMIN_PASSWORD_HASH?: string };
export type ArticleFeedbackSummary = {
  enabled: true; sampled: number; helpful: number; notHelpful: number; sampleLimited: boolean; scanLimitReached: boolean;
  rows: (ArticleFeedbackContext & { total: number; helpful: number; notHelpful: number; reasons: Partial<Record<ArticleFeedbackReason, number>>; latest_at: string })[];
};
export class ArticleFeedbackConflict extends Error { constructor(); }
export function articleFeedbackConfigured(env?: ArticleFeedbackEnvironment): boolean;
export function articleFeedbackStore<T = Record<string, unknown>>(
  action: 'save' | 'summary', payload: ArticleFeedbackInput | Record<string, unknown>,
  options?: { env?: ArticleFeedbackEnvironment; blobImpl?: Pick<typeof import('@vercel/blob'), 'get' | 'put' | 'list'>; now?: () => number },
): Promise<T>;
