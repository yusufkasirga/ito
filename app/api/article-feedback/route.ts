import { acceptsMutation } from '@/lib/admin-auth.mjs';
import { allowedRequest, privateJson, readJson } from '@/lib/admin-server';
import { validArticleFeedback } from '@/lib/article-feedback-contract.mjs';
import { articleFeedbackContext } from '@/lib/article-feedback-content';
import { ArticleFeedbackConflict, articleFeedbackConfigured, articleFeedbackStore } from '@/lib/article-feedback-store.mjs';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  if (!acceptsMutation(request)) return privateJson({ error: 'forbidden' }, 403);
  if (!articleFeedbackConfigured()) return privateJson({ error: 'unavailable' }, 503);
  let body;
  try { body = await readJson(request, 2048); }
  catch { return privateJson({ error: 'invalid-input' }, 400); }
  if (!validArticleFeedback(body)) return privateJson({ error: 'invalid-input' }, 400);
  try {
    const context = articleFeedbackContext(body.path);
    if (!context || context.locale !== body.locale) return privateJson({ error: 'invalid-article' }, 400);
    if (context.revision !== body.revision) return privateJson({ error: 'article-changed' }, 409);
    if (!(await allowedRequest(request, 'feedback'))) return privateJson({ error: 'try-later' }, 429);
    const result = await articleFeedbackStore('save', body);
    return privateJson({ success: result.recorded === true });
  } catch (error) {
    return error instanceof ArticleFeedbackConflict
      ? privateJson({ error: 'feedback-identity-conflict' }, 409)
      : privateJson({ error: 'unavailable' }, 503);
  }
}
