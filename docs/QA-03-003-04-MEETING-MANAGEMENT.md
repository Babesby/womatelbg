# 03.003.04 — Institutional meeting management and report distribution

Status: DEVELOPMENT IN PROGRESS; REPORT DISPATCH CODE STAGED; SCHEDULED-EVENT EDIT/CANCEL AND AUTHENTICATED TESTING PENDING; NOT RELEASE-READY.

Branch: feat/canopy-meeting-management-03003-04. Based on fix/canopy-inline-feedback-03003-02. Owner subsequently requested completion and deployment on 27 December 2026. Deployment authorization does not waive functional verification, privacy safeguards, or owner QA closure.

## Approved UX
- Compact meeting cards on mobile and desktop; text-only action labels (never redundant icon plus text).
- Meeting actions: Edit, Reschedule, Delete.
- Post-meeting report: Attendance; Decisions and outcomes; Commitments and owners; Follow-up actions and deadlines.
- Separate Save private report (no outbound notification) and Email report to involved members (explicit recipient review and confirmation).

## Safety requirements before enabling actions
- Scheduled meetings require existing Google Calendar event IDs, verified ownership and authorized update/cancellation, not merely editing or deleting local records.
- Reschedule must update existing events and avoid duplicates; cancellation must handle both partner and private team events and partial failures.
- Report email must resolve recipients server-side, preview actual recipients, require confirmation, prevent duplicate sends and log delivery outcomes.
- Protect meeting and report APIs with server-side role/partner authorization, audit logging and idempotency.
- **Confirmed recipient policy:** recipients are selected and individually approved afresh for each report. Never auto-include a partner or internal team member, never reuse approvals, and never expose internal addresses to institutional recipients. Persist approvals securely server-side, bind them to the report revision and recipient set, and require a separate dispatch confirmation.

## Implementation evidence
- 82c0e1b3: reduced meeting-card padding/gaps and shortened report action label in AsiaPartnerOutreach.jsx.
- Unsent meeting draft editing added behind guarded admin-only RPC (migration staged, not applied).
- Per-recipient report delivery ledger and idempotent claim/finish RPCs staged in private schema (migration not applied).
- Isolated `womate-meeting-report-mail` Edge Function staged in source only (not deployed). It sends each approved recipient separately and records sent/uncertain outcomes. Do not retry uncertain sends automatically.
- Recipient selection UI connected to isolated endpoint, with confirmation; unavailable until migrations and Edge Function are deployed.
- Scheduled Google Calendar edit/reschedule/cancel backend remains outstanding. Existing calendar function is unchanged.
- d3537140: preliminary per-report recipient review UI committed; send disabled, no server approval persistence. This is not complete or release-ready.
- No successful build, authenticated E2E, calendar, mail or mobile regression tests yet. GitHub workflow runs for latest push were not found.
- No migration, Edge Function, or production site deployment has occurred in this work session.

## Owner QA standard
For each test show WHERE, WHAT, WHY, result Pass / Not yet tested / Failed, free-text feedback and Submit. Keep all tests Not yet tested until performed. Owner requested deployment on 27 December 2026, but release remains gated on verified build, authenticated tests, safe calendar/email behavior, and owner acceptance.

## Notification isolation regression — 27 December 2026
- Root cause confirmed: `public.canopy_notifications` has no `cohort_key` column and existing inbox/bell APIs filtered only by `user_id`. Switching admin cohorts did not change their notification query.
- Branch fix: add nullable `cohort_key` migration; scope inbox pages and unread bell counts to the active cohort; refresh on cohort switch; treat historical untagged notifications as legacy Africa only. Never reassign historical notifications to Asia based on guesswork.
- Open fix: expand full message for missing or self-referential inbox link; route same-origin Canopy links through in-app navigation; do not block navigation on read-status failure.
- Release dependency: notification cohort migration must be applied before deploying the UI because the query selects `cohort_key`. Notification producers must explicitly tag new Asia notifications; otherwise they will not appear in the Asia inbox. Test Asia and Africa with actual tagged records and verify counts and navigation.
- No authenticated browser test or production deployment confirmed.
