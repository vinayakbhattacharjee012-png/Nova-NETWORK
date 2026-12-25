import React from 'react';
import { Map } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Roadmap' };

const PHASES = [
  {
    phase: 'Phase 1',
    title: 'Core Platform & Security Foundation',
    status: 'Completed' as const,
    items: [
      'Separate GitHub repository & Vercel deployment setup',
      'Supabase PostgreSQL schema with RLS, indexes, and rating triggers',
      'Server & bot directories, reviews, reports, and 12-hour upvote cooldown',
      'Discord OAuth2 authentication with HTTP-only HMAC sessions',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'UI/UX 2.0 & Ecosystem Expansion',
    status: 'Completed' as const,
    items: [
      'Framer Motion cinematic animations & reduced-motion support',
      'Expanded multi-page public website, trust center, and documentation',
      'User profile, activity history, and connected accounts dashboard views',
      'Admin website analytics and system settings diagnostics',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Verification & Automation',
    status: 'In Progress' as const,
    items: [
      'Automated Discord guild ownership verification using guilds scope',
      'Scheduled webhook notifications for moderation events',
      'Richer search facets by bot features and permissions',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Developer API & Widgets',
    status: 'Planned' as const,
    items: [
      'Read-only public API v1 for listing badges & vote counts',
      'Embeddable SVG/HTML server & bot cards for READMEs',
      'Optional upvote webhook callbacks for bot developers',
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <Map className="h-3.5 w-3.5" />
          Future Direction
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Product Roadmap
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Planned milestones and completed releases for NOVA NETWORK.
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {PHASES.map((p) => (
          <div key={p.phase} className="nova-panel p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-nova-violet">{p.phase}</span>
              <Badge
                variant={
                  p.status === 'Completed'
                    ? 'success'
                    : p.status === 'In Progress'
                      ? 'purple'
                      : 'neutral'
                }
              >
                {p.status}
              </Badge>
            </div>
            <h2 className="font-display text-lg font-semibold text-white">{p.title}</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-300">
              {p.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
