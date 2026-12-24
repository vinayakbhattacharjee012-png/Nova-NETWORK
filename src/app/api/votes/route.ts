import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { voteSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin } from '@/lib/security';

const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Sign in with Discord to upvote.' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`vote:${user.id}:${ip}`, 20, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many requests. Please slow down.' }, { status: 429 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = voteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid vote request.' }, { status: 400 });
  }

  const { listing_type, listing_id } = parsed.data;
  const table = listing_type === 'server' ? 'servers' : 'bots';

  const { data: listing } = await supabase
    .from(table)
    .select('id, status, upvote_count')
    .eq('id', listing_id)
    .maybeSingle();

  if (!listing || listing.status !== 'approved') {
    return NextResponse.json({ error: 'Listing not found.' }, { status: 404 });
  }

  const cutoff = new Date(Date.now() - TWELVE_HOURS_MS).toISOString();
  const { data: recentVote } = await supabase
    .from('votes')
    .select('id, created_at')
    .eq('listing_type', listing_type)
    .eq('listing_id', listing_id)
    .eq('user_id', user.id)
    .gte('created_at', cutoff)
    .maybeSingle();

  if (recentVote) {
    return NextResponse.json(
      { error: 'You can upvote this listing again after 12 hours.' },
      { status: 429 }
    );
  }

  const { error: voteErr } = await supabase.from('votes').insert({
    listing_type,
    listing_id,
    user_id: user.id,
  });

  if (voteErr) {
    return NextResponse.json({ error: 'Failed to record upvote.' }, { status: 500 });
  }

  const newCount = (listing.upvote_count ?? 0) + 1;
  await supabase.from(table).update({ upvote_count: newCount }).eq('id', listing_id);

  // Track daily analytics rollup
  const today = new Date().toISOString().slice(0, 10);
  const { data: analytic } = await supabase
    .from('listing_analytics')
    .select('id, upvotes')
    .eq('listing_type', listing_type)
    .eq('listing_id', listing_id)
    .eq('date', today)
    .maybeSingle();

  if (analytic) {
    await supabase
      .from('listing_analytics')
      .update({ upvotes: (analytic.upvotes ?? 0) + 1 })
      .eq('id', analytic.id);
  } else {
    await supabase.from('listing_analytics').insert({
      listing_type,
      listing_id,
      date: today,
      views: 0,
      invite_clicks: 0,
      upvotes: 1,
    });
  }

  return NextResponse.json({ ok: true, upvote_count: newCount });
}
