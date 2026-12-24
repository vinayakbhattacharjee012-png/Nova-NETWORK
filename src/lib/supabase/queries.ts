import { getAdminSupabase, getPublicSupabase } from '@/lib/supabase/server';
import { escapeSearchPattern } from '@/lib/security';
import { isSupabaseConfigured } from '@/lib/env';
import type {
  Announcement,
  BotListing,
  Category,
  PaginatedResult,
  PlatformStats,
  Review,
  ServerListing,
} from '@/types/database';

function getReadClient() {
  return getAdminSupabase() ?? getPublicSupabase();
}

export interface ListingFilterParams {
  q?: string;
  category?: string;
  tag?: string;
  sort?: 'trending' | 'newest' | 'rating' | 'members' | 'servers';
  verified?: boolean;
  featured?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * Fetch real platform statistics from Supabase.
 * Never returns fabricated/fake numbers.
 */
export async function getPlatformStats(): Promise<PlatformStats> {
  const configured = isSupabaseConfigured();
  const supabase = getReadClient();
  if (!supabase) {
    return {
      serversCount: 0,
      botsCount: 0,
      totalVotes: 0,
      totalReviews: 0,
      totalMembers: 0,
      categoriesCount: 0,
      configured,
    };
  }

  try {
    const [serversRes, botsRes, categoriesRes, serverAgg, botAgg] = await Promise.all([
      supabase.from('servers').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
      supabase.from('bots').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
      supabase.from('categories').select('id', { count: 'exact', head: true }),
      supabase.from('servers').select('upvote_count, review_count, member_count').eq('status', 'approved'),
      supabase.from('bots').select('upvote_count, review_count').eq('status', 'approved'),
    ]);

    const serverRows = serverAgg.data ?? [];
    const botRows = botAgg.data ?? [];

    const totalVotes =
      serverRows.reduce((sum, r) => sum + (r.upvote_count ?? 0), 0) +
      botRows.reduce((sum, r) => sum + (r.upvote_count ?? 0), 0);
    const totalReviews =
      serverRows.reduce((sum, r) => sum + (r.review_count ?? 0), 0) +
      botRows.reduce((sum, r) => sum + (r.review_count ?? 0), 0);
    const totalMembers = serverRows.reduce((sum, r) => sum + (r.member_count ?? 0), 0);

    return {
      serversCount: serversRes.count ?? 0,
      botsCount: botsRes.count ?? 0,
      totalVotes,
      totalReviews,
      totalMembers,
      categoriesCount: categoriesRes.count ?? 0,
      configured,
    };
  } catch {
    return {
      serversCount: 0,
      botsCount: 0,
      totalVotes: 0,
      totalReviews: 0,
      totalMembers: 0,
      categoriesCount: 0,
      configured,
    };
  }
}

export async function getCategories(): Promise<Category[]> {
  const supabase = getReadClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });
  return (data as Category[]) ?? [];
}

export async function getActiveAnnouncements(): Promise<Announcement[]> {
  const supabase = getReadClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('announcements')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(3);
  return (data as Announcement[]) ?? [];
}

export async function getServers(
  params: ListingFilterParams = {}
): Promise<PaginatedResult<ServerListing>> {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(48, Math.max(1, params.pageSize ?? 12));
  const empty: PaginatedResult<ServerListing> = {
    items: [],
    total: 0,
    page,
    pageSize,
    totalPages: 0,
  };

  const supabase = getReadClient();
  if (!supabase) return empty;

  let categoryId: string | null = null;
  if (params.category) {
    const { data: cat } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', params.category)
      .maybeSingle();
    if (!cat) return empty;
    categoryId = cat.id;
  }

  let query = supabase
    .from('servers')
    .select('*, category:categories(*)', { count: 'exact' })
    .eq('status', 'approved');

  if (categoryId) query = query.eq('category_id', categoryId);
  if (params.verified) query = query.eq('is_verified', true);
  if (params.featured) query = query.eq('is_featured', true);
  if (params.tag) query = query.contains('tags', [params.tag.toLowerCase()]);
  if (params.q) {
    const escaped = escapeSearchPattern(params.q);
    if (escaped) {
      query = query.or(
        `name.ilike.%${escaped}%,short_description.ilike.%${escaped}%,description.ilike.%${escaped}%`
      );
    }
  }

  switch (params.sort) {
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    case 'rating':
      query = query.order('rating_avg', { ascending: false }).order('review_count', { ascending: false });
      break;
    case 'members':
      query = query.order('member_count', { ascending: false });
      break;
    case 'trending':
    default:
      query = query.order('is_featured', { ascending: false }).order('upvote_count', { ascending: false }).order('created_at', { ascending: false });
      break;
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const { data, count, error } = await query.range(from, to);
  if (error || !data) return empty;

  const total = count ?? 0;
  return {
    items: data as ServerListing[],
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getBots(
  params: ListingFilterParams = {}
): Promise<PaginatedResult<BotListing>> {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(48, Math.max(1, params.pageSize ?? 12));
  const empty: PaginatedResult<BotListing> = {
    items: [],
    total: 0,
    page,
    pageSize,
    totalPages: 0,
  };

  const supabase = getReadClient();
  if (!supabase) return empty;

  let categoryId: string | null = null;
  if (params.category) {
    const { data: cat } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', params.category)
      .maybeSingle();
    if (!cat) return empty;
    categoryId = cat.id;
  }

  let query = supabase
    .from('bots')
    .select('*, category:categories(*)', { count: 'exact' })
    .eq('status', 'approved');

  if (categoryId) query = query.eq('category_id', categoryId);
  if (params.verified) query = query.eq('is_verified', true);
  if (params.featured) query = query.eq('is_featured', true);
  if (params.tag) query = query.contains('tags', [params.tag.toLowerCase()]);
  if (params.q) {
    const escaped = escapeSearchPattern(params.q);
    if (escaped) {
      query = query.or(
        `name.ilike.%${escaped}%,short_description.ilike.%${escaped}%,description.ilike.%${escaped}%`
      );
    }
  }

  switch (params.sort) {
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    case 'rating':
      query = query.order('rating_avg', { ascending: false }).order('review_count', { ascending: false });
      break;
    case 'servers':
      query = query.order('server_count', { ascending: false });
      break;
    case 'trending':
    default:
      query = query.order('is_featured', { ascending: false }).order('upvote_count', { ascending: false }).order('created_at', { ascending: false });
      break;
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const { data, count, error } = await query.range(from, to);
  if (error || !data) return empty;

  const total = count ?? 0;
  return {
    items: data as BotListing[],
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getServerBySlug(slug: string): Promise<ServerListing | null> {
  const supabase = getAdminSupabase() ?? getPublicSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from('servers')
    .select('*, category:categories(*), owner:users(id, discord_id, username, global_name, avatar_url, role)')
    .eq('slug', slug)
    .maybeSingle();

  return (data as ServerListing) ?? null;
}

export async function getBotBySlug(slug: string): Promise<BotListing | null> {
  const supabase = getAdminSupabase() ?? getPublicSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from('bots')
    .select('*, category:categories(*), owner:users(id, discord_id, username, global_name, avatar_url, role)')
    .eq('slug', slug)
    .maybeSingle();

  return (data as BotListing) ?? null;
}

export async function getReviewsForListing(
  listingType: 'server' | 'bot',
  listingId: string
): Promise<Review[]> {
  const supabase = getAdminSupabase() ?? getPublicSupabase();
  if (!supabase) return [];

  const { data } = await supabase
    .from('reviews')
    .select('*, user:users(id, discord_id, username, global_name, avatar_url, role)')
    .eq('listing_type', listingType)
    .eq('listing_id', listingId)
    .order('created_at', { ascending: false })
    .limit(50);

  return (data as Review[]) ?? [];
}
