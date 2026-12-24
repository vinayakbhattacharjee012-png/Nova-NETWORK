export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anon &&
      !url.includes('YOUR_PROJECT_ID') &&
      !anon.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

export function isSupabaseAdminConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(
    url &&
      serviceKey &&
      !url.includes('YOUR_PROJECT_ID') &&
      !serviceKey.includes('YOUR_SUPABASE_SERVICE_ROLE_KEY')
  );
}

export function isDiscordOAuthConfigured(): boolean {
  const id = process.env.DISCORD_CLIENT_ID;
  const secret = process.env.DISCORD_CLIENT_SECRET;
  return Boolean(
    id &&
      secret &&
      !id.includes('YOUR_DISCORD_CLIENT_ID') &&
      !secret.includes('YOUR_DISCORD_CLIENT_SECRET')
  );
}

export function getAppUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured) return configured.replace(/\/$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

export function getDiscordRedirectUri(): string {
  return process.env.DISCORD_REDIRECT_URI || `${getAppUrl()}/api/auth/callback`;
}

export function getAdminDiscordIds(): Set<string> {
  const raw = process.env.ADMIN_DISCORD_IDS || '';
  return new Set(
    raw
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
  );
}
