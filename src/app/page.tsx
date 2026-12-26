import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Compass,
  Gamepad2,
  Layers,
  Megaphone,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import {
  getActiveAnnouncements,
  getBots,
  getCategories,
  getPlatformStats,
  getServers,
} from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { BotCard } from '@/components/listings/BotCard';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import {
  AmbientBackdrop,
  AnimatedCounter,
  Reveal,
  SectionDivider,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/NovaMotion';
import { formatRelativeTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [stats, trendingServers, trendingBots, categories, announcements] = await Promise.all([
    getPlatformStats(),
    getServers({ sort: 'trending', pageSize: 6 }),
    getBots({ sort: 'trending', pageSize: 6 }),
    getCategories(),
    getActiveAnnouncements(),
  ]);

  const services = [
    {
      icon: Server,
      title: 'Community Discovery',
      desc: 'Searchable, moderated Discord server directory with tags, verification badges, and honest rankings.',
      href: '/servers',
    },
    {
      icon: Gamepad2,
      title: 'Gaming & Esports',
      desc: 'Explore NOVA gaming divisions, competitive teams, community events, and tournaments.',
      href: '/gaming',
    },
    {
      icon: Bot,
      title: 'Bot Ecosystem',
      desc: 'Showcase Discord bots with commands, features, OAuth2 invite URLs, and developer profiles.',
      href: '/bots',
    },
    {
      icon: ShieldCheck,
      title: 'Trust & Moderation',
      desc: 'Server-side approval queues, community reporting, rate-limited voting, and immutable audit logs.',
      href: '/guidelines',
    },
    {
      icon: BarChart3,
      title: 'Creator Analytics',
      desc: 'Real-time views, invite clicks, upvotes, and reviews inside a dedicated creator dashboard.',
      href: '/dashboard/analytics',
    },
  ];

  const roadmapPreview = [
    { phase: 'Phase 1 · Live', title: 'Core Directory & Discord OAuth2', status: 'Completed' },
    { phase: 'Phase 2 · Live', title: 'UI/UX 2.0, Trust Hub & Creator Tools', status: 'Completed' },
    { phase: 'Phase 3 · Next', title: 'Webhook Events & Verified Guild Sync', status: 'In Progress' },
    { phase: 'Phase 4 · Planned', title: 'Developer API v1 & Embed Widgets', status: 'Planned' },
  ];

  return (
    <div className="relative">
      {/* Cinematic Hero */}
      <section className="relative overflow-hidden border-b border-surface-border/60">
        <AmbientBackdrop />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Badge variant="purple" className="mb-5 px-3 py-1">
              <Sparkles className="h-3 w-3" />
              NOVA NETWORK · UI/UX 2.0
            </Badge>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover the next generation of{' '}
              <span className="bg-gradient-to-r from-nova-violet via-nova-purple to-nova-cyan bg-clip-text text-transparent">
                Discord communities &amp; bots
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              A verified, high-trust digital platform where server owners, bot developers, and
              communities connect, grow, and measure real engagement.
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-6 text-sm font-semibold text-white shadow-nova-glow transition hover:brightness-110 active:scale-[0.98]"
              >
                Explore
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Primary & Secondary Quick CTAs */}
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
              <Link href="/projects" className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Layers className="h-3.5 w-3.5 text-nova-cyan" />
                Projects
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/dashboard/submit" className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                Submit Your Project
              </Link>
            </div>
          </Reveal>

          {/* Animated Live Database Stats — never fabricated */}
          <StaggerGroup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Approved Servers', value: stats.serversCount },
              { label: 'Approved Bots', value: stats.botsCount },
              { label: 'Verified Upvotes', value: stats.totalVotes },
              { label: 'Community Reviews', value: stats.totalReviews },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <div className="nova-panel px-5 py-4 text-center border-surface-border/80 transition hover:border-nova-purple/40">
                  <p className="font-display text-2xl font-bold text-white">
                    <AnimatedCounter value={item.value} />
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {/* About Nova overview */}
        <Reveal>
          <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">
                About NOVA NETWORK
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                Built for real communities, not inflated numbers
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                NOVA NETWORK combines a curated Discord directory, secure Discord OAuth2
                authentication, and transparent moderation pipelines so owners and developers can
                grow with credibility.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-surface-border bg-navy-900/80 px-4 text-xs font-medium text-slate-200 hover:border-nova-purple/40 hover:text-white transition"
                >
                  Learn About Nova
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/vision"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-nova-violet hover:text-white transition"
                >
                  Our Vision
                </Link>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <Link key={svc.title} href={svc.href} className="nova-card p-4 space-y-2">
                    <Icon className="h-4 w-4 text-nova-cyan" />
                    <p className="font-display text-sm font-semibold text-white">{svc.title}</p>
                    <p className="text-[11px] leading-relaxed text-slate-400">{svc.desc}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        </Reveal>

        <SectionDivider />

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

        <SectionDivider />

        {/* Latest Announcements & Roadmap Preview */}
        <section className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="nova-panel h-full p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-white">
                  <Megaphone className="h-4 w-4 text-nova-violet" />
                  Latest Announcements
                </h2>
                <Link href="/announcements" className="text-xs text-nova-violet hover:underline">
                  View all
                </Link>
              </div>
              {announcements.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No active announcements right now. Check the{' '}
                  <Link href="/changelog" className="text-nova-violet hover:underline">
                    changelog
                  </Link>{' '}
                  for recent platform updates.
                </p>
              ) : (
                <div className="divide-y divide-surface-border/60">
                  {announcements.map((a) => (
                    <div key={a.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-white">{a.title}</p>
                        <span className="text-[11px] text-slate-500">
                          {formatRelativeTime(a.created_at)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{a.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="nova-panel h-full p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-white">
                  <Sparkles className="h-4 w-4 text-nova-cyan" />
                  Roadmap Preview
                </h2>
                <Link href="/roadmap" className="text-xs text-nova-cyan hover:underline">
                  Full roadmap
                </Link>
              </div>
              <div className="space-y-2.5">
                {roadmapPreview.map((r) => (
                  <div
                    key={r.phase}
                    className="flex items-center justify-between gap-3 rounded-xl border border-surface-border/60 bg-navy-950/60 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        {r.phase}
                      </p>
                      <p className="text-xs font-medium text-white">{r.title}</p>
                    </div>
                    <Badge
                      variant={
                        r.status === 'Completed'
                          ? 'success'
                          : r.status === 'In Progress'
                            ? 'purple'
                            : 'neutral'
                      }
                    >
                      {r.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Community CTA */}
        <Reveal>
          <section className="nova-panel relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-nova-blue/15 blur-[90px]" />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
                  <Users className="h-3.5 w-3.5" />
                  Join the Ecosystem
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to launch your community on NOVA?
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  List your Discord server or bot, climb the live leaderboard, and track real
                  engagement from one unified dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/submit/server"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-sm font-semibold text-white shadow-nova-glow hover:brightness-110"
                >
                  List Your Server
                </Link>
                <Link
                  href="/community"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-surface-border bg-navy-850/90 px-5 text-sm font-medium text-slate-100 hover:border-nova-purple/40"
                >
                  Community Hub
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
          </section>
        </Reveal>
      </div>
    </div>
  );
}
