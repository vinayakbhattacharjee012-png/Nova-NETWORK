import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdmin, writeAdminLog } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { categorySchema } from '@/lib/validation';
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
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const { data: created, error } = await supabase
    .from('categories')
    .insert({
      name: sanitizeText(parsed.data.name),
      slug: parsed.data.slug,
      description: sanitizeText(parsed.data.description),
      icon: sanitizeText(parsed.data.icon),
      kind: parsed.data.kind,
      sort_order: parsed.data.sort_order,
    })
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: 'Failed to create category (slug may already exist).' }, { status: 409 });

  await writeAdminLog({
    adminId: user.id,
    action: 'category.create',
    targetType: 'category',
    targetId: created.id,
    metadata: { name: created.name },
  });

  return NextResponse.json({ category: created }, { status: 201 });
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
  if (!id) return NextResponse.json({ error: 'Category ID required.' }, { status: 400 });

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  await supabase.from('categories').delete().eq('id', id);
  await writeAdminLog({
    adminId: user.id,
    action: 'category.delete',
    targetType: 'category',
    targetId: id,
  });

  return NextResponse.json({ ok: true });
}
