import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { getReviewsForListing } from '@/lib/supabase/queries';
import { reviewSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin, sanitizeText } from '@/lib/security';

export async function GET(req: NextRequest) {
  const listingType = req.nextUrl.searchParams.get('listing_type');
  const listingId = req.nextUrl.searchParams.get('listing_id');
  if ((listingType !== 'server' && listingType !== 'bot') || !listingId) {
    return NextResponse.json({ error: 'Invalid query parameters.' }, { status: 400 });
  }
  const reviews = await getReviewsForListing(listingType, listingId);
  return NextResponse.json({ reviews });
}

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Sign in with Discord to post a review.' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`review:${user.id}:${ip}`, 10, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Review rate limit reached.' }, { status: 429 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const { listing_type, listing_id, rating, title, content } = parsed.data;
  const table = listing_type === 'server' ? 'servers' : 'bots';
  const { data: listing } = await supabase
    .from(table)
    .select('id, owner_id, status')
    .eq('id', listing_id)
    .maybeSingle();

  if (!listing || listing.status !== 'approved') {
    return NextResponse.json({ error: 'Listing not found.' }, { status: 404 });
  }

  const { data: saved, error } = await supabase
    .from('reviews')
    .upsert(
      {
        listing_type,
        listing_id,
        user_id: user.id,
        rating,
        title: title ? sanitizeText(title) : null,
        content: sanitizeText(content),
      },
      { onConflict: 'listing_type,listing_id,user_id' }
    )
    .select('*, user:users(id, discord_id, username, global_name, avatar_url, role)')
    .single();

  if (error || !saved) {
    return NextResponse.json({ error: 'Failed to save review.' }, { status: 500 });
  }

  return NextResponse.json({ review: saved }, { status: 201 });
}
