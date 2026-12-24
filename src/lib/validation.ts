import { z } from 'zod';

const safeHttpUrl = z
  .string()
  .trim()
  .url('Please enter a valid URL')
  .refine((val) => val.startsWith('https://') || val.startsWith('http://'), {
    message: 'URL must start with https:// or http://',
  });

const optionalUrl = z
  .union([safeHttpUrl, z.literal(''), z.null(), z.undefined()])
  .transform((val) => (val ? val : null));

const discordInviteUrl = z
  .string()
  .trim()
  .url('Please enter a valid Discord invite URL')
  .refine(
    (val) =>
      /^https:\/\/(discord\.gg|discord\.com\/invite|discordapp\.com\/invite)\/[a-zA-Z0-9-]+$/i.test(
        val
      ),
    {
      message: 'Invite URL must be a valid https://discord.gg/... or https://discord.com/invite/... link',
    }
  );

const botInviteUrl = z
  .string()
  .trim()
  .url('Please enter a valid Discord bot invite URL')
  .refine(
    (val) =>
      /^https:\/\/(discord\.com|discordapp\.com)\/(api\/)?oauth2\/authorize/i.test(val) ||
      /^https:\/\/discord\.com\/discovery/i.test(val),
    {
      message: 'Invite link must be a valid Discord OAuth2 authorize URL',
    }
  );

export const serverSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  guild_id: z
    .string()
    .trim()
    .regex(/^[0-9]{17,20}$/, 'Discord Server ID must be 17-20 digits')
    .optional()
    .or(z.literal(''))
    .transform((v) => v || null),
  short_description: z
    .string()
    .trim()
    .min(10, 'Short description must be at least 10 characters')
    .max(200),
  description: z
    .string()
    .trim()
    .min(20, 'Description must be at least 20 characters')
    .max(5000),
  invite_url: discordInviteUrl,
  icon_url: optionalUrl,
  banner_url: optionalUrl,
  website_url: optionalUrl,
  category_id: z.string().uuid('Please choose a valid category'),
  tags: z.array(z.string().trim().min(1).max(24)).max(10).default([]),
  member_count: z.coerce.number().int().min(0).max(5_000_000).default(0),
  online_count: z.coerce.number().int().min(0).max(5_000_000).default(0),
});

export const serverUpdateSchema = serverSubmissionSchema.partial();

export const botSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  discord_bot_id: z
    .string()
    .trim()
    .regex(/^[0-9]{17,20}$/, 'Discord Bot ID must be 17-20 digits'),
  short_description: z
    .string()
    .trim()
    .min(10, 'Short description must be at least 10 characters')
    .max(200),
  description: z
    .string()
    .trim()
    .min(20, 'Description must be at least 20 characters')
    .max(5000),
  invite_url: botInviteUrl,
  avatar_url: optionalUrl,
  banner_url: optionalUrl,
  website_url: optionalUrl,
  support_server_url: optionalUrl,
  github_url: optionalUrl,
  prefix: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal(''))
    .transform((v) => v || null),
  category_id: z.string().uuid('Please choose a valid category'),
  tags: z.array(z.string().trim().min(1).max(24)).max(10).default([]),
  features: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
  commands: z.array(z.string().trim().min(1).max(40)).max(40).default([]),
  server_count: z.coerce.number().int().min(0).max(50_000_000).default(0),
});

export const botUpdateSchema = botSubmissionSchema.partial();

export const reviewSchema = z.object({
  listing_type: z.enum(['server', 'bot']),
  listing_id: z.string().uuid(),
  rating: z.coerce.number().int().min(1).max(5),
  title: z
    .string()
    .trim()
    .max(120)
    .optional()
    .or(z.literal(''))
    .transform((v) => v || null),
  content: z
    .string()
    .trim()
    .min(10, 'Review must be at least 10 characters')
    .max(2000),
});

export const reportSchema = z.object({
  listing_type: z.enum(['server', 'bot']),
  listing_id: z.string().uuid(),
  reason: z.string().trim().min(3, 'Please choose a reason').max(120),
  details: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .or(z.literal(''))
    .transform((v) => v || null),
});

export const voteSchema = z.object({
  listing_type: z.enum(['server', 'bot']),
  listing_id: z.string().uuid(),
});

export const profileUpdateSchema = z.object({
  bio: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal(''))
    .transform((v) => v || null),
  website: optionalUrl,
  email_notifications: z.boolean().optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  topic: z.string().trim().min(2, 'Please select a topic').max(120),
  message: z
    .string()
    .trim()
    .min(15, 'Message must be at least 15 characters')
    .max(3000),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(50),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(240).default(''),
  icon: z.string().trim().min(1).max(40).default('compass'),
  kind: z.enum(['server', 'bot', 'both']).default('both'),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(3).max(140),
  message: z.string().trim().min(5).max(500),
  severity: z.enum(['info', 'feature', 'warning']).default('info'),
  link_url: optionalUrl,
  is_active: z.boolean().default(true),
});

export const adminModerationSchema = z.object({
  listing_type: z.enum(['server', 'bot']),
  listing_id: z.string().uuid(),
  action: z.enum(['approve', 'reject', 'suspend', 'verify', 'unverify', 'feature', 'unfeature', 'delete']),
  reason: z.string().trim().max(500).optional(),
});
