export const PRODUCTION_APP_URL = 'https://nova-network-eb5c.vercel.app';
export const DISCORD_OAUTH_CALLBACK_PATH = '/api/auth/callback';

function cleanEnvValue(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^["']|["']$/g, '').trim();
}

function normalizeHttpUrl(raw: string | undefined): string | null {
  const cleaned = cleanEnvValue(raw);
  if (!cleaned) return null;
  if (/your[-_]|example\.com|placeholder|[<>]/i.test(cleaned)) return null;
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    if (!isLocal && !host.includes('.')) return null;
    parsed.hash = '';
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export function isSupabaseConfigured(): boolean {
  const url = cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anon = cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  return Boolean(
    url &&
      anon &&
      !url.includes('YOUR_PROJECT_ID') &&
      !anon.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

export function isSupabaseAdminConfigured(): boolean {
  const url = cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const serviceKey = cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY);
  return Boolean(
    url &&
      serviceKey &&
      !url.includes('YOUR_PROJECT_ID') &&
      !serviceKey.includes('YOUR_SUPABASE_SERVICE_ROLE_KEY')
  );
}

export function isDiscordOAuthConfigured(): boolean {
  const id = cleanEnvValue(process.env.DISCORD_CLIENT_ID);
  const secret = cleanEnvValue(process.env.DISCORD_CLIENT_SECRET);
  return Boolean(
    id &&
      secret &&
      /^[0-9]{17,20}$/.test(id) &&
      !id.includes('YOUR_DISCORD_CLIENT_ID') &&
      !secret.includes('YOUR_DISCORD_CLIENT_SECRET')
  );
}

export function getAppUrl(): string {
  const configured = normalizeHttpUrl(process.env.NEXT_PUBLIC_APP_URL);
  if (configured) return configured;

  if (process.env.VERCEL_ENV === 'production') {
    const prodHost = normalizeHttpUrl(
      process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : undefined
    );
    return prodHost || PRODUCTION_APP_URL;
  }

  if (process.env.VERCEL_URL) {
    const previewUrl = normalizeHttpUrl(`https://${process.env.VERCEL_URL}`);
    if (previewUrl) return previewUrl;
  }

  if (process.env.NODE_ENV === 'production') {
    return PRODUCTION_APP_URL;
  }

  return 'http://localhost:3000';
}

export function getDiscordRedirectUri(): string {
  const configured = normalizeHttpUrl(process.env.DISCORD_REDIRECT_URI);
  if (configured) {
    return configured;
  }
  return `${getAppUrl()}${DISCORD_OAUTH_CALLBACK_PATH}`;
}

export interface DiscordOAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  appUrl: string;
  authorizeEndpoint: string;
  tokenEndpoint: string;
  userEndpoint: string;
  scopes: string;
}

export function getDiscordOAuthConfig(): DiscordOAuthConfig | null {
  if (!isDiscordOAuthConfigured()) return null;

  const clientId = cleanEnvValue(process.env.DISCORD_CLIENT_ID);
  const clientSecret = cleanEnvValue(process.env.DISCORD_CLIENT_SECRET);
  const redirectUri = getDiscordRedirectUri();
  const appUrl = getAppUrl();

  // Guarantee redirectUri is a well-formed absolute http(s) URL
  try {
    const parsed = new URL(redirectUri);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  } catch {
    return null;
  }

  return {
    clientId,
    clientSecret,
    redirectUri,
    appUrl,
    authorizeEndpoint: 'https://discord.com/oauth2/authorize',
    tokenEndpoint: 'https://discord.com/api/oauth2/token',
    userEndpoint: 'https://discord.com/api/users/@me',
    scopes: 'identify email guilds',
  };
}

export function buildDiscordAuthorizeUrl(config: DiscordOAuthConfig, state: string): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    scope: config.scopes,
    state,
    prompt: 'consent',
  });
  return `${config.authorizeEndpoint}?${params.toString()}`;
}

export function getAdminDiscordIds(): Set<string> {
  const raw = cleanEnvValue(process.env.ADMIN_DISCORD_IDS);
  return new Set(
    raw
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
  );
}
