import React from 'react';

export const metadata = { title: 'Listing Guidelines' };

const rules = [
  ['You must manage the community', 'Only submit a Discord server if you own it or have Manage Server permission. NOVA verifies this through Discord OAuth.'],
  ['Use an accurate description', 'Describe the actual purpose, audience, rules, and activity of your server or bot. Do not use misleading claims or impersonate another community.'],
  ['Keep invite links valid', 'Provide a working Discord invite link and update it if it expires. Do not submit private or inaccessible communities as public listings.'],
  ['Respect safety and platform rules', 'Listings must comply with Discord policies, applicable law, and NOVA terms. Harmful, deceptive, or abusive listings may be rejected or removed.'],
  ['No duplicate or manipulated listings', 'One listing per community or bot. Do not inflate member counts, reviews, votes, or engagement.'],
  ['Moderation review applies', 'Submissions are pending until reviewed. NOVA may request changes, reject, or remove listings that do not meet these standards.'],
];

export default function GuidelinesPage() {
  return <main className="mx-auto max-w-4xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
    <header><p className="text-xs font-semibold uppercase tracking-[.22em] text-nova-violet">Quality & trust</p><h1 className="mt-3 font-display text-4xl font-bold text-white">Listing guidelines</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">These standards help keep NOVA useful, accurate, and safe for everyone discovering Discord communities.</p></header>
    <div className="space-y-3">{rules.map(([title, body], i) => <section key={title} className="nova-panel p-6"><div className="flex gap-4"><span className="font-mono text-sm text-nova-violet">0{i + 1}</span><div><h2 className="font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{body}</p></div></div></section>)}</div>
  </main>;
}
