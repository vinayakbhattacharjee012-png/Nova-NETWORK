import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Account Security' };

export default async function DashboardSecurityPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Account Security</h1>
        <p className="mt-1 text-sm text-slate-400">
          Review your authentication method, session protection, and role permissions.
        </p>
      </div>

      <div className="nova-panel divide-y divide-surface-border/70">
        <div className="flex items-start gap-3 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-400" />
          <div>
            <p className="text-sm font-semibold text-white">Discord OAuth2 Linked</p>
            <p className="mt-1 text-xs text-slate-400">
              Discord ID: <code className="font-mono text-slate-200">{user.discord_id}</code> · Last
              sign-in {formatRelativeTime(user.last_login_at)}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-5">
          <Lock className="mt-0.5 h-5 w-5 text-nova-violet" />
          <div>
            <p className="text-sm font-semibold text-white">Signed HTTP-Only Session</p>
            <p className="mt-1 text-xs text-slate-400">
              Your session token is cryptographically signed using HMAC-SHA256 and inaccessible to
              client-side JavaScript. Role claims ({user.role}) are re-verified on the server on
              every request.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
