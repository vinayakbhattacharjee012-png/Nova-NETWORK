import React from 'react';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>
      <div className="nova-panel space-y-5 p-6 sm:p-8 text-sm leading-relaxed text-slate-300">
        <section>
          <h2 className="font-display text-base font-semibold text-white">1. Data We Collect</h2>
          <p className="mt-1.5 text-slate-400">
            When you sign in via Discord OAuth2, we store your Discord user ID, username, global
            display name, avatar URL, and email address (when provided) strictly to authenticate your
            account and associate ownership with your listings.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">2. How We Protect Data</h2>
          <p className="mt-1.5 text-slate-400">
            Discord OAuth2 secrets and database service keys are never exposed to the browser.
            Sessions are stored in HTTP-only HMAC-signed cookies, and Supabase Row Level Security
            protects direct table access.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">3. Analytics &amp; Logs</h2>
          <p className="mt-1.5 text-slate-400">
            We record aggregated daily metrics (views, invite clicks, upvotes) for listing owners
            and immutable administrative audit logs for platform security.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">4. Account &amp; Data Deletion</h2>
          <p className="mt-1.5 text-slate-400">
            You may delete your own listings at any time from your dashboard. For full account data
            removal requests, reach out through the Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
