import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin, sanitizeText } from '@/lib/security';

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many messages sent. Please try later.' }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 }
    );
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Contact storage is not configured yet. Please connect Supabase.' },
      { status: 503 }
    );
  }

  const user = await getCurrentUser();
  const { error } = await supabase.from('contact_messages').insert({
    name: sanitizeText(parsed.data.name),
    email: parsed.data.email,
    topic: sanitizeText(parsed.data.topic),
    message: sanitizeText(parsed.data.message),
    user_id: user?.id ?? null,
    status: 'open',
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to submit inquiry.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
