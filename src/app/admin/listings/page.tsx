import React from 'react';
import { getAdminSupabase } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/Badge';
import { AdminModerationActions } from '@/components/admin/AdminModerationActions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Manage Listings' };

export default async function AdminListingsPage() {
  const supabase = getAdminSupabase();
  const [serversRes, botsRes] = supabase
    ? await Promise.all([
        supabase
          .from('servers')
          .select('id, name, status, is_verified, upvote_count')
          .order('created_at', { ascending: false })
          .limit(50),
        supabase
          .from('bots')
          .select('id, name, status, is_verified, upvote_count')
          .order('created_at', { ascending: false })
          .limit(50),
      ])
    : [{ data: [] }, { data: [] }];

  const all = [
    ...(serversRes.data ?? []).map((s) => ({ ...s, kind: 'server' as const })),
    ...(botsRes.data ?? []).map((b) => ({ ...b, kind: 'bot' as const })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Manage Listings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Review, verify, or suspend servers and bots across NOVA NETWORK.
        </p>
      </div>

      <div className="nova-panel overflow-x-auto">
        {all.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">No listings recorded yet.</p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="border-b border-surface-border text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Listing</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border/60">
              {all.map((item) => (
                <tr key={`${item.kind}-${item.id}`}>
                  <td className="px-5 py-3.5 font-medium text-white">{item.name}</td>
                  <td className="px-5 py-3.5 uppercase text-slate-400">{item.kind}</td>
                  <td className="px-5 py-3.5">
                    <Badge
                      variant={
                        item.status === 'approved'
                          ? 'success'
                          : item.status === 'pending'
                            ? 'warning'
                            : 'danger'
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <AdminModerationActions
                      listingType={item.kind}
                      listingId={item.id}
                      status={item.status}
                      isVerified={item.is_verified}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
