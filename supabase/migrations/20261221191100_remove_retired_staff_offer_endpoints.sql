-- Remove retired separate staff offer endpoints; retain historical offer records.
DROP FUNCTION IF EXISTS public.womate_asia_team_issue_offer(uuid,text);
DROP FUNCTION IF EXISTS public.womate_asia_team_view_offer(text);
DROP FUNCTION IF EXISTS public.womate_asia_team_accept_offer(text,boolean);
DROP FUNCTION IF EXISTS public.womate_asia_team_decline_offer(text);
