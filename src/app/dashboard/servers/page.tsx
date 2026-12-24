import React from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';
import { OwnedListingsTable } from '@/components/dashboard/OwnedListingsTable';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'My Servers' };

export default async function DashboardServersPage() {
  const user = await getCurrentUser();
  const supabase = getAdminSupabase();
  const { data } = supabase && user
    ? await supabase
        .from('servers')
        .select('id, name, slug, status, upvote_count, review_count, is_verified')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">My Servers</h1>
          <p className="mt-1 text-sm text-slate-400">View, preview, or remove your server listings.</p>
        </div>
        <Link
          href="/submit/server"
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          Submit Server
        </Link>
      </div>
      <OwnedListingsTable kind="server" items={data ?? []} />
    </div>
  );
}
