# WOMATE Canopy master checkpoint — Release 03.002 addendum
Date: 2026-12-26
Scope: Institutional Partnership Conversion & Management (implementation PR #28).

This is an addendum to the existing master routine, not a renumbering or closure of Release 03.002.

## Implementation evidence
- Admin-only milestone records for meetings, proposals, agreement/MoU reviews, contributions, and reminders.
- Canopy outreach detail view supports create/edit and milestone statuses.
- Supabase migration asia_partner_milestones_batch03 applied successfully.
- Schema verified: 10 columns, two RPCs, RLS enabled.
- Both RPCs executable by authenticated role; neither by anon. Each RPC separately checks WOMATE admin access.
- Vercel development build passed on commit 552ce380c60407f8c4f4c8fb9cf0c616a90e1f8e.
- No automated partner email or agreement signing added.

## Master QA cases to execute
- 03.002-P01: PASS (owner-reported, 2026-12-26). Administrator created meeting activity and verified persistence after reload.
- 03.002-P02: PASS (owner-reported, 2026-12-26). Meeting outcome, date and status changes persisted after refresh.
- 03.002-P03: BLOCKED / DESIGN GAP (owner feedback, 2026-12-26). Existing meeting activity is an internal log only. Requires two-way calendar invitations/RSVPs, attendee notifications, meeting reports and linked partnership follow-up before acceptance. Other proposal/agreement/contribution/reminder record checks remain untested.
- 03.002-P04: Verify unauthorized/non-admin cannot read or write via RPC; anon cannot execute.
- 03.002-P05: Verify confirmed partnership remains a separate deliberate stage change with agreed scope note; milestones alone do not confirm.
- 03.002-P06: Verify desktop/mobile layouts and email composer unaffected; no messages sent.
- 03.002-P07: Verify production Vercel build and a controlled administrator smoke test.

## Checkpoint status
Database/schema/security smoke checks: PASSED.
Development Vercel build: PASSED.
Authenticated admin UI end-to-end tests: P01–P02 owner PASS; P03 blocked pending meeting workflow upgrade; P04–P07 pending. Mobile checks and remaining production smoke tests: PENDING.
Owner acceptance: PENDING.
Do not mark master checkpoint 03.002 closed solely on this addendum.
## Required enhancement before P03 retest
- Schedule meeting with time zone, agenda, attendees, location/video link and calendar provider event ID.
- Explicitly approved invitations and reminders to institutional contacts; RSVP/status reconciliation and rescheduling/cancellation.
- Structured post-meeting report: attendance, decisions, commitments, owners, deadlines, attachments where supported.
- Link report actions to proposal, agreement and contribution records; preserve audit trail and avoid duplicate notifications.
- Keep emails disabled until sender/account and consent are configured and owner approves sending.

## Calendar integration decision — approved 2026-12-26
- Connected official organiser: womatead@gmail.com (Google Calendar owner confirmed).
- Internal notifications must use private/BCC delivery to: asaagyebiadjei@gmail.com, habu4142@gmail.com, phillipaaidoo12345@gmail.com, rubydbrown08@gmail.com.
- NEVER include internal team emails in externally visible Google Calendar attendee list, description, or invite body. Calendar attendees are not BCC-capable.
- External partners receive calendar invitations with RSVP; internal team receives a separate BCC email with details. If internal RSVP is needed, issue separate private event invitations, not public guest entries.
- Calendar creation, rescheduling and cancellations require explicit send confirmation in Canopy; do not send on saving draft.
- Owner acceptance remains blocked until implemented and tested. No meeting or invitation has been created.
