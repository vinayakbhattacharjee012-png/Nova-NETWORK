# NOVA Gaming & Esports Foundation

This change adds the first gaming division layer alongside the existing Discord discovery platform. It is additive and does not replace the existing servers, bots, OAuth, creator dashboards, or moderation workflows.

## New routes

- `/gaming` — published gaming divisions.
- `/gaming/blox-fruits` — NOVA's launch division, with live tournament, event, and announcement sections.

The global navigation, footer, and homepage now link to the gaming hub.

## Supabase migration

Apply this migration in the Supabase SQL Editor or through the project's normal migration workflow:

`supabase/migrations/20261226_gaming_esports_foundation.sql`

It creates the following tables if they do not already exist:

- `games`, `divisions`
- `teams`, `team_members`
- `tournaments`, `tournament_entries`, `tournament_matches`
- `gaming_events`, `division_announcements`

The migration adds indexes, enables Row Level Security, and grants public read access only to published division content and visible tournament/event records. It does not add public write policies. Administrative writes must go through trusted server-side code using the existing server-only Supabase admin client.

The migration seeds the Blox Fruits game and division using `ON CONFLICT DO NOTHING`; existing administrator edits are not overwritten.

## Important implementation boundaries

- No fake player counts, teams, match results, tournament entries, or analytics are generated.
- Recruitment is closed by default until NOVA administrators explicitly open it.
- Tournament registration and administrative CRUD are not exposed as public forms in this first foundation change; those require authenticated server actions/API routes with explicit role checks and audit logging.
- Do not expose the Supabase service-role key to browser code.
- Apply the migration before expecting live division records to load. Before production, verify the migration against a Supabase staging project and run the repository's typecheck/build scripts.

## Verification checklist

1. Apply the migration to a non-production/staging Supabase project first.
2. Confirm `games` contains the `blox-fruits` row and `divisions` contains `blox-fruits`.
3. Visit `/gaming` and `/gaming/blox-fruits`.
4. Confirm anonymous users can read published content but cannot insert/update/delete records.
5. Test all existing Discord OAuth, directory submission, creator dashboard, and moderation workflows.
6. Run `npm run typecheck` and `npm run build`.
