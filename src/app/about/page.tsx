import React from 'react';
import Link from 'next/link';
import { Database, Lock, ShieldCheck, Zap } from 'lucide-react';

export const metadata = { title: 'About NOVA' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">
          About Platform
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
          NOVA NETWORK
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          NOVA NETWORK is an independent Discord ecosystem and discovery platform built to connect
          communities, creators, and bot developers with high-trust moderation and transparent data.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          {
            icon: ShieldCheck,
            title: 'Zero Fake Statistics',
            desc: 'All counts, ratings, upvotes, and leaderboards are queried strictly from live Supabase PostgreSQL records.',
          },
          {
            icon: Lock,
            title: 'Security First',
            desc: 'Discord OAuth2 credentials and service keys remain server-side only. Sessions use HMAC-SHA256 HTTP-only cookies.',
          },
          {
            icon: Database,
            title: 'Structured Architecture',
            desc: 'Built on Next.js App Router, TypeScript, Tailwind CSS, and Supabase with Row Level Security and immutable audit logs.',
          },
          {
            icon: Zap,
            title: 'Fast & Focused',
            desc: 'Paginated queries, indexed search columns, server-side Zod validation, and clean reusable components.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="nova-panel p-6">
              <Icon className="h-5 w-5 text-nova-violet" />
              <h2 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="nova-panel flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Ready to join the directory?</h3>
          <p className="text-xs text-slate-400">Submit your Discord server or bot for moderation review.</p>
        </div>
        <div className="flex gap-2.5">
          <Link
            href="/submit/server"
            className="inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-4 text-xs font-semibold text-white hover:brightness-110"
          >
            Submit Server
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center rounded-xl border border-surface-border px-4 text-xs font-medium text-slate-200 hover:bg-navy-850"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
