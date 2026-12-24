import React from 'react';
import Link from 'next/link';
import { Bot, Plus } from 'lucide-react';
import { getBots, getCategories } from '@/lib/supabase/queries';
import { BotCard } from '@/components/listings/BotCard';
import { SearchFilters } from '@/components/listings/SearchFilters';
import { Pagination } from '@/components/listings/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Explore Bots' };

export default async function ExploreBotsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const [categories, result] = await Promise.all([
    getCategories(),
    getBots({
      q: sp.q,
      category: sp.category,
      tag: sp.tag,
      sort: (sp.sort as 'trending' | 'newest' | 'rating' | 'servers') ?? 'trending',
      verified: sp.verified === '1',
      page,
      pageSize: 12,
    }),
  ]);

  const botCategories = categories.filter((c) => c.kind === 'bot' || c.kind === 'both');

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
            Bot Directory
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Explore Discord Bots
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Showing {result.total} approved {result.total === 1 ? 'bot' : 'bots'}.
          </p>
        </div>
        <Link
          href="/submit/bot"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Submit Bot
        </Link>
      </div>

      <SearchFilters
        basePath="/bots"
        categories={botCategories}
        initialQuery={sp.q}
        initialCategory={sp.category}
        initialSort={sp.sort}
        initialVerified={sp.verified === '1'}
        kind="bot"
      />

      {result.items.length === 0 ? (
        <EmptyState
          icon={<Bot className="h-6 w-6" />}
          title="No matching bots found"
          description={
            sp.q || sp.category || sp.verified
              ? 'Try adjusting or resetting your filters to discover more Discord bots.'
              : 'No Discord bots have been approved yet. Submit your bot project for moderation review.'
          }
          actionLabel="Submit a Bot"
          actionHref="/submit/bot"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.items.map((bot) => (
              <BotCard key={bot.id} bot={bot} />
            ))}
          </div>
          <Pagination
            basePath="/bots"
            page={result.page}
            totalPages={result.totalPages}
            searchParams={sp}
          />
        </>
      )}
    </div>
  );
}
