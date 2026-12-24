import React from 'react';
import Link from 'next/link';

export const metadata = { title: 'Frequently Asked Questions' };

const faqs = [
  ['Is NOVA affiliated with Discord?', 'No. NOVA NETWORK is an independent discovery platform and is not affiliated with or endorsed by Discord Inc.'],
  ['Does NOVA need my Discord password?', 'Never. Authentication happens on Discord. NOVA receives an authorization code and a limited OAuth access token on its server to identify you and check which servers you can manage.'],
  ['Why does NOVA ask to see my servers?', 'The Discord guilds permission lets NOVA display the servers you own or can manage. NOVA filters that list to servers where you are the owner or have Manage Server permission.'],
  ['Does submitting a server publish it immediately?', 'No. New listings enter a moderation queue and become public after approval.'],
  ['Do I need to provide a bot token?', 'No. Never paste a bot token, Discord password, or private API key into a listing form.'],
  ['Can I list a Discord bot?', 'Yes. Use the bot submission page and provide public bot details and its official invite URL.'],
];

export default function FAQPage() {
  return <main className="mx-auto max-w-4xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
    <header><p className="text-xs font-semibold uppercase tracking-[.22em] text-nova-violet">Help center</p><h1 className="mt-3 font-display text-4xl font-bold text-white">Frequently asked questions</h1><p className="mt-4 text-sm text-slate-400">Quick answers about discovery, Discord sign-in, and listing review.</p></header>
    <div className="space-y-3">{faqs.map(([q, a]) => <details key={q} className="nova-panel group p-6"><summary className="cursor-pointer list-none font-semibold text-white marker:hidden">{q}<span className="float-right text-nova-violet transition group-open:rotate-45">＋</span></summary><p className="mt-4 text-sm leading-6 text-slate-400">{a}</p></details>)}</div>
    <p className="text-sm text-slate-400">Need more help? <Link href="/contact" className="text-nova-violet hover:text-white">Contact the NOVA team.</Link></p>
  </main>;
}
