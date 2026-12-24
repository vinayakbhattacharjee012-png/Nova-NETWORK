-- ==============================================================================
-- NOVA NETWORK — Initial Taxonomy Seed
-- Only seeds legitimate category taxonomy. NO fake servers, bots, votes, or stats.
-- ==============================================================================

insert into public.categories (name, slug, description, icon, kind, sort_order) values
  ('Gaming', 'gaming', 'Competitive esports, casual squads, and game-specific hubs.', 'gamepad-2', 'server', 1),
  ('Community', 'community', 'Social hangout spaces, creators, and general discussion.', 'users', 'server', 2),
  ('Technology', 'technology', 'Software engineering, AI, cybersecurity, and hardware.', 'cpu', 'both', 3),
  ('Moderation', 'moderation', 'Auto-mod, anti-raid, logging, and trust & safety tools.', 'shield', 'bot', 4),
  ('Music', 'music', 'High-fidelity audio playback, radio, and DJ bots.', 'music', 'bot', 5),
  ('Utility', 'utility', 'Workflow automation, reminders, tickets, and server utilities.', 'wrench', 'bot', 6),
  ('Economy', 'economy', 'Virtual currencies, leveling, shops, and progression systems.', 'coins', 'bot', 7),
  ('Anime & Art', 'anime-art', 'Animation, illustration, design critiques, and fan clubs.', 'palette', 'both', 8),
  ('Education', 'education', 'Study groups, coding bootcamps, languages, and research.', 'graduation-cap', 'server', 9),
  ('Roleplay', 'roleplay', 'Worldbuilding, tabletop RPGs, and story-driven communities.', 'sparkles', 'both', 10),
  ('AI & Automation', 'ai-automation', 'LLM assistants, image workflows, and smart integrations.', 'bot', 'bot', 11),
  ('Crypto & Finance', 'finance', 'Markets, economics, investing research, and analytics.', 'trending-up', 'both', 12)
on conflict (slug) do nothing;
