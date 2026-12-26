import Link from 'next/link';
import { ArrowRight, Gamepad2, ShieldCheck, Trophy, Users, Zap } from 'lucide-react';
import { getPublicSupabase } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Gaming Divisions | NOVA NETWORK',
  description: 'Explore NOVA NETWORK gaming communities, competitive divisions and esports programmes.',
};

type Division = {
  id: string;
  slug: string;
  name: string;
  focus: string;
  description: string;
  recruitment_open: boolean;
  games?: { name: string; slug: string } | null;
};

export default async function GamingPage() {
  const supabase = getPublicSupabase();
  let divisions: Division[] = [];
  if (supabase) {
    const { data } = await supabase
      .from('divisions')
      .select('id, slug, name, focus, description, recruitment_open, games(name, slug)')
      .eq('status', 'published')
      .order('created_at', { ascending: true });
    divisions = (data ?? []) as unknown as Division[];
  }

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <section className="nova-showcase relative overflow-hidden rounded-3xl border border-white/10 p-8 sm:p-12">
        <div className="nova-showcase-glow pointer-events-none absolute inset-0" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-nova-violet/30 bg-nova-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
            <Gamepad2 className="h-3.5 w-3.5" /> NOVA Gaming
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Find your division.<br />
            <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent">Compete beyond limits.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
            A growing home for competitive teams, organized events and game communities.
            Explore a division, meet its players and follow its competitive journey.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/gaming/blox-fruits" className="nova-button-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white">
              Explore Blox Fruits <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="inline-flex items-center rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/5">
              About NOVA
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nova-violet">The ecosystem</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">Gaming divisions</h2>
          <p className="mt-2 text-sm text-slate-400">Published divisions appear here when enabled by NOVA administrators.</p>
        </div>
        {divisions.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <Link key={division.id} href={division.slug === 'blox-fruits' ? '/gaming/blox-fruits' : `/gaming/${division.slug}`} className="nova-feature-card group rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-nova-violet/15 p-2 text-nova-violet"><Gamepad2 className="h-5 w-5" /></span>
                  {division.recruitment_open && <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">Recruiting</span>}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{division.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-nova-cyan">{division.focus}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{division.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-violet-200 group-hover:gap-3">Explore division <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="nova-panel rounded-2xl p-6">
            <p className="text-sm font-semibold text-white">The first division is being prepared.</p>
            <p className="mt-1 text-sm text-slate-400">NOVA Blox Fruits is the launch division. Apply the gaming migration and publish its records to activate live division data.</p>
            <Link href="/gaming/blox-fruits" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-nova-violet">Preview NOVA Blox Fruits <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Trophy, title: 'Competitive play', copy: 'Organized brackets, match records and transparent results.' },
          { icon: Users, title: 'Community first', copy: 'Player profiles, team identity and community events.' },
          { icon: ShieldCheck, title: 'Fair participation', copy: 'Clear rules, moderated registrations and accountable administration.' },
        ].map((item) => {
          const Icon = item.icon;
          return <div key={item.title} className="nova-panel rounded-2xl p-5"><Icon className="h-5 w-5 text-nova-cyan" /><h3 className="mt-3 font-display font-semibold text-white">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{item.copy}</p></div>;
        })}
      </section>
    </main>
  );
}
