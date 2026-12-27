# Release numbering reconciliation and technical audit — 27 December 2026

## Authoritative finding
The active master checklist `docs/WOMATE-ACTIVE-MANUAL-QA.md` explicitly defines:
- `03.003` — Protected curriculum and intellectual property (still listed as an open manual checkpoint).
- `03.004` — API authentication, rate limiting and input validation (still listed as an open manual checkpoint).
Therefore the recent institutional partnership / meeting workflow named `03.003.04` is a **separate operational workstream with a colliding identifier**. Do not reinterpret the master 03.003 as closed or create a new 03.004 scope kickoff. Preserve the operational owner's 12/12 passes as evidence for the meeting workstream only.

## Technical planning audit (not owner manual QA)
1. Numbering and scope — VERIFIED by reading the active master checklist. Result: COLLISION IDENTIFIED; canonical next master checkpoint is **03.004 — API authentication, rate limiting and input validation**, but master 03.003 remains open. No renumbering performed without a unique approved operational ID.
2. Outstanding technical assurance — Live Supabase lists active JWT-verified `womate-meeting-calendar-manage`, `womate-meeting-report-mail`, and `womate-partner-calendar`. Applied migration history includes `20261227140148_canopy_notification_cohort_scope`, `20261227140152_canopy_meeting_draft_update`, and `20261227140245_meeting_calendar_operations`. These are deployment-presence checks, not authenticated E2E proof. Calendar partial failures, per-recipient approval binding and mail idempotency need isolated technical tests.
3. Open development backlog — `docs/QA-03-003-02-INLINE-FEEDBACK.md` still says development branch only, static checks passed, build/E2E and merge approval pending. `docs/QA-03-003-04-MEETING-MANAGEMENT.md` has historical staged-status notes and a newer reconciliation appendix. `docs/checkpoints/RELEASE-03-002-PARTNERSHIP-ADDENDUM.md` still contains historical blocked/pending P03–P07; reconcile without erasing historical evidence.
4. Dependencies/priorities — (P0) confirm master 03.003 IP protection scope and 03.004 security scope without conflating operational numbering; (P1) execute read-only static authorization/rate-limit/input-validation review of exposed API and RPC surfaces; (P1) independently test meeting calendar/report workflows in an isolated test environment with consented accounts, not production recipients; (P2) resolve inline feedback branch and historical documentation discrepancies.

## Next implementation checkpoint
**Master 03.004 — API authentication, rate limiting and input validation: technical baseline audit.**
Start with static route/function inventory, auth and authorization review, rate-limit coverage and input validation. Produce an evidence matrix with verified/pending/gap states; no owner manual checklist until a user-visible change requires acceptance. Master 03.003 remains open and must be scheduled separately.

## Guardrails
Do not send production emails/invitations, touch real learners, perform destructive tests or declare automated E2E passed based on deployment presence. The owner's four 03.004.01 planning passes authorized technical work; they are not technical audit evidence.
