import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAppUrl, getDiscordRedirectUri, isDiscordOAuthConfigured } from '@/lib/env';
import { OAUTH_STATE_COOKIE_NAME } from '@/lib/auth';

export async function GET() {
  if (!isDiscordOAuthConfigured()) {
    return NextResponse.redirect(
      `${getAppUrl()}/login?error=discord_not_configured`
    );
  }

  const state = crypto.randomBytes(24).toString('hex');
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID!,
    redirect_uri: getDiscordRedirectUri(),
    response_type: 'code',
    scope: 'identify email guilds',
    state,
    prompt: 'consent',
  });

  const res = NextResponse.redirect(`https://discord.com/oauth2/authorize?${params.toString()}`);
  res.cookies.set(OAUTH_STATE_COOKIE_NAME, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 10,
    path: '/',
  });
  return res;
}
