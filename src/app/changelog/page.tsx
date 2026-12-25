import React from 'react';
import { History } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Changelog' };

const RELEASES = [
  {
    version: 'v2.0.0',
    date: 'December 25, 2026',
    changes: [
      'Added Framer Motion UI/UX 2.0 primitives with reduced-motion support and branded loading screen.',
      'Redesigned Homepage with animated hero backdrop, live stat counters, services overview, announcements, and roadmap preview.',
      'Expanded platform with Vision, Services, Features, Projects, Community, Partners, Team, Careers, News, Announcements, Changelog, Roadmap, Docs, and Help pages.',
      'Added Profile, Activity History, Connected Accounts (user dashboard) and Website Analytics, System Settings (admin center).',
    ],
  },
  {
    version: 'v1.1.0',
    date: 'December 25, 2026',
    changes: [
      'Centralized Discord OAuth2 config in src/lib/env.ts with placeholder hostname rejection.',
      'Added timing-safe CSRF state verification and error cookie cleanup in /api/auth/callback.',
      'Preserved identify email guilds scope for server-owner workflows.',
    ],
  },
  {
    version: 'v1.0.0',
    date: 'December 24, 2026',
    changes: [
      'Initial NOVA NETWORK release with Next.js 15, TypeScript, Tailwind CSS, and Supabase PostgreSQL.',
      'Full server & bot directories, reviews, rate-limited voting, reporting, user dashboard, and RBAC admin center.',
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <History className="h-3.5 w-3.5" />
          Release History
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Changelog</h1>
      </Reveal>

      <div className="space-y-5">
        {RELEASES.map((rel) => (
          <section key={rel.version} className="nova-panel p-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="purple" className="font-mono">
                {rel.version}
              </Badge>
              <span className="text-xs text-slate-500">{rel.date}</span>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {rel.changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
