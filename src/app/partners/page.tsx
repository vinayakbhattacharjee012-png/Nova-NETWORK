import React from 'react';
import Link from 'next/link';
import { Handshake } from 'lucide-react';
import { Reveal } from '@/components/motion/NovaMotion';

export const metadata = { title: 'Partners' };

export default function PartnersPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nova-violet">
          <Handshake className="h-3.5 w-3.5" />
          Ecosystem
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Partners</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          We collaborate with Discord bot teams, developer collectives, and high-trust communities.
          We only display verified, active partnerships — never fabricated partner logos.
        </p>
      </Reveal>

      <div className="nova-panel p-8 space-y-4">
        <h2 className="font-display text-lg font-semibold text-white">
          Interested in partnering with NOVA NETWORK?
        </h2>
        <p className="text-sm text-slate-400">
          If you operate an active Discord community, open-source bot suite, or creator platform,
          send us a partnership proposal through our contact form.
        </p>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-xs font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          Contact Partnerships
        </Link>
      </div>
    </div>
  );
}
