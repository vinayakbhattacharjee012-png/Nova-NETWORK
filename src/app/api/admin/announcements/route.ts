import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdmin, writeAdminLog } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { announcementSchema } from '@/lib/validation';
import { isSafeOrigin, sanitizeText } from '@/lib/security';

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = announcementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const { data: created, error } = await supabase
    .from('announcements')
    .insert({
      title: sanitizeText(parsed.data.title),
      message: sanitizeText(parsed.data.message),
      severity: parsed.data.severity,
      link_url: parsed.data.link_url,
      is_active: parsed.data.is_active,
      created_by: user.id,
    })
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: 'Failed to create announcement.' }, { status: 500 });

  await writeAdminLog({
    adminId: user.id,
    action: 'announcement.create',
    targetType: 'announcement',
    targetId: created.id,
    metadata: { title: created.title },
  });

  return NextResponse.json({ announcement: created }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const body = (await req.json().catch(() => null)) as { id?: string; is_active?: boolean } | null;
  if (!body?.id || typeof body.is_active !== 'boolean') {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  await supabase.from('announcements').update({ is_active: body.is_active }).eq('id', body.id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Announcement ID required.' }, { status: 400 });

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  await supabase.from('announcements').delete().eq('id', id);
  return NextResponse.json({ ok: true });
}
