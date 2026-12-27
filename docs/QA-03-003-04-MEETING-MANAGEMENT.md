# 03.003.04 — Institutional meeting management and report distribution

Status: DESIGN APPROVED; COMPACT CARD STYLING COMMITTED; FUNCTIONAL IMPLEMENTATION PENDING; NOT RELEASE-READY.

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
- No new meeting-edit, reschedule, scheduled-meeting-delete, or email-report backend endpoint implemented.
- d3537140: preliminary per-report recipient review UI committed; send disabled, no server approval persistence. This is not complete or release-ready.
- No build, authenticated E2E, calendar, mail or mobile regression tests run.

## Owner QA standard
For each test show WHERE, WHAT, WHY, result Pass / Not yet tested / Failed, free-text feedback and Submit. Keep all tests Not yet tested until performed. Owner requested deployment on 27 December 2026, but release remains gated on verified build, authenticated tests, safe calendar/email behavior, and owner acceptance.
