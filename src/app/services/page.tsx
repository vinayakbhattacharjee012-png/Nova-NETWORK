import React from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Bot, Search, Server, ShieldCheck, Trophy } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Services' };

const SERVICES = [
  {
    icon: Server,
    title: 'Server Discovery Directory',
    desc: 'Submit, categorize, and showcase your Discord community with verified badges, tags, reviews, and live member counts.',
    href: '/servers',
    cta: 'Explore Servers',
  },
  {
    icon: Bot,
    title: 'Bot Directory & Showcase',
    desc: 'List Discord bots with OAuth2 invite links, slash commands, feature breakdowns, website links, and support servers.',
    href: '/bots',
    cta: 'Explore Bots',
  },
  {
    icon: Search,
    title: 'Unified Discovery Engine',
    desc: 'Filter and search across both servers and bots by keyword, category, tags, verification status, ratings, and popularity.',
    href: '/search',
    cta: 'Open Search',
  },
  {
    icon: Trophy,
    title: 'Fair Community Leaderboards',
    desc: 'Rankings powered by rate-limited upvotes with a 12-hour cooldown to keep competition authentic.',
    href: '/leaderboard',
    cta: 'View Leaderboard',
  },
  {
    icon: BarChart3,
    title: 'Creator Analytics Dashboard',
    desc: 'Track daily views, upvotes, reviews, and listing status directly from your personalized creator dashboard.',
    href: '/dashboard',
    cta: 'Open Dashboard',
  },
  {
    icon: ShieldCheck,
    title: 'Moderation & Trust Center',
    desc: 'Role-protected review queues, user reports, announcement banners, and immutable administrative audit logs.',
    href: '/guidelines',
    cta: 'Read Guidelines',
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          Platform Services
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Everything you need to grow on Discord
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          Built on Next.js, TypeScript, Tailwind CSS, Supabase PostgreSQL, and Discord OAuth2.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((svc, idx) => {
          const Icon = svc.icon;
          return (
            <Reveal key={svc.title} delay={idx * 0.04}>
              <div className="nova-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nova-purple/15 text-nova-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-base font-semibold text-white">
                    {svc.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{svc.desc}</p>
                </div>
                <Link
                  href={svc.href}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-nova-violet hover:text-white transition"
                >
                  {svc.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
