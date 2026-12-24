import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Compass,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { getBots, getCategories, getPlatformStats, getServers } from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { BotCard } from '@/components/listings/BotCard';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatNumber } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [stats, trendingServers, trendingBots, categories] = await Promise.all([
    getPlatformStats(),
    getServers({ sort: 'trending', pageSize: 6 }),
    getBots({ sort: 'trending', pageSize: 6 }),
    getCategories(),
  ]);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-surface-border/60">
        <div className="pointer-events-none absolute inset-0 nova-grid-bg opacity-45" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-nova-purple/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="purple" className="mb-5 px-3 py-1">
              <Sparkles className="h-3 w-3" />
              Curated Discord Discovery Ecosystem
            </Badge>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover the next generation of{' '}
              <span className="bg-gradient-to-r from-nova-violet via-nova-purple to-nova-cyan bg-clip-text text-transparent">
                Discord communities &amp; bots
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              NOVA NETWORK is a verified, high-trust directory where server owners, bot developers,
              and communities connect, grow, and measure real engagement.
            </p>

            {/* Hero Search */}
            <form
              action="/search"
              method="GET"
              className="mx-auto mt-9 flex max-w-xl flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="search"
                  name="q"
                  placeholder="Search servers, bots, tags, or features..."
                  className="nova-input h-12 pl-11 pr-4"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-6 text-sm font-semibold text-white shadow-nova-glow transition hover:brightness-110"
              >
                Explore
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick actions */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <Link href="/servers" className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Server className="h-3.5 w-3.5 text-nova-violet" />
                Browse Servers
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/bots" className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Bot className="h-3.5 w-3.5 text-nova-blue" />
                Browse Bots
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/dashboard/submit" className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Zap className="h-3.5 w-3.5 text-nova-cyan" />
                Submit Your Project
              </Link>
            </div>
          </div>

          {/* Live Database Stats — never fabricated */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Approved Servers', value: stats.serversCount },
              { label: 'Approved Bots', value: stats.botsCount },
              { label: 'Verified Upvotes', value: stats.totalVotes },
              { label: 'Community Reviews', value: stats.totalReviews },
            ].map((item) => (
              <div
                key={item.label}
                className="nova-panel px-5 py-4 text-center border-surface-border/80"
              >
                <p className="font-display text-2xl font-bold text-white">
                  {formatNumber(item.value)}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {/* Setup notice when Supabase is not yet connected */}
        {!stats.configured && (
          <div className="nova-panel flex flex-col items-start justify-between gap-4 border-nova-purple/30 bg-nova-purple/5 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-nova-violet" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Live database not connected yet
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  All counters reflect live Supabase data (0 while unconfigured). Add your Supabase
                  and Discord OAuth2 keys in <code className="font-mono text-nova-violet">.env.local</code>{' '}
                  and run <code className="font-mono text-nova-violet">supabase/schema.sql</code> to go live.
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="shrink-0 rounded-lg border border-nova-purple/40 px-3 py-1.5 text-xs font-medium text-nova-violet hover:bg-nova-purple/10"
            >
              Architecture
            </Link>
          </div>
        )}

        {/* Trending Servers */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nova-violet">
                <TrendingUp className="h-3.5 w-3.5" />
                Live Directory
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Trending Servers
              </h2>
            </div>
            <Link
              href="/servers"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
            >
              View all servers
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {trendingServers.items.length === 0 ? (
            <EmptyState
              icon={<Server className="h-6 w-6" />}
              title="No approved servers yet"
              description="NOVA NETWORK displays real submitted communities only. Be the first owner to submit your Discord server for review."
              actionLabel="Submit a Server"
              actionHref="/submit/server"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trendingServers.items.map((server) => (
                <ServerCard key={server.id} server={server} />
              ))}
            </div>
          )}
        </section>

        {/* Trending Bots */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <Bot className="h-3.5 w-3.5" />
                Developer Ecosystem
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Trending Bots
              </h2>
            </div>
            <Link
              href="/bots"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
            >
              View all bots
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {trendingBots.items.length === 0 ? (
            <EmptyState
              icon={<Bot className="h-6 w-6" />}
              title="No approved bots yet"
              description="Developer submissions appear here once reviewed by moderators. Share your Discord bot with the NOVA NETWORK."
              actionLabel="Submit a Bot"
              actionHref="/submit/bot"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trendingBots.items.map((bot) => (
                <BotCard key={bot.id} bot={bot} />
              ))}
            </div>
          )}
        </section>

        {/* Categories preview */}
        {categories.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
                  <Compass className="h-3.5 w-3.5" />
                  Taxonomy
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  Browse by Category
                </h2>
              </div>
              <Link
                href="/categories"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
              >
                All categories
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.kind === 'bot' ? `/bots?category=${cat.slug}` : `/servers?category=${cat.slug}`}
                  className="nova-card p-4"
                >
                  <p className="font-display text-sm font-semibold text-white">{cat.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{cat.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Value pillars / CTA */}
        <section className="nova-panel relative overflow-hidden p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-nova-blue/15 blur-[90px]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Built for serious communities and bot developers
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                Every listing is reviewed, protected by rate-limited voting and reporting pipelines,
                and backed by a dedicated analytics dashboard so you always see real engagement.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/submit/server"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-sm font-semibold text-white shadow-nova-glow hover:brightness-110"
                >
                  List Your Server
                </Link>
                <Link
                  href="/submit/bot"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-surface-border bg-navy-850/90 px-5 text-sm font-medium text-slate-100 hover:border-nova-purple/40"
                >
                  List Your Bot
                </Link>
                <Link
                  href="/leaderboard"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-slate-300 hover:text-white"
                >
                  <Trophy className="h-4 w-4 text-amber-400" />
                  Leaderboard
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { title: 'Discord OAuth2', desc: 'Secure HTTP-only signed sessions with zero exposed secrets.' },
                { title: 'Moderation Queue', desc: 'Approval workflows, reports, and immutable audit logs.' },
                { title: 'Rate-Limited Votes', desc: '12-hour cooldown prevents manipulation and vote spam.' },
                { title: 'Creator Analytics', desc: 'Track views, invite clicks, upvotes, and reviews live.' },
              ].map((feature) => (
                <div key={feature.title} className="rounded-xl border border-surface-border bg-navy-950/60 p-4">
                  <p className="text-xs font-semibold text-white">{feature.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
