import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdminOrModerator } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { serverUpdateSchema } from '@/lib/validation';
import { isSafeOrigin, sanitizeText } from '@/lib/security';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const { data } = await supabase
    .from('servers')
    .select('*, category:categories(*), owner:users(id, discord_id, username, global_name, avatar_url, role)')
    .eq('id', id)
    .maybeSingle();

  if (!data) return NextResponse.json({ error: 'Server not found.' }, { status: 404 });

  if (data.status !== 'approved') {
    const user = await getCurrentUser();
    const canView =
      user && (user.id === data.owner_id || (await isAdminOrModerator(user)));
    if (!canView) return NextResponse.json({ error: 'Server not found.' }, { status: 404 });
  }

  return NextResponse.json({ server: data });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });

  const { id } = await params;
  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const { data: existing } = await supabase
    .from('servers')
    .select('id, owner_id')
    .eq('id', id)
    .maybeSingle();
  if (!existing) return NextResponse.json({ error: 'Server not found.' }, { status: 404 });

  const privileged = await isAdminOrModerator(user);
  if (existing.owner_id !== user.id && !privileged) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = serverUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};
  const d = parsed.data;
  if (d.name !== undefined) updates.name = sanitizeText(d.name);
  if (d.short_description !== undefined) updates.short_description = sanitizeText(d.short_description);
  if (d.description !== undefined) updates.description = sanitizeText(d.description);
  if (d.invite_url !== undefined) updates.invite_url = d.invite_url;
  if (d.icon_url !== undefined) updates.icon_url = d.icon_url;
  if (d.banner_url !== undefined) updates.banner_url = d.banner_url;
  if (d.website_url !== undefined) updates.website_url = d.website_url;
  if (d.category_id !== undefined) updates.category_id = d.category_id;
  if (d.tags !== undefined) updates.tags = d.tags.map((t) => sanitizeText(t).toLowerCase());
  if (d.member_count !== undefined) updates.member_count = d.member_count;
  if (d.online_count !== undefined) updates.online_count = d.online_count;

  const { data: updated, error } = await supabase
    .from('servers')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: 'Failed to update server.' }, { status: 500 });
  return NextResponse.json({ server: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });

  const { id } = await params;
  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const { data: existing } = await supabase
    .from('servers')
    .select('id, owner_id')
    .eq('id', id)
    .maybeSingle();
  if (!existing) return NextResponse.json({ error: 'Server not found.' }, { status: 404 });

  const privileged = await isAdminOrModerator(user);
  if (existing.owner_id !== user.id && !privileged) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  await supabase.from('servers').delete().eq('id', id);
  return NextResponse.json({ ok: true });
}
