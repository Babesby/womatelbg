# Asia application anti-abuse — PREVIEW ONLY (25 Dec 2026)

Scope: SHE LEADS ASIA 2027 participant application. Team recruitment, Africa, other cohorts, and QA status are unchanged. The existing 24-hour window starts on form start and ends earlier if the application is reviewed, as the owner accepted.

## What is staged

- The centered receipt CSS is already present on this branch.
- The browser receipt remains the same across refreshes, reusing stored tokens. If Asia site storage is unavailable, show a clear error rather than silently issue an unretained token.
- The database already has a unique active application index on normalized email/cohort. No duplicate records are deleted, no index change is necessary.
- The staged operation adds a per-receipt 8 submission/edit attempts per fixed ten-minute bucket and a protective 5,000-attempt global ceiling per ten minutes. These are initial review thresholds, not capacity guarantees. Existing successful duplicate requests are still caught by the original receipt/unique-index logic.
- It counts unverified email and request network signals in keyed, time-bucketed hashes only: no raw IP, email or receipt token in telemetry. These are advisory; neither shared IP nor an unverified email signal blocks submission. The header can be spoofed or absent. No fingerprinting. Counts older than 48 hours are pruned during active submissions; schedule dedicated cleanup if needed.
- The old legacy public learner submission endpoint rejects Asia calls; the internal receipt uses a private implementation; its existing non-Asia call signature is preserved. Current status/start, edit/receipt, programme gates and non-Asia pathways retain existing logic.
- Controlled application errors return JSON so the rate counter is retained even when the application is rejected. The frontend handles this new result.

## Mandatory email verification: HOLD

Do not enable an email challenge yet. Existing WOMATE operational documentation caps its admissions Gmail worker at 200 emails per rolling 24 hours, and the programme anticipates up to 1,000 applicants. Supabase Auth's default email provider has a shared low quota and custom SMTP is required for production external recipients. Supabase Auth passwordless signup may create Auth users before admission, which must not be introduced as an unintended workflow. Confirm a production transactional sender/SMTP or an approved separate email verification service with sufficient capacity and an account-free challenge design. Do not send verification emails from the staff recruitment flow; prior owner approval retired those messages.

## Required before any production change

1. Use an isolated test database / development branch. There was no available Supabase branch or local PostgreSQL/CLI in the current session. The SQL operation is deliberately not an active migration and has not been applied.
2. Confirm exact original function definitions and grants still match those used on 25 Dec 2026. Review all legacy API consumers; check direct v2 Asia denied and other cohorts unchanged. Backup function definitions, grants and database before release; restore the original definitions/grants if rollback is needed. Retain all application records.
3. Test 8 allowed attempts plus the ninth limit; concurrent requests; valid and invalid requests; normalized email duplicates; original token restoration; cleared storage; second browser; shared network (no IP block), malformed/absent IP header; expired/reviewed edits and existing saved receipts; status/Africa/team/instructor routes. Test test-only fixtures with mail disabled. Verify privacy/grants/RLS and telemetry retention.
4. Read-only administrator review of advisory network counts: query private.womate_asia_application_rate_buckets filtered to dimension='network_signal', ordered by attempts descending; do not disclose hashes, and never treat a signal as proof of identity.
5. Verify approved email delivery, capacity and anti-abuse plan before introducing mandatory verification; stage and test that separate change. Apply the database operation only after owner approval and successful isolated regression testing, then deploy the frontend.

No production data, code, database or QA checkpoint state changed.
