# NOVA NETWORK

Premium Discord ecosystem and discovery platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase PostgreSQL**, and **Discord OAuth2**.

This repository (`vinayakbhattacharjee012-png/Nova-NETWORK`) is completely separate from `ECLIPSE-WEBSITE.`.

## Architecture Overview

- **Public Discovery Website (15 pages)**: Home, Explore Servers, Explore Bots, Server Details, Bot Details, Submit Server, Submit Bot, Leaderboard, Categories, Search Results, About NOVA, Terms of Service, Privacy Policy, Contact, and 404.
- **User Dashboard**: Overview, My Servers, My Bots, Submit Listing, Analytics (Recharts), Notifications, Profile Settings, and Account Security.
- **Admin Control Center**: Strictly RBAC-protected overview, Submission approval queue, Manage Listings, Reports queue, Categories, Users, Platform Announcements, and immutable Audit Logs.
- **Supabase PostgreSQL Schema** ([`supabase/schema.sql`](supabase/schema.sql)): `users`, `categories`, `servers`, `bots`, `reviews`, `votes`, `reports`, `notifications`, `admin_logs`, `listing_analytics`, `announcements`, and `contact_messages` with indexes, triggers, and Row Level Security.
- **Security Controls**: HMAC-SHA256 HTTP-only session cookies, Discord OAuth state validation, server-side role/ownership verification, Zod payload validation, HTML sanitization, origin checks, duplicate submission protection, and sliding-window rate limiting.
- **Discord Server Authorization**: OAuth requests `identify`, `email`, and `guilds`; NOVA caches only guilds where the signed-in user is owner or has Manage Server/Administrator permission. Server submissions are checked against this server-side cache before insertion. Discord access tokens are not stored or exposed to the browser.
- **Creator Help Pages**: How It Works, Listing Guidelines, and FAQ.
- **Zero Fake Data**: All platform statistics, counts, and rankings query live Supabase records and display honest empty states when unconfigured.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and supply your real Supabase and Discord OAuth2 credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Run [`supabase/schema.sql`](supabase/schema.sql) and [`supabase/seed.sql`](supabase/seed.sql) in your Supabase SQL Editor.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. In the Discord Developer Portal, add your production callback URL (`https://YOUR_DOMAIN/api/auth/callback`) to the OAuth2 Redirects list. Configure `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `DISCORD_REDIRECT_URI`, `NEXT_PUBLIC_APP_URL`, `SESSION_SECRET`, and the Supabase variables once in your hosting provider's server-side environment settings. Visitors never enter or manage these secrets.
6. Deploy to your hosting provider. Keep all secrets server-side; never prefix them with `NEXT_PUBLIC_`.

## Commands

- `npm run dev` — Start local dev server
- `npm run typecheck` — Run strict TypeScript checking
- `npm run build` — Create production Next.js build
- `npm run lint` — Run ESLint
