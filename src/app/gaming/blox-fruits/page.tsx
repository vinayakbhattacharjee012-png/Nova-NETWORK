import Link from 'next/link';
import { ArrowLeft, ArrowRight, CalendarDays, Gamepad2, ShieldCheck, Swords, Trophy, Users } from 'lucide-react';
import { getPublicSupabase } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'NOVA Blox Fruits | NOVA NETWORK',
  description: 'The NOVA Blox Fruits division: competitive play, community events and team recruitment.',
};

type Row = { id: string; title: string; description?: string; status?: string; starts_at?: string | null; format?: string; location?: string };

export default async function BloxFruitsPage() {
  const supabase = getPublicSupabase();
  let tournaments: Row[] = [];
  let events: Row[] = [];
  let announcements: Row[] = [];
  let recruitmentOpen = false;

  if (supabase) {
    const { data: division } = await supabase.from('divisions').select('id, recruitment_open').eq('slug', 'blox-fruits').eq('status', 'published').maybeSingle();
    if (division) {
      recruitmentOpen = Boolean(division.recruitment_open);
      const [tournamentResult, eventResult, announcementResult] = await Promise.all([
        supabase.from('tournaments').select('id, title, description, status, starts_at, format').eq('division_id', division.id).in('status', ['registration', 'upcoming', 'ongoing']).order('starts_at', { ascending: true }).limit(4),
        supabase.from('gaming_events').select('id, title, description, starts_at, location, status').eq('division_id', division.id).in('status', ['published', 'completed']).order('starts_at', { ascending: true }).limit(4),
        supabase.from('division_announcements').select('id, title, body').eq('division_id', division.id).eq('is_published', true).order('created_at', { ascending: false }).limit(3),
      ]);
      tournaments = (tournamentResult.data ?? []) as Row[];
      events = (eventResult.data ?? []) as Row[];
      announcements = (announcementResult.data ?? []).map((item) => ({ id: item.id, title: item.title, description: item.body }));
    }
  }

  const formatDate = (value?: string | null) => value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(new Date(value)) + ' UTC' : 'Date to be announced';

  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/gaming" className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white"><ArrowLeft className="h-3.5 w-3.5" /> All gaming divisions</Link>
      <section className="nova-showcase relative overflow-hidden rounded-3xl border border-white/10 p-8 sm:p-12">
        <div className="nova-showcase-glow pointer-events-none absolute inset-0" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-nova-violet/30 bg-nova-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200"><Gamepad2 className="h-3.5 w-3.5" /> NOVA Gaming Division</span>
          <h1 className="mt-5 font-display text-4xl font-bold text-white sm:text-6xl">NOVA <span className="bg-gradient-to-r from-violet-300 to-cyan-200 bg-clip-text text-transparent">Blox Fruits</span></h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">Competitive ambition. Strong community. One international division. Join organized activities, follow team updates and take part in future NOVA events.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className={recruitmentOpen ? 'rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-200' : 'rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300'}>{recruitmentOpen ? 'Recruitment open' : 'Recruitment announcements coming soon'}</span>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nova-purple to-nova-blue px-5 py-3 text-sm font-semibold text-white hover:brightness-110">Contact NOVA <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Swords, title: 'Competitive', copy: 'Structured challenges and organized match play.' },
          { icon: Users, title: 'Community', copy: 'A welcoming space for players to connect.' },
          { icon: Trophy, title: 'Progress', copy: 'Track tournaments, results and division milestones.' },
          { icon: ShieldCheck, title: 'Fair play', copy: 'Clear participation rules and moderated events.' },
        ].map((item) => { const Icon = item.icon; return <div key={item.title} className="nova-panel rounded-2xl p-5"><Icon className="h-5 w-5 text-nova-cyan" /><h2 className="mt-3 font-display font-semibold text-white">{item.title}</h2><p className="mt-1 text-sm leading-6 text-slate-400">{item.copy}</p></div>; })}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="nova-panel rounded-2xl p-6">
          <div className="flex items-center gap-2"><Trophy className="h-4 w-4 text-nova-violet" /><h2 className="font-display text-lg font-bold text-white">Tournaments</h2></div>
          {tournaments.length ? <div className="mt-4 space-y-3">{tournaments.map((item) => <article key={item.id} className="rounded-xl border border-white/10 bg-white/[.025] p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-white">{item.title}</h3><span className="rounded-full bg-nova-violet/15 px-2.5 py-1 text-[10px] font-semibold capitalize text-violet-200">{item.status}</span></div><p className="mt-1 text-xs text-slate-400">{item.format} · {formatDate(item.starts_at)}</p><p className="mt-2 text-sm text-slate-300">{item.description}</p></article>)}</div> : <p className="mt-4 text-sm text-slate-400">No tournaments have been published yet. Official events will appear here when scheduled.</p>}
        </div>
        <div className="nova-panel rounded-2xl p-6">
          <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-nova-cyan" /><h2 className="font-display text-lg font-bold text-white">Division events</h2></div>
          {events.length ? <div className="mt-4 space-y-3">{events.map((item) => <article key={item.id} className="rounded-xl border border-white/10 bg-white/[.025] p-4"><h3 className="text-sm font-semibold text-white">{item.title}</h3><p className="mt-1 text-xs text-slate-400">{item.location} · {formatDate(item.starts_at)}</p><p className="mt-2 text-sm text-slate-300">{item.description}</p></article>)}</div> : <p className="mt-4 text-sm text-slate-400">Community events will be listed here once published.</p>}
        </div>
      </section>

      <section className="nova-panel rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-white">Latest division updates</h2>
        {announcements.length ? <div className="mt-3 grid gap-3 md:grid-cols-3">{announcements.map((item) => <article key={item.id} className="rounded-xl border border-white/10 p-4"><h3 className="text-sm font-semibold text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p></article>)}</div> : <p className="mt-2 text-sm text-slate-400">No division announcements yet. Check back for official NOVA updates.</p>}
      </section>
    </main>
  );
}
