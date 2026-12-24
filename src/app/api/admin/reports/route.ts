import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdminOrModerator, writeAdminLog } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { isSafeOrigin, sanitizeText } from '@/lib/security';

export async function PATCH(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!(await isAdminOrModerator(user)) || !user) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const body = (await req.json().catch(() => null)) as {
    id?: string;
    status?: 'reviewing' | 'resolved' | 'dismissed';
    resolution_note?: string;
  } | null;

  if (!body?.id || !body.status || !['reviewing', 'resolved', 'dismissed'].includes(body.status)) {
    return NextResponse.json({ error: 'Invalid report update.' }, { status: 400 });
  }

  await supabase
    .from('reports')
    .update({
      status: body.status,
      resolution_note: body.resolution_note ? sanitizeText(body.resolution_note) : null,
      resolved_by: user.id,
      resolved_at: body.status === 'resolved' || body.status === 'dismissed' ? new Date().toISOString() : null,
    })
    .eq('id', body.id);

  await writeAdminLog({
    adminId: user.id,
    action: `report.${body.status}`,
    targetType: 'report',
    targetId: body.id,
  });

  return NextResponse.json({ ok: true });
}
