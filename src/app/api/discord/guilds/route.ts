import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAdminSupabase } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });

  const supabase = getAdminSupabase();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const { data, error } = await supabase
    .from('user_discord_guilds')
    .select('discord_guild_id, name, icon, refreshed_at')
    .eq('user_id', user.id)
    .eq('can_manage', true)
    .order('name', { ascending: true });

  if (error) return NextResponse.json({ error: 'Could not load your Discord servers.' }, { status: 500 });
  return NextResponse.json({ guilds: data ?? [] });
}
