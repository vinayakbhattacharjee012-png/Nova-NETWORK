import React from 'react';
import { Search } from 'lucide-react';
import { getBots, getServers } from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { BotCard } from '@/components/listings/BotCard';
import { EmptyState } from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Search Results' };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const q = (sp.q ?? '').trim();

  const [servers, bots] = await Promise.all([
    getServers({ q: q || undefined, pageSize: 12 }),
    getBots({ q: q || undefined, pageSize: 12 }),
  ]);

  const totalMatches = servers.total + bots.total;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">
          Unified Discovery
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white">
          {q ? `Search results for “${q}”` : 'Search Directory'}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {totalMatches} {totalMatches === 1 ? 'listing' : 'listings'} matched across servers and bots.
        </p>
      </div>

      <form action="/search" method="GET" className="nova-panel flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search servers, bots, tags, or features..."
            className="nova-input pl-10"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-6 text-sm font-semibold text-white hover:brightness-110"
        >
          Search
        </button>
      </form>

      {totalMatches === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="No results found"
          description="Try a different keyword or browse our full servers and bots directories."
          actionLabel="Explore Servers"
          actionHref="/servers"
        />
      ) : (
        <div className="space-y-12">
          {servers.items.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Servers ({servers.total})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {servers.items.map((server) => (
                  <ServerCard key={server.id} server={server} />
                ))}
              </div>
            </section>
          )}
          {bots.items.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Bots ({bots.total})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bots.items.map((bot) => (
                  <BotCard key={bot.id} bot={bot} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
