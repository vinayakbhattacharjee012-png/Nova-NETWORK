import React from 'react';
import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Careers' };

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-cyan">
          <Briefcase className="h-3.5 w-3.5" />
          Opportunities
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Careers</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          We are not actively hiring full-time salaried positions at this time, but we always
          welcome volunteer moderators, security researchers, and open-source contributors.
        </p>
      </Reveal>

      <div className="nova-panel p-8 space-y-4">
        <h2 className="font-display text-lg font-semibold text-white">Want to contribute?</h2>
        <p className="text-sm text-slate-400">
          Tell us about your experience with Discord moderation, Next.js/TypeScript, or trust &amp;
          safety operations via our Contact page.
        </p>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
