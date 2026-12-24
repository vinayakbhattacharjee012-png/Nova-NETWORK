import React from 'react';
import { ContactForm } from '@/components/layout/ContactForm';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-nova-violet">Support</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white">Contact NOVA NETWORK</h1>
        <p className="mt-2 text-sm text-slate-400">
          Have a question, security disclosure, or partnership inquiry? Send us a message below.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
