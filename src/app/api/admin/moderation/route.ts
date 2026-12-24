import { NextRequest, NextResponse } from 'next/server';
import { createNotification, getCurrentUser, isAdminOrModerator, writeAdminLog } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { adminModerationSchema } from '@/lib/validation';
import { isSafeOrigin, sanitizeText } from '@/lib/security';

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!(await isAdminOrModerator(user)) || !user) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = adminModerationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid moderation action.' }, { status: 400 });
  }

  const { listing_type, listing_id, action, reason } = parsed.data;
  const table = listing_type === 'server' ? 'servers' : 'bots';

  const { data: listing } = await supabase
    .from(table)
    .select('id, name, owner_id, slug')
    .eq('id', listing_id)
    .maybeSingle();

  if (!listing) {
    return NextResponse.json({ error: 'Listing not found.' }, { status: 404 });
  }

  const safeReason = reason ? sanitizeText(reason) : null;

  if (action === 'delete') {
    await supabase.from(table).delete().eq('id', listing_id);
  } else {
    const updates: Record<string, unknown> = {};
    if (action === 'approve') {
      updates.status = 'approved';
      updates.rejection_reason = null;
    } else if (action === 'reject') {
      updates.status = 'rejected';
      updates.rejection_reason = safeReason || 'Did not meet NOVA NETWORK listing guidelines.';
    } else if (action === 'suspend') {
      updates.status = 'suspended';
      updates.rejection_reason = safeReason || 'Suspended by moderation team.';
    } else if (action === 'verify') {
      updates.is_verified = true;
    } else if (action === 'unverify') {
      updates.is_verified = false;
    } else if (action === 'feature') {
      updates.is_featured = true;
    } else if (action === 'unfeature') {
      updates.is_featured = false;
    }
    await supabase.from(table).update(updates).eq('id', listing_id);
  }

  await writeAdminLog({
    adminId: user.id,
    action: `${listing_type}.${action}`,
    targetType: listing_type,
    targetId: listing_id,
    metadata: { name: listing.name, reason: safeReason },
  });

  if (['approve', 'reject', 'suspend', 'verify'].includes(action)) {
    const titles: Record<string, string> = {
      approve: `${listing.name} is now live`,
      reject: `${listing.name} was rejected`,
      suspend: `${listing.name} was suspended`,
      verify: `${listing.name} has been verified`,
    };
    await createNotification({
      userId: listing.owner_id,
      title: titles[action] ?? 'Listing updated',
      message: safeReason || `Your ${listing_type} listing "${listing.name}" was updated by a moderator.`,
      kind: action === 'approve' || action === 'verify' ? 'success' : 'warning',
      linkUrl: action === 'delete' ? null : `/${listing_type}s/${listing.slug}`,
    });
  }

  return NextResponse.json({ ok: true });
}
