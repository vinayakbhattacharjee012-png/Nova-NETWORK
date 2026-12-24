import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { reportSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin, sanitizeText } from '@/lib/security';

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`report:${ip}`, 8, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many reports submitted. Please try later.' }, { status: 429 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = reportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const user = await getCurrentUser();
  const { listing_type, listing_id, reason, details } = parsed.data;

  const { error } = await supabase.from('reports').insert({
    listing_type,
    listing_id,
    reporter_id: user?.id ?? null,
    reason: sanitizeText(reason),
    details: details ? sanitizeText(details) : null,
    status: 'open',
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to submit report.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
