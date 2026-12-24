import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-nova-purple/30 bg-nova-purple/10 text-nova-violet">
        <Compass className="h-8 w-8" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-nova-violet">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        The Discord listing or page you requested doesn&apos;t exist, was moved, or is no longer
        publicly available.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 text-sm font-semibold text-white shadow-nova-glow hover:brightness-110"
        >
          Back Home
        </Link>
        <Link
          href="/servers"
          className="inline-flex h-10 items-center rounded-xl border border-surface-border px-5 text-sm font-medium text-slate-200 hover:bg-navy-850"
        >
          Explore Servers
        </Link>
      </div>
    </div>
  );
}
