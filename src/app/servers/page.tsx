import React from 'react';
import Link from 'next/link';
import { Plus, Server } from 'lucide-react';
import { getCategories, getServers } from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { SearchFilters } from '@/components/listings/SearchFilters';
import { Pagination } from '@/components/listings/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Explore Servers' };

export default async function ExploreServersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const [categories, result] = await Promise.all([
    getCategories(),
    getServers({
      q: sp.q,
      category: sp.category,
      tag: sp.tag,
      sort: (sp.sort as 'trending' | 'newest' | 'rating' | 'members') ?? 'trending',
      verified: sp.verified === '1',
      page,
      pageSize: 12,
    }),
  ]);

  const serverCategories = categories.filter((c) => c.kind === 'server' || c.kind === 'both');

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">
            Server Directory
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Explore Discord Servers
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Showing {result.total} approved {result.total === 1 ? 'community' : 'communities'}.
          </p>
        </div>
        <Link
          href="/submit/server"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Submit Server
        </Link>
      </div>

      <SearchFilters
        basePath="/servers"
        categories={serverCategories}
        initialQuery={sp.q}
        initialCategory={sp.category}
        initialSort={sp.sort}
        initialVerified={sp.verified === '1'}
        kind="server"
      />

      {result.items.length === 0 ? (
        <EmptyState
          icon={<Server className="h-6 w-6" />}
          title="No matching servers found"
          description={
            sp.q || sp.category || sp.verified
              ? 'Try adjusting or resetting your search filters to see more communities.'
              : 'No Discord servers have been approved yet. Submit yours to be listed first.'
          }
          actionLabel="Submit a Server"
          actionHref="/submit/server"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.items.map((server) => (
              <ServerCard key={server.id} server={server} />
            ))}
          </div>
          <Pagination
            basePath="/servers"
            page={result.page}
            totalPages={result.totalPages}
            searchParams={sp}
          />
        </>
      )}
    </div>
  );
}
