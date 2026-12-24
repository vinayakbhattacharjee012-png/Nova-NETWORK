import { NextRequest, NextResponse } from 'next/server';
import { getBots, getServers } from '@/lib/supabase/queries';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') ?? '';
  const category = req.nextUrl.searchParams.get('category') ?? undefined;
  const sort = (req.nextUrl.searchParams.get('sort') as 'trending' | 'newest' | 'rating') ?? 'trending';

  const [servers, bots] = await Promise.all([
    getServers({ q, category, sort, pageSize: 12 }),
    getBots({ q, category, sort, pageSize: 12 }),
  ]);

  return NextResponse.json({ servers: servers.items, bots: bots.items });
}
