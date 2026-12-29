import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isAdmin, writeAdminLog } from '@/lib/auth';
import { isSafeOrigin } from '@/lib/security';
import {
  getAppUrl,
  getDiscordRedirectUri,
  isDiscordOAuthConfigured,
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from '@/lib/env';

const ALLOWED_KEYS = [
  'NEXT_PUBLIC_APP_URL',
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'DISCORD_CLIENT_ID',
  'DISCORD_CLIENT_SECRET',
  'DISCORD_REDIRECT_URI',
  'SESSION_SECRET',
  'ADMIN_DISCORD_IDS',
] as const;

type AllowedKey = (typeof ALLOWED_KEYS)[number];

export async function GET() {
  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Owner/Admin access required.' }, { status: 403 });
  }

  return NextResponse.json({
    status: {
      NEXT_PUBLIC_APP_URL: Boolean(process.env.NEXT_PUBLIC_APP_URL?.trim()),
      NEXT_PUBLIC_SUPABASE_URL: isSupabaseConfigured(),
      NEXT_PUBLIC_SUPABASE_ANON_KEY: isSupabaseConfigured(),
      SUPABASE_SERVICE_ROLE_KEY: isSupabaseAdminConfigured(),
      DISCORD_CLIENT_ID: isDiscordOAuthConfigured(),
      DISCORD_CLIENT_SECRET: isDiscordOAuthConfigured(),
      DISCORD_REDIRECT_URI: Boolean(process.env.DISCORD_REDIRECT_URI?.trim()),
      SESSION_SECRET: Boolean(process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16),
      ADMIN_DISCORD_IDS: Boolean(process.env.ADMIN_DISCORD_IDS?.trim()),
    },
    resolved: {
      appUrl: getAppUrl(),
      redirectUri: getDiscordRedirectUri(),
      vercelApiConfigured: Boolean(process.env.VERCEL_API_TOKEN && process.env.VERCEL_PROJECT_ID),
    },
  });
}

export async function POST(req: NextRequest) {
  if (!isSafeOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!isAdmin(user) || !user) {
    return NextResponse.json({ error: 'Owner/Admin access required.' }, { status: 403 });
  }

  const body = (await req.json().catch(() => null)) as {
    updates?: Partial<Record<AllowedKey, string>>;
  } | null;

  if (!body?.updates || typeof body.updates !== 'object') {
    return NextResponse.json({ error: 'No configuration updates provided.' }, { status: 400 });
  }

  const cleanEntries = Object.entries(body.updates).filter(
    ([key, val]) =>
      (ALLOWED_KEYS as readonly string[]).includes(key) &&
      typeof val === 'string' &&
      val.trim().length > 0
  ) as [AllowedKey, string][];

  if (cleanEntries.length === 0) {
    return NextResponse.json({ error: 'Enter at least one key value to update.' }, { status: 400 });
  }

  const vercelToken = process.env.VERCEL_API_TOKEN?.trim();
  const vercelProjectId = process.env.VERCEL_PROJECT_ID?.trim();

  // Never log raw secret values — only key names
  await writeAdminLog({
    adminId: user.id,
    action: 'system.keys_updated',
    targetType: 'settings',
    targetId: 'vercel_env',
    metadata: { keys: cleanEntries.map(([k]) => k) },
  });

  if (vercelToken && vercelProjectId) {
    const failed: string[] = [];
    for (const [key, rawValue] of cleanEntries) {
      const value = rawValue.trim();
      const res = await fetch(
        `https://api.vercel.com/v10/projects/${encodeURIComponent(vercelProjectId)}/env?upsert=true`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${vercelToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            key,
            value,
            type: key.startsWith('NEXT_PUBLIC_') ? 'plain' : 'encrypted',
            target: ['production', 'preview'],
          }),
        }
      );
      if (!res.ok) failed.push(key);
    }

    if (failed.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          mode: 'vercel_api',
          error: `Vercel API rejected updates for: ${failed.join(', ')}`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: 'vercel_api',
      message: 'Keys saved to Vercel Production & Preview. Trigger a redeploy in Vercel to apply.',
      updatedKeys: cleanEntries.map(([k]) => k),
    });
  }

  // Honest fallback when Vercel API credentials are not set on the server
  return NextResponse.json({
    ok: true,
    mode: 'manual_export',
    message:
      'VERCEL_API_TOKEN / VERCEL_PROJECT_ID are not set on the server, so keys cannot be pushed to Vercel automatically. Copy the generated snippet below into Vercel → Settings → Environment Variables.',
    updatedKeys: cleanEntries.map(([k]) => k),
  });
}
