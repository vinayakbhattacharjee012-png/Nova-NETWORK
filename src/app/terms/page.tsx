import React from 'react';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-white">Terms of Service</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>
      <div className="nova-panel space-y-5 p-6 sm:p-8 text-sm leading-relaxed text-slate-300">
        <section>
          <h2 className="font-display text-base font-semibold text-white">1. Acceptance of Terms</h2>
          <p className="mt-1.5 text-slate-400">
            By accessing or submitting listings to NOVA NETWORK, you agree to comply with these terms
            and Discord&apos;s Terms of Service and Community Guidelines.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">2. Listing Standards</h2>
          <p className="mt-1.5 text-slate-400">
            Submitted servers and bots must accurately represent their purpose. Listings containing
            malware, phishing, scams, illegal content, or impersonation will be rejected or
            permanently suspended.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">3. Voting &amp; Integrity</h2>
          <p className="mt-1.5 text-slate-400">
            Automated voting, vote manipulation, or abusing reviews and reporting endpoints is
            prohibited and may result in listing suspension or account bans.
          </p>
        </section>
        <section>
          <h2 className="font-display text-base font-semibold text-white">4. Moderation Authority</h2>
          <p className="mt-1.5 text-slate-400">
            NOVA NETWORK moderators may approve, reject, verify, unverify, or remove listings at any
            time to protect platform safety and quality. All moderation actions are logged.
          </p>
        </section>
      </div>
    </div>
  );
}
