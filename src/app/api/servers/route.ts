import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { getServers } from '@/lib/supabase/queries';
import { serverSubmissionSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, isSafeOrigin, sanitizeText } from '@/lib/security';
import { slugify } from '@/lib/utils';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const result = await getServers({
    q: sp.get('q') ?? undefined,
    category: sp.get('category') ?? undefined,
    tag: sp.get('tag') ?? undefined,
    sort: (sp.get('sort') as 'trending' | 'newest' | 'rating' | 'members') ?? 'trending',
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
  const limit = checkRateLimit(`submit-server:${user.id}:${ip}`, 5, 60 * 60 * 1000);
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

  const parsed = serverSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.', issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (!data.guild_id) {
    return NextResponse.json({ error: 'Select a Discord server you own or manage before submitting.' }, { status: 400 });
  }

  const { data: verifiedGuild } = await supabase
    .from('user_discord_guilds')
    .select('discord_guild_id, name')
    .eq('user_id', user.id)
    .eq('discord_guild_id', data.guild_id)
    .eq('can_manage', true)
    .maybeSingle();

  if (!verifiedGuild) {
    return NextResponse.json({ error: 'You must be the server owner or have Manage Server permission to submit this server. Sign in again to refresh Discord permissions.' }, { status: 403 });
  }

  // Duplicate protection by guild_id or invite_url
  if (data.guild_id) {
    const { data: dupGuild } = await supabase
      .from('servers')
      .select('id')
      .eq('guild_id', data.guild_id)
      .maybeSingle();
    if (dupGuild) {
      return NextResponse.json(
        { error: 'A server with this Discord Server ID is already listed.' },
        { status: 409 }
      );
    }
  }

  const { data: dupInvite } = await supabase
    .from('servers')
    .select('id')
    .eq('invite_url', data.invite_url)
    .maybeSingle();
  if (dupInvite) {
    return NextResponse.json(
      { error: 'A server with this invite URL is already listed.' },
      { status: 409 }
    );
  }

  const baseSlug = slugify(data.name) || 'discord-server';
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

  const { data: created, error } = await supabase
    .from('servers')
    .insert({
      slug,
      guild_id: data.guild_id,
      name: sanitizeText(verifiedGuild.name),
      short_description: sanitizeText(data.short_description),
      description: sanitizeText(data.description),
      invite_url: data.invite_url,
      icon_url: data.icon_url,
      banner_url: data.banner_url,
      website_url: data.website_url,
      category_id: data.category_id,
      tags: data.tags.map((t) => sanitizeText(t).toLowerCase()).filter(Boolean),
      member_count: data.member_count,
      online_count: Math.min(data.online_count, data.member_count),
      owner_id: user.id,
      status: 'pending',
    })
    .select('id, slug, name, status')
    .single();

  if (error || !created) {
    return NextResponse.json({ error: 'Failed to submit server listing.' }, { status: 500 });
  }

  return NextResponse.json({ server: created }, { status: 201 });
}
