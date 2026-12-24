import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Users' };

export default async function AdminUsersPage() {
  const supabase = getAdminSupabase();
  const { data } = supabase
    ? await supabase
        .from('users')
        .select('id, discord_id, username, global_name, role, is_banned, last_login_at')
        .order('last_login_at', { ascending: false })
        .limit(50)
    : { data: [] };

  const users = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Manage Users</h1>
        <p className="mt-1 text-sm text-slate-400">
          Review registered Discord accounts and assigned platform roles.
        </p>
      </div>
      <div className="nova-panel overflow-x-auto">
        {users.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">No users registered yet.</p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-surface-border text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Discord ID</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Last Login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border/60">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3.5 font-medium text-white">{u.global_name || u.username}</td>
                  <td className="px-5 py-3.5 font-mono text-slate-400">{u.discord_id}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={u.role === 'admin' ? 'warning' : u.role === 'moderator' ? 'blue' : 'default'}>
                      {u.is_banned ? 'banned' : u.role}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{formatRelativeTime(u.last_login_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
