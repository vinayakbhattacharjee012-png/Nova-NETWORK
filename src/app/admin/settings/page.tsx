import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { getCurrentUser, isAdmin } from '@/lib/auth';
import {
  getAppUrl,
  getDiscordRedirectUri,
  isDiscordOAuthConfigured,
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from '@/lib/env';
import { AdminKeyManager } from '@/components/admin/AdminKeyManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'System Settings & Keys' };

export default async function AdminSettingsPage() {
  const user = await getCurrentUser();

  // Strictly Owner/Admin ONLY (moderators cannot access or edit keys)
  if (!isAdmin(user)) {
    return (
      <div className="nova-panel flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-300">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="font-display text-xl font-bold text-white">Owner Access Only</h1>
        <p className="mt-2 max-w-md text-xs text-slate-400">
          API keys and integration settings are restricted exclusively to administrators listed in{' '}
          <code className="font-mono text-amber-300">ADMIN_DISCORD_IDS</code>.
        </p>
      </div>
    );
  }

  const fields = [
    {
      key: 'DISCORD_CLIENT_ID',
      label: 'Discord application Client ID from Discord Developer Portal.',
      group: 'Discord OAuth2' as const,
      scope: 'Server-only' as const,
      placeholder: '1563852070090702940',
      configured: isDiscordOAuthConfigured(),
    },
    {
      key: 'DISCORD_CLIENT_SECRET',
      label: 'Discord application Client Secret (never exposed to browser).',
      group: 'Discord OAuth2' as const,
      scope: 'Server-only' as const,
      placeholder: 'Enter Discord Client Secret',
      configured: isDiscordOAuthConfigured(),
    },
    {
      key: 'DISCORD_REDIRECT_URI',
      label: 'Exact registered OAuth2 callback URL (no trailing slash).',
      group: 'Discord OAuth2' as const,
      scope: 'Server-only' as const,
      placeholder: 'https://nova-network-eb5c.vercel.app/api/auth/callback',
      configured: Boolean(process.env.DISCORD_REDIRECT_URI?.trim()),
    },
    {
      key: 'NEXT_PUBLIC_SUPABASE_URL',
      label: 'Dedicated NOVA NETWORK Supabase project URL.',
      group: 'Supabase' as const,
      scope: 'Public' as const,
      placeholder: 'https://your-nova-project.supabase.co',
      configured: isSupabaseConfigured(),
    },
    {
      key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',
      label: 'Dedicated NOVA NETWORK Supabase anon/public key.',
      group: 'Supabase' as const,
      scope: 'Public' as const,
      placeholder: 'eyJhbGciOi...',
      configured: isSupabaseConfigured(),
    },
    {
      key: 'SUPABASE_SERVICE_ROLE_KEY',
      label: 'Server-only service role key for NOVA NETWORK Supabase project.',
      group: 'Supabase' as const,
      scope: 'Server-only' as const,
      placeholder: 'eyJhbGciOi...',
      configured: isSupabaseAdminConfigured(),
    },
    {
      key: 'NEXT_PUBLIC_APP_URL',
      label: 'Canonical production URL of NOVA NETWORK.',
      group: 'Security & Access' as const,
      scope: 'Public' as const,
      placeholder: 'https://nova-network-eb5c.vercel.app',
      configured: Boolean(process.env.NEXT_PUBLIC_APP_URL?.trim()),
    },
    {
      key: 'SESSION_SECRET',
      label: 'HMAC-SHA256 signing key (at least 32 random hex characters).',
      group: 'Security & Access' as const,
      scope: 'Server-only' as const,
      placeholder: 'openssl rand -hex 32',
      configured: Boolean(process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16),
    },
    {
      key: 'ADMIN_DISCORD_IDS',
      label: 'Comma-separated Discord user IDs granted Owner/Admin access.',
      group: 'Security & Access' as const,
      scope: 'Server-only' as const,
      placeholder: '123456789012345678',
      configured: Boolean(process.env.ADMIN_DISCORD_IDS?.trim()),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Keys &amp; Configuration</h1>
        <p className="mt-1 text-sm text-slate-400">
          Private owner-only menu to inspect status and configure Discord, Supabase, and security
          keys.
        </p>
      </div>

      <AdminKeyManager
        fields={fields}
        resolvedAppUrl={getAppUrl()}
        resolvedRedirectUri={getDiscordRedirectUri()}
        vercelApiConfigured={Boolean(process.env.VERCEL_API_TOKEN && process.env.VERCEL_PROJECT_ID)}
      />
    </div>
  );
}
