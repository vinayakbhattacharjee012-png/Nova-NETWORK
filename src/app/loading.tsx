import React from 'react';

export default function LoadingScreen() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-nova-purple to-nova-blue shadow-nova-glow animate-pulse">
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-white" fill="none">
          <path
            d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M12 7L16.5 12L12 17L7.5 12L12 7Z" fill="currentColor" />
        </svg>
      </div>
      <div className="space-y-1 text-center">
        <p className="font-display text-sm font-bold tracking-[0.28em] text-white">NOVA NETWORK</p>
        <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">Loading…</p>
      </div>
    </div>
  );
}
