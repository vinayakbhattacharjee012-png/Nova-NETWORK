import React from 'react';
import Link from 'next/link';
import { Bot, Layers, Server } from 'lucide-react';
import { getBots, getServers } from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { BotCard } from '@/components/listings/BotCard';
import { EmptyState } from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const [servers, bots] = await Promise.all([
    getServers({ featured: true, pageSize: 6 }),
    getBots({ featured: true, pageSize: 6 }),
  ]);

  const total = servers.items.length + bots.items.length;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <Layers className="h-3.5 w-3.5" />
          Showcase
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Featured Projects
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Verified and featured Discord servers and bots highlighted by the NOVA NETWORK moderation
          team.
        </p>
      </div>

      {total === 0 ? (
        <EmptyState
          icon={<Layers className="h-6 w-6" />}
          title="No featured projects yet"
          description="Featured slots are assigned exclusively to approved, verified listings in Supabase. Submit your server or bot to be considered."
          actionLabel="Submit a Listing"
          actionHref="/dashboard/submit"
        />
      ) : (
        <div className="space-y-12">
          {servers.items.length > 0 && (
            <section className="space-y-4">
              <h2 className="inline-flex items-center gap-2 font-display text-xl font-semibold text-white">
                <Server className="h-4 w-4 text-nova-violet" />
                Featured Servers
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {servers.items.map((s) => (
                  <ServerCard key={s.id} server={s} />
                ))}
              </div>
            </section>
          )}
          {bots.items.length > 0 && (
            <section className="space-y-4">
              <h2 className="inline-flex items-center gap-2 font-display text-xl font-semibold text-white">
                <Bot className="h-4 w-4 text-nova-blue" />
                Featured Bots
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bots.items.map((b) => (
                  <BotCard key={b.id} bot={b} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/servers"
          className="inline-flex h-10 items-center rounded-xl border border-surface-border px-4 text-xs font-medium text-slate-200 hover:bg-navy-850"
        >
          All Servers
        </Link>
        <Link
          href="/bots"
          className="inline-flex h-10 items-center rounded-xl border border-surface-border px-4 text-xs font-medium text-slate-200 hover:bg-navy-850"
        >
          All Bots
        </Link>
      </div>
    </div>
  );
}
