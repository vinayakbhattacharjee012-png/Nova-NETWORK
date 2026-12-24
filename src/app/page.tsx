import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Compass,
  Globe2,
  Layers3,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { getBots, getCategories, getPlatformStats, getServers } from '@/lib/supabase/queries';
import { ServerCard } from '@/components/listings/ServerCard';
import { BotCard } from '@/components/listings/BotCard';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatNumber } from '@/lib/utils';

export const dynamic = 'force-dynamic';

const pillars = [
  { icon: ShieldCheck, title: 'Trust-first discovery', description: 'Clear listing status, moderation workflows, and safer community discovery.' },
  { icon: TrendingUp, title: 'Meaningful growth', description: 'Give creators useful signals through real views, votes, and reviews.' },
  { icon: Layers3, title: 'One connected ecosystem', description: 'Explore communities and the tools that help them thrive.' },
];

export default async function HomePage() {
  const [stats, trendingServers, trendingBots, categories] = await Promise.all([
    getPlatformStats(),
    getServers({ sort: 'trending', pageSize: 6 }),
    getBots({ sort: 'trending', pageSize: 6 }),
    getCategories(),
  ]);

  const metrics = [
    { label: 'Servers listed', value: stats.serversCount, icon: Server },
    { label: 'Bots discovered', value: stats.botsCount, icon: Bot },
    { label: 'Community votes', value: stats.totalVotes, icon: Zap },
    { label: 'Reviews shared', value: stats.totalReviews, icon: Users },
  ];

  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] nova-hero-wash" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 nova-grid-bg opacity-30" />

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-24 lg:pt-28">
        <div className="animate-slide-up">
          <Badge variant="purple" className="mb-6 gap-2 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.9)]" />
            The Discord discovery network
          </Badge>

          <h1 className="max-w-3xl font-display text-[2.8rem] font-bold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.35rem]">
            Find your next
            <span className="nova-gradient-text block">online universe.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Explore exceptional Discord servers, discover useful bots, and help great communities get noticed.
            One network. Endless places to belong.
          </p>

          <form action="/search" method="GET" className="nova-search-shell mt-9 flex max-w-2xl flex-col gap-2 p-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                name="q"
                aria-label="Search servers and bots"
                placeholder="Search communities, bots, tags..."
                className="h-12 w-full bg-transparent pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
            <button type="submit" className="nova-button-primary inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white">
              Start exploring <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
            <Link href="/servers" className="inline-flex items-center gap-2 transition hover:text-white"><Server className="h-4 w-4 text-violet-300" /> Explore servers</Link>
            <Link href="/bots" className="inline-flex items-center gap-2 transition hover:text-white"><Bot className="h-4 w-4 text-cyan-300" /> Discover bots</Link>
            <Link href="/submit/server" className="inline-flex items-center gap-2 transition hover:text-white"><ArrowUpRight className="h-4 w-4 text-blue-300" /> List your community</Link>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-white/[0.08] pt-6">
            <div className="flex -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#080b16] bg-violet-500/25 text-violet-200"><Users className="h-3.5 w-3.5" /></span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#080b16] bg-blue-500/25 text-blue-200"><Bot className="h-3.5 w-3.5" /></span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#080b16] bg-cyan-500/25 text-cyan-200"><Globe2 className="h-3.5 w-3.5" /></span>
            </div>
            <p className="text-xs leading-5 text-slate-500">Made for server owners, bot developers<br className="sm:hidden" /> and curious explorers.</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[530px] animate-fade-in lg:ml-auto">
          <div aria-hidden="true" className="nova-orbit nova-orbit-one" />
          <div aria-hidden="true" className="nova-orbit nova-orbit-two" />
          <div className="nova-showcase relative overflow-hidden rounded-[2rem] border border-white/[0.12] p-5 shadow-[0_35px_100px_-35px_rgba(89,72,220,.55)] sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 nova-showcase-glow" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.08] text-white"><Sparkles className="h-4 w-4" /></div>
                  <div><p className="text-sm font-semibold text-white">NOVA Explorer</p><p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Discover something new</p></div>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold text-emerald-300">LIVE DIRECTORY</span>
              </div>

              <div className="mt-7 rounded-2xl border border-white/[0.09] bg-[#090d1c]/75 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div><p className="text-xs text-slate-500">Your next community</p><p className="mt-1 font-display text-xl font-semibold text-white">Starts with a search.</p></div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200"><Compass className="h-5 w-5" /></div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Link href="/servers" className="group rounded-xl border border-violet-300/15 bg-violet-400/[0.07] p-4 transition hover:border-violet-300/40 hover:bg-violet-400/[0.12]">
                    <Server className="h-5 w-5 text-violet-200" />
                    <p className="mt-5 text-sm font-semibold text-white">Communities</p>
                    <p className="mt-1 text-[11px] text-slate-500">Find your people</p>
                    <ArrowUpRight className="mt-3 h-4 w-4 text-violet-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link href="/bots" className="group rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-4 transition hover:border-cyan-300/40 hover:bg-cyan-400/[0.11]">
                    <Bot className="h-5 w-5 text-cyan-200" />
                    <p className="mt-5 text-sm font-semibold text-white">Discord bots</p>
                    <p className="mt-1 text-[11px] text-slate-500">Find your next tool</p>
                    <ArrowUpRight className="mt-3 h-4 w-4 text-cyan-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300"><BadgeCheck className="h-5 w-5" /></div>
                <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-white">Built around real listings</p><p className="mt-1 text-[11px] leading-5 text-slate-500">Live platform data. Transparent discovery. No invented rankings.</p></div>
                <ShieldCheck className="h-4 w-4 shrink-0 text-slate-500" />
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[10px] uppercase tracking-[0.18em] text-slate-600">
                <span>Discover · Connect · Grow</span><span className="font-mono">NOVA / 001</span>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 top-16 hidden rounded-xl border border-white/10 bg-[#11172a]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:block">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200"><ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Trust-led platform</div>
          </div>
          <div className="pointer-events-none absolute -bottom-4 -left-5 hidden rounded-xl border border-white/10 bg-[#11172a]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:block">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200"><Sparkles className="h-3.5 w-3.5 text-violet-300" /> Made to be explored</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="nova-metrics-grid grid grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className={`relative px-5 py-6 sm:px-7 ${index ? 'border-l border-white/[0.07]' : ''}`}>
                <div className="flex items-center gap-2 text-slate-500"><Icon className="h-3.5 w-3.5" /><span className="text-[10px] font-semibold uppercase tracking-[0.16em]">{metric.label}</span></div>
                <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white">{formatNumber(metric.value)}</p>
              </div>
            );
          })}
        </div>
        {!stats.configured && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-xs text-amber-100/80">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p><strong className="font-semibold text-amber-200">Database setup required.</strong> Live directory metrics will appear after Supabase is configured. No demo numbers are shown.</p>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <section className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="nova-eyebrow"><Sparkles className="h-3.5 w-3.5" /> The NOVA difference</p>
            <h2 className="mt-4 max-w-md font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Discovery should feel <span className="nova-gradient-text">effortless.</span></h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-400 lg:justify-self-end">Whether you are building a community or searching for your next favorite corner of Discord, NOVA gives you a cleaner way to find what matters.</p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return <div key={item.title} className="nova-feature-card group rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-300/[0.08] text-violet-200 transition group-hover:scale-105"><Icon className="h-5 w-5" /></div>
              <p className="mt-6 text-base font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
              <span className="mt-6 block font-mono text-[10px] tracking-[0.2em] text-slate-700">0{index + 1} / NOVA PRINCIPLE</span>
            </div>;
          })}
        </section>

        <section className="space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="nova-eyebrow"><TrendingUp className="h-3.5 w-3.5" /> Community pulse</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">Trending servers</h2><p className="mt-2 text-sm text-slate-500">Communities gaining attention across the network.</p></div>
            <Link href="/servers" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-violet-300/30 hover:text-white">Explore all servers <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          {trendingServers.items.length === 0 ? <EmptyState icon={<Server className="h-6 w-6" />} title="Your next community starts here" description="There are no approved server listings yet. Be among the first to introduce a community to NOVA." actionLabel="Submit a Server" actionHref="/submit/server" /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{trendingServers.items.map((server) => <ServerCard key={server.id} server={server} />)}</div>}
        </section>

        <section className="space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="nova-eyebrow"><Bot className="h-3.5 w-3.5" /> Developer spotlight</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">Bots worth knowing</h2><p className="mt-2 text-sm text-slate-500">Discover tools that make Discord communities better.</p></div>
            <Link href="/bots" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-cyan-300/30 hover:text-white">Explore all bots <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          {trendingBots.items.length === 0 ? <EmptyState icon={<Bot className="h-6 w-6" />} title="No bots listed just yet" description="Bot developers can introduce their projects to the NOVA ecosystem." actionLabel="Submit a Bot" actionHref="/submit/bot" /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{trendingBots.items.map((bot) => <BotCard key={bot.id} bot={bot} />)}</div>}
        </section>

        {categories.length > 0 && <section className="space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="nova-eyebrow"><Compass className="h-3.5 w-3.5" /> Find your corner</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">Explore by interest</h2></div><Link href="/categories" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-white">All categories <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.slice(0, 8).map((cat) => <Link key={cat.id} href={cat.kind === 'bot' ? `/bots?category=${cat.slug}` : `/servers?category=${cat.slug}`} className="nova-category-card group rounded-xl p-4"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-200 transition group-hover:text-white">{cat.name}</span><ArrowUpRight className="h-4 w-4 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300" /></div><p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{cat.description}</p></Link>)}</div>
        </section>}

        <section className="nova-cta relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl"><p className="nova-eyebrow"><Trophy className="h-3.5 w-3.5" /> Your community belongs here</p><h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Give your project a place to be discovered.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">Create a listing for your Discord server or bot and connect with people who are looking for exactly what you have built.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><Link href="/submit/server" className="nova-button-primary inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white">List a server <ArrowRight className="h-4 w-4" /></Link><Link href="/submit/bot" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.08]">List a bot <Bot className="h-4 w-4" /></Link></div>
          </div>
        </section>
      </div>
    </div>
  );
}
