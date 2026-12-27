# WOMATE Canopy 03.004 — API security baseline audit (2026-12-27)

**Scope:** Read-only review of connected GitHub main and live Supabase project `bwnwhsvssgponrzvwlpt`. No production mutations, destructive probes, mail or invitations. **Status: BASELINE COMPLETED; SECURITY ASSURANCE OPEN.**

## Results
| Area | Evidence | Assessment |
|---|---|---|
| Public table RLS | SQL enumerated public tables with SELECT grants to anon/authenticated and RLS disabled; returned 0. | PASS for this specific check, not proof of policy correctness. |
| RPC inventory | 508 public functions; 458 SECURITY DEFINER; 41 of those executable by anon; 388 executable by authenticated (privilege inheritance included). | REVIEW REQUIRED: privileges alone do not prove unauthorized access. |
| Anonymous privileged RPC examples | `canopy_issue_certificate` checks `canopy_staff()`; `canopy_staff()` checks profile role and `auth.uid()`. `canopy_ensure_learner_enrollment` is a no-op. `canopy_refresh_learning_automation` updates records constrained by `canopy_is_manager(auth.uid()) OR s.user_id=auth.uid()`. | Sampled internal guards found; 41 require full individual review. |
| Meeting report mail | GitHub `supabase/functions/womate-meeting-report-mail/index.ts` verifies bearer via Supabase Auth, requires 1–20 recipients and explicit confirmation; delegates claims to RPC. | PARTIAL PASS static; approval persistence, exact recipient binding, rate limit and real execution not independently verified. |
| Meeting calendar management | `supabase/functions/womate-meeting-calendar-manage/index.ts` verifies bearer, checks Google OAuth calendar scope and delegates DB operations to RPC. | PARTIAL PASS static; role enforcement and idempotency need deeper review. |
| Vercel engagement API | `api/engagement.js` checks Origin (when supplied), caps serialized body at 5000 chars, validates some field lengths, authenticates course feedback with Supabase Auth and checks course completion. | PARTIAL PASS; Origin is not authentication; review public endpoints for abuse controls. |
| PDF proxy | `api/publication-pdf.js` caps downloaded PDF at 16 MiB and checks PDF magic prefix. | PARTIAL PASS; source allowlisting and abuse limits need separate review. |
| Security Advisor | Queried; large findings set includes informational RLS-enabled/no-policy entries; not individually adjudicated. | TRIAGE OPEN. |

## Prioritized remediation backlog
**P0 / Review now:** Individually classify all 41 anon-executable SECURITY DEFINER functions by intended public exposure, privilege, input validation, throttling, token checks and row-level authorization. In particular review state-changing public collaboration, admissions, consent, finance and certificate flows. Do not blindly revoke intended public APIs.

**P1 / Review next:** Review 388 authenticated-executable privileged functions for role/ownership checks; inspect server-side meeting report recipient approval, idempotency, calendar partial failure and Google account isolation; inspect all Vercel API endpoints and Edge Functions for request-size, auth and rate controls.

**P1 / Validate:** Use isolated test identities and staging to exercise negative auth, wrong-role, wrong-cohort, malformed inputs, replay and throttling without touching production learner data.

**P2 / Hygiene:** Triage Supabase security advisor findings and historical QA records; reconcile source/deployed function revisions and verify rate limiting by implementation, not assumptions.

## Decision
This is a completed **read-only technical baseline**, not a completed security release. No exploit was demonstrated and no live security policy was changed. Next checkpoint: **03.004.02 — privileged RPC classification and safe remediation plan**, technical-only. Owner manual QA not required.
