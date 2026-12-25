import React from 'react';
import { Badge } from '@/components/ui/Badge';
import {
  getAppUrl,
  getDiscordRedirectUri,
  isDiscordOAuthConfigured,
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from '@/lib/env';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'System Settings' };

export default function AdminSettingsPage() {
  const checks = [
    { label: 'Supabase Public Client', ok: isSupabaseConfigured() },
    { label: 'Supabase Admin Service Role', ok: isSupabaseAdminConfigured() },
    { label: 'Discord OAuth2 Credentials', ok: isDiscordOAuthConfigured() },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">System Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Read-only runtime diagnostics. Secrets remain server-side only and are never displayed.
        </p>
      </div>

      <div className="nova-panel divide-y divide-surface-border/70">
        {checks.map((c) => (
          <div key={c.label} className="flex items-center justify-between gap-4 px-5 py-4">
            <span className="text-sm font-medium text-white">{c.label}</span>
            <Badge variant={c.ok ? 'success' : 'warning'}>
              {c.ok ? 'Configured' : 'Missing'}
            </Badge>
          </div>
        ))}
        <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-medium text-white">Canonical App URL</span>
          <code className="font-mono text-xs text-nova-violet">{getAppUrl()}</code>
        </div>
        <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-medium text-white">Active Discord Callback URI</span>
          <code className="font-mono text-xs text-nova-cyan">{getDiscordRedirectUri()}</code>
        </div>
      </div>
    </div>
  );
}
