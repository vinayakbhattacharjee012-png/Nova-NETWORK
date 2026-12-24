export type UserRole = 'user' | 'moderator' | 'admin';
export type ListingStatus = 'pending' | 'approved' | 'rejected' | 'suspended';
export type ListingType = 'server' | 'bot';
export type ReportStatus = 'open' | 'reviewing' | 'resolved' | 'dismissed';
export type AnnouncementSeverity = 'info' | 'feature' | 'warning';

export interface UserProfile {
  id: string;
  discord_id: string;
  username: string;
  global_name: string | null;
  avatar_url: string | null;
  email: string | null;
  bio: string | null;
  website: string | null;
  role: UserRole;
  is_banned: boolean;
  ban_reason: string | null;
  email_notifications: boolean;
  last_login_at: string;
  created_at: string;
  updated_at: string;
}

export interface PublicOwner {
  id: string;
  discord_id: string;
  username: string;
  global_name: string | null;
  avatar_url: string | null;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  kind: 'server' | 'bot' | 'both';
  sort_order: number;
  created_at: string;
}

export interface ServerListing {
  id: string;
  slug: string;
  guild_id: string | null;
  name: string;
  short_description: string;
  description: string;
  icon_url: string | null;
  banner_url: string | null;
  invite_url: string;
  website_url: string | null;
  category_id: string | null;
  category?: Category | null;
  tags: string[];
  member_count: number;
  online_count: number;
  owner_id: string;
  owner?: PublicOwner | null;
  status: ListingStatus;
  is_verified: boolean;
  is_featured: boolean;
  upvote_count: number;
  view_count: number;
  invite_click_count: number;
  review_count: number;
  rating_avg: number;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface BotListing {
  id: string;
  slug: string;
  discord_bot_id: string;
  name: string;
  short_description: string;
  description: string;
  avatar_url: string | null;
  banner_url: string | null;
  invite_url: string;
  website_url: string | null;
  support_server_url: string | null;
  github_url: string | null;
  prefix: string | null;
  category_id: string | null;
  category?: Category | null;
  tags: string[];
  features: string[];
  commands: string[];
  server_count: number;
  owner_id: string;
  owner?: PublicOwner | null;
  status: ListingStatus;
  is_verified: boolean;
  is_featured: boolean;
  upvote_count: number;
  view_count: number;
  invite_click_count: number;
  review_count: number;
  rating_avg: number;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  listing_type: ListingType;
  listing_id: string;
  user_id: string;
  user?: PublicOwner | null;
  rating: number;
  title: string | null;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface ReportItem {
  id: string;
  listing_type: ListingType;
  listing_id: string;
  reporter_id: string | null;
  reporter?: PublicOwner | null;
  reason: string;
  details: string | null;
  status: ReportStatus;
  resolution_note: string | null;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  kind: 'info' | 'success' | 'warning' | 'danger';
  link_url: string | null;
  is_read: boolean;
  created_at: string;
}

export interface AdminLog {
  id: string;
  admin_id: string | null;
  admin?: PublicOwner | null;
  action: string;
  target_type: string;
  target_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface ListingAnalyticPoint {
  date: string;
  views: number;
  invite_clicks: number;
  upvotes: number;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  severity: AnnouncementSeverity;
  link_url: string | null;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlatformStats {
  serversCount: number;
  botsCount: number;
  totalVotes: number;
  totalReviews: number;
  totalMembers: number;
  categoriesCount: number;
  configured: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
