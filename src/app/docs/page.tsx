import React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Documentation' };

export default function DocsPage() {
  const sections = [
    {
      title: 'Getting Started',
      body: 'Sign in with Discord via /login to unlock listing submissions, upvoting, reviews, and creator analytics.',
    },
    {
      title: 'Submitting a Discord Server',
      body: 'Navigate to /submit/server with your server name, short summary, full description, category, and valid https://discord.gg/... invite link. Moderators review every listing before publication.',
    },
    {
      title: 'Submitting a Discord Bot',
      body: 'Navigate to /submit/bot with your 17-20 digit Discord Bot ID, OAuth2 authorize invite URL, features, commands, website, and optional support server.',
    },
    {
      title: 'Voting & Reviews',
      body: 'Authenticated users can upvote any approved listing once every 12 hours and leave one editable star review per listing.',
    },
    {
      title: 'Environment & Self-Hosting',
      body: 'Configure Supabase PostgreSQL (supabase/schema.sql + supabase/seed.sql), Discord OAuth2 credentials, and SESSION_SECRET in Vercel Project Settings matching .env.example.',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <BookOpen className="h-3.5 w-3.5" />
          Documentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          NOVA NETWORK Docs
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Practical guides for community owners, bot developers, and administrators.
        </p>
      </Reveal>

      <div className="space-y-4">
        {sections.map((s) => (
          <section key={s.title} className="nova-panel p-6 space-y-2">
            <h2 className="font-display text-base font-semibold text-white">{s.title}</h2>
            <p className="text-sm leading-relaxed text-slate-400">{s.body}</p>
          </section>
        ))}
      </div>

      <Link href="/help" className="inline-flex text-xs font-medium text-nova-cyan hover:underline">
        Need more help? Visit the Help Center →
      </Link>
    </div>
  );
}
