import { acceptsMutation } from '@/lib/admin-auth.mjs';
import { isAdmin, notifyStoredLead, privateJson, readJson, storeErrorResponse, validId, validRevision } from '@/lib/admin-server';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!acceptsMutation(request)) return privateJson({ error: 'forbidden' }, 403);
  if (!(await isAdmin())) return privateJson({ error: 'unauthorized' }, 401);
  const { id } = await params;
  if (!validId(id)) return privateJson({ error: 'not-found' }, 404);
  try {
    const body = await readJson(request, 1024);
    if (!validRevision(body.revision) || Object.keys(body).some(key => key !== 'revision')) return privateJson({ error: 'invalid-input' }, 400);
    const result = await notifyStoredLead(id, body.revision);
    return privateJson(result, result.trackingPending ? 202 : 200);
  } catch (error) { return storeErrorResponse(error); }
}
