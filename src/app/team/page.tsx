import React from 'react';
import Link from 'next/link';
import { Code2, ShieldCheck, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Team' };

export default function TeamPage() {
  const roles = [
    {
      icon: Code2,
      title: 'Engineering & Architecture',
      desc: 'Full-stack Next.js, TypeScript, Supabase PostgreSQL, and Discord OAuth2 security engineering.',
    },
    {
      icon: ShieldCheck,
      title: 'Trust & Moderation',
      desc: 'Reviewing submitted servers and bots, investigating reports, and maintaining audit logs.',
    },
    {
      icon: Users,
      title: 'Community Operations',
      desc: 'Supporting creators, verifying eligible projects, and gathering roadmap feedback.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">People</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          The NOVA NETWORK Team
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          NOVA NETWORK is maintained by independent builders focused on security, clean design, and
          dependable community discovery.
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {roles.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.title} className="nova-panel p-6 space-y-3">
              <Icon className="h-5 w-5 text-nova-cyan" />
              <h2 className="font-display text-base font-semibold text-white">{r.title}</h2>
              <p className="text-xs leading-relaxed text-slate-400">{r.desc}</p>
            </div>
          );
        })}
      </div>

      <Link
        href="/careers"
        className="inline-flex h-10 items-center rounded-xl border border-surface-border px-5 text-xs font-medium text-slate-200 hover:bg-navy-850"
      >
        Explore Open Roles
      </Link>
    </div>
  );
}
