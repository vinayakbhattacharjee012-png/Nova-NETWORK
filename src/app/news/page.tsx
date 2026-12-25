import React from 'react';
import Link from 'next/link';
import { Newspaper } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'News & Updates' };

const UPDATES = [
  {
    date: 'December 2026',
    tag: 'Release',
    title: 'NOVA NETWORK UI/UX 2.0 Expansion',
    summary:
      'Introduced Framer Motion animations respecting reduced-motion preferences, 14+ new public/dashboard/admin pages, animated live stat counters, and a branded loading screen.',
  },
  {
    date: 'December 2026',
    tag: 'Security',
    title: 'Discord OAuth2 Hardening & Production Callback Repair',
    summary:
      'Centralized OAuth2 configuration, added placeholder hostname rejection, timing-safe CSRF state verification, and support for the guilds scope.',
  },
  {
    date: 'December 2026',
    tag: 'Platform',
    title: 'Initial Public Launch on Next.js & Supabase',
    summary:
      'Launched the core server/bot directories, creator dashboard, moderation queue, reporting pipeline, and immutable audit logs.',
  },
];

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <Newspaper className="h-3.5 w-3.5" />
          Updates
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          News &amp; Updates
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Verified engineering releases and platform milestones from NOVA NETWORK.
        </p>
      </Reveal>

      <div className="space-y-4">
        {UPDATES.map((item) => (
          <article key={item.title} className="nova-panel p-6 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="purple">{item.tag}</Badge>
              <span className="text-xs text-slate-500">{item.date}</span>
            </div>
            <h2 className="font-display text-lg font-semibold text-white">{item.title}</h2>
            <p className="text-sm leading-relaxed text-slate-400">{item.summary}</p>
          </article>
        ))}
      </div>

      <div className="flex gap-3">
        <Link href="/changelog" className="text-xs font-medium text-nova-violet hover:underline">
          View full Changelog →
        </Link>
        <Link href="/announcements" className="text-xs font-medium text-nova-cyan hover:underline">
          Live Announcements →
        </Link>
      </div>
    </div>
  );
}
