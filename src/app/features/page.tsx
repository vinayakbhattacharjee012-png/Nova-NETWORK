import React from 'react';
import { Bell, CheckCircle2, Database, KeyRound, Lock, Smartphone, Sparkles, Zap } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Features' };

const FEATURE_GROUPS = [
  {
    icon: KeyRound,
    title: 'Discord OAuth2 Authentication',
    items: [
      'Secure authorization code exchange on the server',
      'Identify, email, and guilds scopes for server-owner workflows',
      'HMAC-SHA256 HTTP-only session cookies & CSRF state validation',
    ],
  },
  {
    icon: Database,
    title: 'Supabase PostgreSQL Backbone',
    items: [
      'Normalized tables with GIN/trigram indexes for fast search',
      'Row Level Security enabled across all sensitive tables',
      'Automatic rating average and review count triggers',
    ],
  },
  {
    icon: Lock,
    title: 'RBAC & Abuse Protection',
    items: [
      'Strict server-side role verification (user, moderator, admin)',
      'Sliding-window rate limiting and 12-hour vote cooldowns',
      'Zod input validation, HTML sanitization, and immutable audit logs',
    ],
  },
  {
    icon: Sparkles,
    title: 'UI/UX 2.0 Experience',
    items: [
      'Framer Motion scroll reveals and ambient backdrop respecting reduced-motion',
      'Live animated counters strictly tied to real database queries',
      'Full mobile, tablet, laptop, and ultrawide responsiveness',
    ],
  },
  {
    icon: Bell,
    title: 'Creator Notifications',
    items: [
      'Instant moderation status updates inside your dashboard',
      'Platform announcement banners managed by administrators',
      'Configurable notification preferences in profile settings',
    ],
  },
  {
    icon: Smartphone,
    title: 'Performance & Accessibility',
    items: [
      'Zero heavy unoptimized assets or duplicate auth systems',
      'Keyboard-friendly modals and clear focus states',
      'Production-verified Next.js App Router build for Vercel',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <Zap className="h-3.5 w-3.5" />
          Capabilities
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Platform Features
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          Every feature in NOVA NETWORK is engineered for security, speed, and genuine community
          utility.
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FEATURE_GROUPS.map((group, idx) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.title} delay={idx * 0.04}>
              <div className="nova-panel h-full p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-nova-cyan" />
                  <h2 className="font-display text-base font-semibold text-white">{group.title}</h2>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
