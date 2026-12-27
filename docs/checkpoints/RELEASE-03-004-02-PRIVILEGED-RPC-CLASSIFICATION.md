# WOMATE Canopy 03.004.02 — Anonymous-executable privileged RPC classification

Date: 2026-12-27. Project: `bwnwhsvssgponrzvwlpt`. **Read-only audit; no production grants or function bodies changed.**

## Method and limitations
Queried `pg_proc` and `has_function_privilege('anon',oid,'EXECUTE')` for `public` `SECURITY DEFINER` functions, examined all 41 definitions with static pattern indicators (auth identity, tokens, validation, rate-limit terms) and manually read selected high-impact implementations. Static indicators are **not security test passes**: indirect helpers, private inner functions, JWT enforcement, abuse controls and runtime access remain to be verified. No anonymous RPC calls or production writes were made.

## Complete inventory (41)
### Authenticated user workflows exposed to anon (9)
- `canopy_apply_womate_opportunity`
- `canopy_issue_certificate`
- `canopy_mission_priority_points`
- `canopy_refresh_learning_automation`
- `canopy_request_funding_support`
- `canopy_staff`
- `canopy_submit_weekly_assignment`
- `womate_accept_rollover_2027`
- `womate_my_rollover_offer`

### Legacy no-op (1)
- `canopy_ensure_learner_enrollment`

### Public token-gated collaboration and finance (8)
- `canopy_finance_public_closeout`
- `canopy_finance_public_invoice`
- `canopy_public_collaboration_send_message`
- `canopy_public_collaboration_thread`
- `canopy_public_collaboration_verification_status`
- `canopy_public_facilitation_terms`
- `canopy_visitor_report_collaboration`
- `canopy_visitor_submit_organisation_review`

### Public discovery and catalog (10)
- `canopy_public_talent_directory`
- `canopy_public_talent_filter_options`
- `canopy_public_talent_profile`
- `womate_2027_public_selected_directory`
- `womate_asia_team_recruitment_state`
- `womate_course_public_catalog`
- `womate_public_c2_achievement`
- `womate_public_cohort_admissions_state`
- `womate_public_impact_stats`
- `womate_public_selected_directory`

### Public submission and status (13)
- `canopy_public_submit_collaboration_request`
- `womate_2027_public_selection_consent_status`
- `womate_2027_set_public_selection_consent`
- `womate_accept_cohort_offer`
- `womate_application_receipt`
- `womate_asia_submit_interest_2027`
- `womate_asia_team_apply_public`
- `womate_public_application_status`
- `womate_reveal_selection_scratch`
- `womate_submit_cohort_application_v2`
- `womate_verify_certificate`
- `womate_verify_certificate_2027`
- `womate_verify_selected_card`

## Per-category disposition
| Category | Auth / authorization | Validation | Rate limiting | Decision |
|---|---|---|---|---|
| Authenticated user workflows exposed to anon (9) | Some check `auth.uid()` / staff / ownership; cannot infer all safe. | Mixed; some URL/length/ownership checks. | Not uniformly evident. | **Priority 1** inspect all body-level and delegated guards; consider revoking anon only after caller dependency audit. |
| Legacy no-op (1) | `canopy_ensure_learner_enrollment` body only returns. | N/A | N/A | Low impact; remove privilege only after checking clients and migration history. |
| Token-gated collaboration and finance (8) | Token hash checks visible in sampled finance function; verify each. | Some token and message checks. | Collaboration send has interval-related controls; others vary. | **Priority 1** validate token entropy, constant-time behavior where applicable, expiry/replay and ownership. |
| Public discovery and catalog (10) | Intended anonymous reads likely; verify no private fields. | Filtering/limits vary. | No explicit rate control in most sampled definitions. | **Priority 2** privacy projection and pagination/abuse controls. |
| Public submission and status (13) | Email/reference, code, receipt token or public form; some delegate to private functions. | Several validate fields. | Some checks, not universal. | **Priority 1** rate-limit and enumeration review, especially admissions and consent. |

## Manually confirmed examples
- `canopy_public_submit_collaboration_request`: validates name/email/message, enforces requester-email 3/hour and 8/day, suppresses recent duplicate pending requests, hashes random 32-byte access token. Per-email throttling alone does not protect against rotating addresses.
- `womate_asia_submit_interest_2027`: consent, email, country and length validation; duplicate email returns success within 24 hours; **no general IP/identity request-rate limit visible in body**.
- `womate_application_receipt`: Asia submit/edit path validates a 64-hex token and delegates to `private.womate_asia_application_rate_check`; other scopes call inner function directly, requiring review.
- `womate_public_application_status`: uses matching application reference and email, returns limited status fields; no explicit throttling in body.
- `canopy_finance_public_closeout`: hashes supplied token with SHA-256 and matches a stored token hash before returning limited closeout status.
- `canopy_issue_certificate`: staff check via `canopy_staff()`; validates URL prefix. Anonymous execute grant exists, but absent `auth.uid()` should fail staff check.
- `canopy_ensure_learner_enrollment`: no-op.
- `canopy_refresh_learning_automation`: updates submissions limited by manager or current-user identity; requires closer review for privilege and load implications.
- `womate_submit_cohort_application_v2`: blocks Asia cohort and delegates other validation to private helper; cannot conclude safe without inspecting helper.

## Safe remediation decision
**No unconditional production privilege revocation or function rewrite is justified from this evidence alone.** Some anonymous RPCs are legitimate public application, directory, verification and token-based workflows. Revoking their privileges without dependency checks would break admissions, collaboration and public verification. Implement safe changes only after testing on isolated environment and inspecting caller usage.

## Next checkpoint: 03.004.03
1. Trace the 41 RPCs to frontend/Edge Function callers and private delegated helpers.
2. Review the 9 authenticated-purpose functions for actual anonymous denial and scope checks, with non-destructive staging tests.
3. Review public status and submission flows for enumeration, bounded inputs, rate limits, and safe generic errors.
4. Produce migration/rollback proposal for proven unnecessary grants or missing controls; test before deployment.
5. Triage Supabase advisor findings and keep master `03.004` open until verification.

**No owner manual QA required for this technical review.**
