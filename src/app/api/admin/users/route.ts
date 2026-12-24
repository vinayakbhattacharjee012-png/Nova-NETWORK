import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdmin, writeAdminLog } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { isSafeOrigin, sanitizeText } from '@/lib/security';

export async function PATCH(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const body = (await req.json().catch(() => null)) as {
    id?: string;
    role?: 'user' | 'moderator' | 'admin';
    is_banned?: boolean;
    ban_reason?: string;
  } | null;

  if (!body?.id) return NextResponse.json({ error: 'User ID required.' }, { status: 400 });
  if (body.id === user.id && body.is_banned) {
    return NextResponse.json({ error: 'You cannot ban your own account.' }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (body.role && ['user', 'moderator', 'admin'].includes(body.role)) {
    updates.role = body.role;
  }
  if (typeof body.is_banned === 'boolean') {
    updates.is_banned = body.is_banned;
    updates.ban_reason = body.is_banned && body.ban_reason ? sanitizeText(body.ban_reason) : null;
  }

  await supabase.from('users').update(updates).eq('id', body.id);
  await writeAdminLog({
    adminId: user.id,
    action: 'user.update',
    targetType: 'user',
    targetId: body.id,
    metadata: updates,
  });

  return NextResponse.json({ ok: true });
}
