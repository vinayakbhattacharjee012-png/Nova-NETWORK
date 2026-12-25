import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime, getInitials, safeExternalUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Profile' };

export default async function DashboardProfilePage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const safeWebsite = safeExternalUrl(user.website);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Profile</h1>
          <p className="mt-1 text-sm text-slate-400">Your synced Discord identity and public bio.</p>
        </div>
        <Link
          href="/dashboard/settings"
          className="inline-flex h-9 items-center rounded-xl border border-surface-border px-4 text-xs font-medium text-slate-200 hover:bg-navy-850"
        >
          Edit Settings
        </Link>
      </div>

      <div className="nova-panel p-6 sm:p-8 flex flex-col gap-6 sm:flex-row sm:items-start">
        {user.avatar_url ? (
          <img
            src={user.avatar_url}
            alt={user.username}
            className="h-20 w-20 rounded-2xl border border-surface-border object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-nova-purple to-nova-blue font-display text-2xl font-bold text-white">
            {getInitials(user.global_name || user.username)}
          </div>
        )}

        <div className="space-y-3 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold text-white">
              {user.global_name || user.username}
            </h2>
            <Badge variant="purple" className="capitalize">
              {user.role}
            </Badge>
          </div>
          <p className="font-mono text-xs text-slate-400">Discord ID: {user.discord_id}</p>
          <p className="text-sm text-slate-300">
            {user.bio || 'No bio set yet. Add one in Profile Settings.'}
          </p>
          {safeWebsite && (
            <a
              href={safeWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-nova-cyan hover:underline"
            >
              {safeWebsite}
            </a>
          )}
          <p className="text-[11px] text-slate-500">
            Joined {formatRelativeTime(user.created_at)} · Last sign-in{' '}
            {formatRelativeTime(user.last_login_at)}
          </p>
        </div>
      </div>
    </div>
  );
}
