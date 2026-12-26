import { gateway } from '@/lib/admin-store.mjs';
import { isAdmin, privateJson, reportKeyAccepted } from '@/lib/admin-server';
import { reportSince, weeklyReport } from '@/lib/lead-report.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const WEEKS = 4;

/** Enquiry counts per week by page, language and entry point. No visitor details. */
export async function GET(request: Request) {
  if (!reportKeyAccepted(request) && !(await isAdmin())) return privateJson({ error: 'unauthorized' }, 401);
  try {
    const now = Date.now();
    const { leads } = await gateway('report', { since: reportSince(now, WEEKS) }) as { leads: Record<string, string>[] };
    return privateJson(weeklyReport(leads, { now, weeks: WEEKS }));
  } catch { return privateJson({ error: 'unavailable' }, 503); }
}
