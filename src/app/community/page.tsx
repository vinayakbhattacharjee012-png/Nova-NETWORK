import React from 'react';
import Link from 'next/link';
import { Award, Compass, MessageSquare, Shield, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Community' };

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <Users className="h-3.5 w-3.5" />
          Community Hub
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Built by &amp; for Discord communities
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          Connect with server owners, bot developers, moderators, and members who care about safe,
          well-run Discord spaces.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          {
            icon: Compass,
            title: 'Discover Communities',
            desc: 'Browse approved Discord servers across gaming, engineering, music, education, and more.',
            href: '/servers',
          },
          {
            icon: Award,
            title: 'Community Leaderboard',
            desc: 'Support your favorite servers and bots with verified upvotes every 12 hours.',
            href: '/leaderboard',
          },
          {
            icon: Shield,
            title: 'Community Guidelines',
            desc: 'Review the safety, anti-spam, and verification standards that keep NOVA trustworthy.',
            href: '/guidelines',
          },
          {
            icon: MessageSquare,
            title: 'Share Feedback',
            desc: 'Reach out with feature ideas, security disclosures, or partnership proposals.',
            href: '/contact',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.title} href={item.href} className="nova-card p-6 space-y-2.5">
              <Icon className="h-5 w-5 text-nova-violet" />
              <h2 className="font-display text-base font-semibold text-white">{item.title}</h2>
              <p className="text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
