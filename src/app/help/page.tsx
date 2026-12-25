import React from 'react';
import Link from 'next/link';
import { BookOpen, LifeBuoy, Mail, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Help Center' };

export default function HelpCenterPage() {
  const cards = [
    {
      icon: BookOpen,
      title: 'Documentation',
      desc: 'Step-by-step instructions for submitting servers, bots, and managing listings.',
      href: '/docs',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Guidelines',
      desc: 'Learn what our moderation team checks before approving or verifying listings.',
      href: '/guidelines',
    },
    {
      icon: LifeBuoy,
      title: 'FAQ',
      desc: 'Quick answers about Discord sign-in, voting cooldowns, and listing edits.',
      href: '/faq',
    },
    {
      icon: Mail,
      title: 'Contact Support',
      desc: 'Send a direct message for verification appeals, bug reports, or security issues.',
      href: '/contact',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <LifeBuoy className="h-3.5 w-3.5" />
          Support
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Help Center
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Find answers fast or reach out to the NOVA NETWORK team.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.title} href={c.href} className="nova-card p-6 space-y-2.5">
              <Icon className="h-5 w-5 text-nova-violet" />
              <h2 className="font-display text-base font-semibold text-white">{c.title}</h2>
              <p className="text-xs leading-relaxed text-slate-400">{c.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
