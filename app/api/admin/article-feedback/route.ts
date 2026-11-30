import { isAdmin, privateJson } from '@/lib/admin-server';
import { articleFeedbackConfigured, articleFeedbackStore } from '@/lib/article-feedback-store.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdmin())) return privateJson({ error: 'unauthorized' }, 401);
  if (!articleFeedbackConfigured()) return privateJson({ enabled: false });
  try { return privateJson(await articleFeedbackStore('summary', {})); }
  catch { return privateJson({ error: 'unavailable' }, 503); }
}
