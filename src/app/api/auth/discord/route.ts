import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { buildDiscordAuthorizeUrl, getAppUrl, getDiscordOAuthConfig } from '@/lib/env';
import { OAUTH_STATE_COOKIE_NAME } from '@/lib/auth';

export async function GET() {
  const config = getDiscordOAuthConfig();
  if (!config) {
    return NextResponse.redirect(`${getAppUrl()}/login?error=discord_not_configured`);
  }

  const state = crypto.randomBytes(24).toString('hex');
  const authorizeUrl = buildDiscordAuthorizeUrl(config, state);

  const res = NextResponse.redirect(authorizeUrl);
  res.cookies.set(OAUTH_STATE_COOKIE_NAME, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 10,
    path: '/',
  });
  return res;
}
