import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Search, Send } from 'lucide-react';

export const metadata = { title: 'How NOVA Works' };

const steps = [
  { icon: ShieldCheck, title: 'Sign in with Discord', text: 'Authenticate through Discord OAuth. NOVA never asks for your Discord password or bot token.' },
  { icon: CheckCircle2, title: 'Choose a server you manage', text: 'NOVA checks the servers returned by Discord and only offers communities where you are the owner or have Manage Server permission.' },
  { icon: Send, title: 'Complete your listing', text: 'Add a description, invite link, category, tags, and optional artwork. Your submission enters moderation review.' },
  { icon: Search, title: 'Get discovered', text: 'After approval, your community appears in NOVA search, categories, and discovery pages.' },
];

export default function HowItWorksPage() {
  return <main className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
    <header className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-nova-violet">The NOVA process</p><h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">From Discord to discovery.</h1><p className="mt-4 text-base leading-7 text-slate-400">A straightforward, permission-aware way to showcase the communities and bots you build.</p></header>
    <section className="grid gap-4 md:grid-cols-2">{steps.map((step, i) => <article key={step.title} className="nova-panel p-7"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-nova-violet">STEP 0{i + 1}</span><step.icon className="h-5 w-5 text-slate-300" /></div><h2 className="mt-5 text-xl font-semibold text-white">{step.title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{step.text}</p></article>)}</section>
    <section className="nova-panel flex flex-col items-start justify-between gap-5 p-8 sm:flex-row sm:items-center"><div><h2 className="text-xl font-semibold text-white">Ready to list your community?</h2><p className="mt-1 text-sm text-slate-400">Sign in with Discord and start your submission.</p></div><Link href="/submit/server" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 py-3 text-sm font-semibold text-white">Submit a server <ArrowRight className="h-4 w-4" /></Link></section>
  </main>;
}
