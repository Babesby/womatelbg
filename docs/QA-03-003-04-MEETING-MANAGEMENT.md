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


## Reconciliation and owner closure — 27 December 2026

**Historical note:** The development-status section above records an earlier branch checkpoint, not the final production state. Preserve it as historical evidence; this section supersedes its deployment-status assertions.

### Live verification (read-only)
- Supabase project `bwnwhsvssgponrzvwlpt` lists active Edge Functions `womate-meeting-calendar-manage` (v1, JWT verified), `womate-meeting-report-mail` (v2, JWT verified), and `womate-partner-calendar` (v5, JWT verified).
- Applied migration history includes `20261226203547_asia_partner_meetings_report_foundation`, `20261226203557_asia_partner_meeting_draft`, `20261227075347_partner_meeting_report_activity_safe_delete`, `20261227140148_canopy_notification_cohort_scope`, `20261227140152_canopy_meeting_draft_update`, and `20261227140245_meeting_calendar_operations`.
- Live database exposes meeting/calendar/report routines including `womate_meeting_calendar_begin`, `womate_meeting_calendar_complete`, `womate_meeting_report_queue`, `womate_meeting_report_claim`, and `womate_meeting_report_finish`.
- GitHub main commit `abcbf131843b22fb3f7e83a263d4b8c81732e4f7` reported Vercel status success; this deployment status does **not** prove authenticated meeting workflows or Edge Function execution.

### Owner acceptance evidence
- 03.003.04 institutional meetings/reports: six of six Pass (creation, edit/reschedule, cancellation, Google Calendar synchronization, private reports, controlled report emailing); no feedback.
- Release 03.003 final regression: six of six Pass (cohort isolation, selection offer delivery, selection code lifecycle, permissions/privacy, mobile/desktop, production readiness); no feedback.
- Owner explicitly confirmed functionality and requested release closure.

### Closure disposition
- **Owner acceptance: CLOSED (12/12 Pass across the two checklists).**
- **Deployment presence: VERIFIED for the named migrations/functions.**
- **Independent authenticated E2E, mail-recipient privacy, calendar idempotency, and partial-failure behavior: NOT INDEPENDENTLY REPRODUCED in this reconciliation.** Do not treat owner passes or function presence as automated E2E evidence.
- **Release 03.003: OWNER-APPROVED / OPERATIONALLY CLOSED, with independent technical assurance follow-up recorded rather than silently claimed.** No production records, invitations, or outbound messages were changed by this documentation update.
- **Next proposed checkpoint: 03.004 scope confirmation/kickoff; exact numbering and scope require master roadmap confirmation.**
