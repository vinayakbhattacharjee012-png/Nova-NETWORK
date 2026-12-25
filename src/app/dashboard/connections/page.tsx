import React from 'react';
import { Link2, ShieldCheck } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { Badge } from '@/components/ui/Badge';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Connected Accounts' };

export default async function DashboardConnectionsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Connected Accounts</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage external identity providers linked to your NOVA NETWORK account.
        </p>
      </div>

      <div className="nova-panel p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5865F2]/20 text-[#8B95FF]">
            <Link2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white">Discord OAuth2</p>
              <Badge variant="success">
                <ShieldCheck className="h-3 w-3" />
                Connected
              </Badge>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {user.global_name || user.username} · ID{' '}
              <code className="font-mono text-slate-200">{user.discord_id}</code>
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Scopes granted: <code className="font-mono">identify</code>,{' '}
              <code className="font-mono">email</code>, <code className="font-mono">guilds</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
