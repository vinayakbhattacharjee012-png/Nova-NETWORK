import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { getBots } from '@/lib/supabase/queries';
import { botSubmissionSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin, sanitizeText } from '@/lib/security';
import { slugify } from '@/lib/utils';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const result = await getBots({
    q: sp.get('q') ?? undefined,
    category: sp.get('category') ?? undefined,
    tag: sp.get('tag') ?? undefined,
    sort: (sp.get('sort') as 'trending' | 'newest' | 'rating' | 'servers') ?? 'trending',
    verified: sp.get('verified') === '1',
    featured: sp.get('featured') === '1',
    page: Number(sp.get('page') ?? 1),
    pageSize: Number(sp.get('pageSize') ?? 12),
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`submit-bot:${user.id}:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Rate limit reached. Please retry in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = botSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.', issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Duplicate protection by discord_bot_id
  const { data: dup } = await supabase
    .from('bots')
    .select('id')
    .eq('discord_bot_id', data.discord_bot_id)
    .maybeSingle();
  if (dup) {
    return NextResponse.json(
      { error: 'A bot with this Discord Bot ID is already registered.' },
      { status: 409 }
    );
  }

  const baseSlug = slugify(data.name) || 'discord-bot';
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

  const { data: created, error } = await supabase
    .from('bots')
    .insert({
      slug,
      discord_bot_id: data.discord_bot_id,
      name: sanitizeText(data.name),
      short_description: sanitizeText(data.short_description),
      description: sanitizeText(data.description),
      invite_url: data.invite_url,
      avatar_url: data.avatar_url,
      banner_url: data.banner_url,
      website_url: data.website_url,
      support_server_url: data.support_server_url,
      github_url: data.github_url,
      prefix: data.prefix ? sanitizeText(data.prefix) : null,
      category_id: data.category_id,
      tags: data.tags.map((t) => sanitizeText(t).toLowerCase()).filter(Boolean),
      features: data.features.map((f) => sanitizeText(f)).filter(Boolean),
      commands: data.commands.map((c) => sanitizeText(c)).filter(Boolean),
      server_count: data.server_count,
      owner_id: user.id,
      status: 'pending',
    })
    .select('id, slug, name, status')
    .single();

  if (error || !created) {
    return NextResponse.json({ error: 'Failed to submit bot listing.' }, { status: 500 });
  }

  return NextResponse.json({ bot: created }, { status: 201 });
}
