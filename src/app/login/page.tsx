import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { isDiscordOAuthConfigured } from '@/lib/env';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sign in with Discord' };

const ERROR_MESSAGES: Record<string, string> = {
  discord_not_configured:
    'Discord OAuth2 is not configured yet. Add DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET to .env.local.',
  missing_config:
    'Missing required Supabase or Discord OAuth2 environment variables.',
  invalid_state: 'Security state mismatch during OAuth2 sign-in. Please try again.',
  token_exchange_failed: 'Could not verify authorization code with Discord.',
  profile_fetch_failed: 'Failed to load your Discord profile.',
  account_banned: 'This account has been suspended from NOVA NETWORK.',
  database_error: 'Could not persist your account. Verify Supabase schema is applied.',
  access_denied: 'Discord sign-in was cancelled.',
  oauth_failed: 'Unexpected error during Discord authentication.',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) redirect('/dashboard');

  const sp = await searchParams;
  const errorMsg = sp.error ? ERROR_MESSAGES[sp.error] ?? 'Authentication failed.' : null;
  const configured = isDiscordOAuthConfigured();

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <div className="nova-panel space-y-6 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-nova-purple to-nova-blue shadow-nova-glow">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>

        <div>
          <h1 className="font-display text-2xl font-bold text-white">Sign in to NOVA NETWORK</h1>
          <p className="mt-2 text-sm text-slate-400">
            Authenticate securely with Discord OAuth2 to submit listings, vote, leave reviews, and
            access your dashboard.
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-left text-xs text-rose-200">
            {errorMsg}
          </div>
        )}

        <a
          href="/api/auth/discord"
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#5865F2] px-5 text-sm font-semibold text-white transition hover:bg-[#4752C4]"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
          </svg>
          Continue with Discord
        </a>

        {!configured && (
          <p className="text-[11px] text-amber-300/90">
            Heads up: Discord OAuth2 environment variables are not set in this preview environment.
          </p>
        )}

        <p className="text-[11px] text-slate-500">
          By signing in, you agree to our{' '}
          <Link href="/terms" className="text-slate-300 underline underline-offset-2">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-slate-300 underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
