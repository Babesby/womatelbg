# WOMATE Courses — Admin private-schema incident: approved correction and evidence

Date: 2026-12-30. Status: **database correction applied; SQL role tests passed; browser acceptance pending**.

## Owner authorisation
Owner explicitly approved a narrowly scoped public Admin Courses wrapper correction with admin/non-admin verification, no broad private schema grants and no cohort changes. The authoritative `docs/WOMATE-ACTIVE-MANUAL-QA.md` remains unchanged; 05.001 remains active.

## Root cause
`public.womate_course_admin_workspace(text,text,text,text,uuid,date,date,integer)` was a `SECURITY INVOKER` SQL wrapper calling `private.womate_course_admin_workspace`. The authenticated role did not have `USAGE` on the private schema. The private function already enforced `public.canopy_is_womate_admin(auth.uid())`.

## Applied database migration
Supabase project WOMATE; migration `fix_courses_admin_private_schema_wrapper_20261230` applied successfully. The existing public wrapper was replaced with a `SECURITY DEFINER` PL/pgSQL wrapper, owned by `postgres`, with `SET search_path = ''`, an explicit `auth.uid()` + `public.canopy_is_womate_admin(auth.uid())` guard before the private call. Execute privileges: `postgres` and `authenticated` only; `anon` and `PUBLIC` revoked. No `private` schema USAGE grants made.

## Read-only verification (2026-12-30)
- Public wrapper: `prosecdef=true`; owner `postgres`; `authenticated` EXECUTE=true; `anon` EXECUTE=false.
- `private` schema USAGE: `authenticated=false`, `anon=false`.
- Simulated authenticated non-admin JWT (random non-existent UUID): call denied by `WOMATE Admin only` guard in a rolled-back SQL transaction.
- Simulated authenticated admin JWT, using the existing admin profile without returning identity: `overview` returned JSON object.
- Same admin simulation: `applications`, `proposals`, `catalog`, `masterclasses`, `assessments`, `learners`, `certificates`, `reports`, `settings` all returned JSON objects.
- SQL tests are not browser/session acceptance tests. No learner data changed.

## Remaining gates
1. Owner signs in as admin and confirms `/canopy/manage/courses` loads without private-schema error and each section displays safely on desktop/mobile.
2. Verify unauthorised access using a consented non-admin browser account.
3. Verify no regressions to protected Africa 2026, Africa 2027 and Asia 2027 workflows.
4. Keep Courses PR #31 draft until separate explicit release decision after acceptance; frontend feature branch not yet merged to `main`.

## Rollback
Recreate the prior public SQL `SECURITY INVOKER` wrapper only after owner approval; it will restore the original permission failure. Do not alter the private implementation or private schema grants.
