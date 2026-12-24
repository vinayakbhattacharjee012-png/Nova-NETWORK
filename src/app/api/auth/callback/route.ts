import { NextRequest, NextResponse } from 'next/server';
import {
  getAdminDiscordIds,
  getAppUrl,
  getDiscordRedirectUri,
  isDiscordOAuthConfigured,
  isSupabaseAdminConfigured,
} from '@/lib/env';
import {
  OAUTH_STATE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
} from '@/lib/auth';
import { signToken } from '@/lib/security';
import { getAdminSupabase } from '@/lib/supabase/server';

interface DiscordTokenResponse {
  access_token: string;
  token_type: string;
}

interface DiscordGuildResponse {
  id: string;
  name: string;
  icon?: string | null;
  owner?: boolean;
  permissions?: string;
}

interface DiscordUserResponse {
  id: string;
  username: string;
  global_name?: string | null;
  avatar?: string | null;
  email?: string | null;
}

export async function GET(req: NextRequest) {
  const appUrl = getAppUrl();

  if (!isDiscordOAuthConfigured() || !isSupabaseAdminConfigured()) {
    return NextResponse.redirect(`${appUrl}/login?error=missing_config`);
  }

  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const storedState = req.cookies.get(OAUTH_STATE_COOKIE_NAME)?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return NextResponse.redirect(`${appUrl}/login?error=invalid_state`);
  }

  try {
    // Exchange authorization code for access token (server-side only)
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID!,
        client_secret: process.env.DISCORD_CLIENT_SECRET!,
        grant_type: 'authorization_code',
        code,
        redirect_uri: getDiscordRedirectUri(),
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${appUrl}/login?error=token_exchange_failed`);
    }

    const tokenData = (await tokenRes.json()) as DiscordTokenResponse;
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `${tokenData.token_type} ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(`${appUrl}/login?error=profile_fetch_failed`);
    }

    const discordUser = (await userRes.json()) as DiscordUserResponse;
    const avatarUrl = discordUser.avatar
      ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png?size=256`
      : null;

    const guildsRes = await fetch('https://discord.com/api/users/@me/guilds', {
      headers: { Authorization: `${tokenData.token_type} ${tokenData.access_token}` },
      cache: 'no-store',
    });
    const discordGuilds = guildsRes.ok
      ? ((await guildsRes.json()) as DiscordGuildResponse[])
      : [];

    const supabase = getAdminSupabase()!;
    const adminIds = getAdminDiscordIds();
    const shouldBeAdmin = adminIds.has(discordUser.id);

    const { data: existing } = await supabase
      .from('users')
      .select('id, role, is_banned')
      .eq('discord_id', discordUser.id)
      .maybeSingle();

    if (existing?.is_banned) {
      return NextResponse.redirect(`${appUrl}/login?error=account_banned`);
    }

    let userId: string;
    if (existing) {
      const updates: Record<string, unknown> = {
        username: discordUser.username,
        global_name: discordUser.global_name ?? null,
        avatar_url: avatarUrl,
        email: discordUser.email ?? null,
        last_login_at: new Date().toISOString(),
      };
      if (shouldBeAdmin && existing.role !== 'admin') {
        updates.role = 'admin';
      }
      await supabase.from('users').update(updates).eq('id', existing.id);
      userId = existing.id;
    } else {
      const { data: created, error } = await supabase
        .from('users')
        .insert({
          discord_id: discordUser.id,
          username: discordUser.username,
          global_name: discordUser.global_name ?? null,
          avatar_url: avatarUrl,
          email: discordUser.email ?? null,
          role: shouldBeAdmin ? 'admin' : 'user',
        })
        .select('id')
        .single();

      if (error || !created) {
        return NextResponse.redirect(`${appUrl}/login?error=database_error`);
      }
      userId = created.id;
    }

    // Cache only servers where this user is the owner or has Manage Server/Admin.
    // The short-lived Discord access token is never sent to the browser or stored.
    if (guildsRes.ok) {
      const manageableGuilds = discordGuilds.filter((guild) => {
        try {
          const permissions = BigInt(guild.permissions || '0');
          return Boolean(guild.owner) || (permissions & 0x8n) === 0x8n || (permissions & 0x20n) === 0x20n;
        } catch {
          return Boolean(guild.owner);
        }
      });
      await supabase.from('user_discord_guilds').delete().eq('user_id', userId);
      if (manageableGuilds.length) {
        await supabase.from('user_discord_guilds').upsert(
          manageableGuilds.map((guild) => ({
            user_id: userId,
            discord_guild_id: guild.id,
            name: guild.name,
            icon: guild.icon ?? null,
            can_manage: true,
            refreshed_at: new Date().toISOString(),
          })),
          { onConflict: 'user_id,discord_guild_id' }
        );
      }
    }

    const sessionToken = signToken(
      { userId, discordId: discordUser.id },
      SESSION_TTL_SECONDS
    );

    const res = NextResponse.redirect(`${appUrl}/dashboard`);
    res.cookies.delete(OAUTH_STATE_COOKIE_NAME);
    res.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: SESSION_TTL_SECONDS,
      path: '/',
    });
    return res;
  } catch {
    return NextResponse.redirect(`${appUrl}/login?error=oauth_failed`);
  }
}
