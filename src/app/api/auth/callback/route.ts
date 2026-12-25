import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  getAdminDiscordIds,
  getAppUrl,
  getDiscordOAuthConfig,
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

function redirectWithError(appUrl: string, code: string): NextResponse {
  const res = NextResponse.redirect(`${appUrl}/login?error=${encodeURIComponent(code)}`);
  res.cookies.delete(OAUTH_STATE_COOKIE_NAME);
  return res;
}

function statesMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET(req: NextRequest) {
  const config = getDiscordOAuthConfig();
  const appUrl = config?.appUrl ?? getAppUrl();

  if (!config || !isSupabaseAdminConfigured()) {
    return redirectWithError(appUrl, 'missing_config');
  }

  const oauthError = req.nextUrl.searchParams.get('error');
  if (oauthError) {
    return redirectWithError(appUrl, oauthError === 'access_denied' ? 'access_denied' : 'oauth_failed');
  }

  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const storedState = req.cookies.get(OAUTH_STATE_COOKIE_NAME)?.value;

  if (!code || !state || !storedState || !statesMatch(state, storedState)) {
    return redirectWithError(appUrl, 'invalid_state');
  }

  try {
    // Exchange authorization code for access token (server-side only)
    const tokenRes = await fetch(config.tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        grant_type: 'authorization_code',
        code,
        redirect_uri: config.redirectUri,
      }),
    });

    if (!tokenRes.ok) {
      return redirectWithError(appUrl, 'token_exchange_failed');
    }

    const tokenData = (await tokenRes.json()) as DiscordTokenResponse;
    const userRes = await fetch(config.userEndpoint, {
      headers: { Authorization: `${tokenData.token_type} ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return redirectWithError(appUrl, 'profile_fetch_failed');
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

    const { data: existing, error: lookupError } = await supabase
      .from('users')
      .select('id, role, is_banned')
      .eq('discord_id', discordUser.id)
      .maybeSingle();

    if (lookupError) {
      console.error('[auth/callback] users lookup failed:', lookupError.code, lookupError.message);
      return redirectWithError(appUrl, 'database_error');
    }

    if (existing?.is_banned) {
      return redirectWithError(appUrl, 'account_banned');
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
      const { error: updateError } = await supabase
        .from('users')
        .update(updates)
        .eq('id', existing.id);
      if (updateError) {
        console.error('[auth/callback] users update failed:', updateError.code, updateError.message);
        return redirectWithError(appUrl, 'database_error');
      }
      userId = existing.id;
    } else {
      const { data: created, error: insertError } = await supabase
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

      if (insertError) {
        // Recover gracefully from concurrent sign-in duplicate key (23505)
        if (insertError.code === '23505') {
          const { data: refetched } = await supabase
            .from('users')
            .select('id, is_banned')
            .eq('discord_id', discordUser.id)
            .maybeSingle();
          if (refetched && !refetched.is_banned) {
            userId = refetched.id;
          } else {
            console.error('[auth/callback] users insert duplicate recovery failed:', insertError.code, insertError.message);
            return redirectWithError(appUrl, 'database_error');
          }
        } else {
          console.error('[auth/callback] users insert failed:', insertError.code, insertError.message);
          return redirectWithError(appUrl, 'database_error');
        }
      } else if (!created) {
        return redirectWithError(appUrl, 'database_error');
      } else {
        userId = created.id;
      }
    }

    // Cache only servers where this user is the owner or has Manage Server/Admin.
    // The short-lived Discord access token is never sent to the browser or stored.
    if (guildsRes.ok) {
      try {
        const manageableGuilds = discordGuilds.filter((guild) => {
          try {
            const permissions = BigInt(guild.permissions || '0');
            return Boolean(guild.owner) || (permissions & 0x8n) === 0x8n || (permissions & 0x20n) === 0x20n;
          } catch {
            return Boolean(guild.owner);
          }
        });
        const { error: deleteGuildsError } = await supabase
          .from('user_discord_guilds')
          .delete()
          .eq('user_id', userId);
        if (deleteGuildsError) {
          console.warn('[auth/callback] user_discord_guilds delete skipped:', deleteGuildsError.code, deleteGuildsError.message);
        } else if (manageableGuilds.length) {
          const { error: upsertGuildsError } = await supabase.from('user_discord_guilds').upsert(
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
          if (upsertGuildsError) {
            console.warn('[auth/callback] user_discord_guilds upsert skipped:', upsertGuildsError.code, upsertGuildsError.message);
          }
        }
      } catch (guildCacheError) {
        console.warn('[auth/callback] guild cache sync error:', guildCacheError);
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
