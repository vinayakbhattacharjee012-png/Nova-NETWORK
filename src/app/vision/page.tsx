import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { Reveal, SectionDivider } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Our Vision' };

export default function VisionPage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Trust Over Hype',
      desc: 'Every ranking, vote, and metric on NOVA NETWORK is backed by verified database records and rate-limited pipelines — never fabricated counters.',
    },
    {
      icon: Compass,
      title: 'Signal Over Noise',
      desc: 'Structured categories, moderation queues, and clear tags help members find communities and bots worth joining.',
    },
    {
      icon: Sparkles,
      title: 'Creator Empowerment',
      desc: 'Server owners and bot developers deserve clean analytics, transparent feedback, and reliable discovery tools.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <Eye className="h-3.5 w-3.5" />
          Direction
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          Our Vision for the Discord Ecosystem
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          NOVA NETWORK exists to replace cluttered, low-trust listing sites with a fast, transparent,
          and thoughtfully engineered home for Discord communities and bot developers.
        </p>
      </Reveal>

      <SectionDivider />

      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="nova-card h-full p-6 space-y-3">
                <Icon className="h-5 w-5 text-nova-cyan" />
                <h2 className="font-display text-lg font-semibold text-white">{p.title}</h2>
                <p className="text-xs leading-relaxed text-slate-400">{p.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="nova-panel flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">See where we are heading</h2>
            <p className="mt-1 text-xs text-slate-400">
              Explore upcoming milestones and recently shipped capabilities.
            </p>
          </div>
          <Link
            href="/roadmap"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
          >
            View Roadmap
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
