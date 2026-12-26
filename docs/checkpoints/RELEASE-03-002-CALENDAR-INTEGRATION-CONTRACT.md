# 03.002-P03 — WOMATE partnership calendar integration contract

Organizer: official WOMATE Google account womatead@gmail.com (verified via connected Google Calendar profile).

## Confidentiality invariant
Google Calendar has no BCC attendee setting. Never put internal team addresses into the external institution's attendee list, description, location, meeting link or other visible event metadata.
Internal recipients: asaagyebiadjei@gmail.com, habu4142@gmail.com, phillipaaidoo12345@gmail.com, rubydbrown08@gmail.com.
Use a separate private internal calendar event for RSVP-enabled internal invitations OR send a separate BCC Gmail notification. Do not claim BCC email is an RSVP-enabled calendar invitation.

## Scheduling
Admin enters start/end with explicit IANA time zone, agenda, partner contact, meeting location/link; preview recipients and confirm before sending.
Server validates administrator, institution, email and date range; writes durable schedule request with idempotency key; creates external Google Calendar event using delegated WOMATE calendar OAuth (calendar.events scope), attendee limited to institution.
Store Google event ID, ETag, status and timestamps. Retry safely. For internal team, create a separate private event or BCC notification; record individual delivery results. Never expose recipient addresses in the partner-facing response.
Calendar invite replies/RSVPs are reconciled via event fetch or authenticated webhook with secure channel renewal, not inferred from mail delivery.
Reschedule and cancel update both calendars and notify appropriate audiences; prevent duplicate sends.

## Post-meeting report
Provide structured attendance, outcomes, decisions, commitments, owners, due dates and next action. Attach it to the specific meeting and institution, with audit history. Proposal/MoU/contribution records are linked to report commitments. Reports are private and never sent externally without explicit approval.

## Deployment gate
Current Gmail OAuth refresh token is used for outreach mail; its Calendar API scope has not been verified. Do not deploy a production scheduling button until delegated Google Calendar OAuth access, server-side event idempotency and confidential internal notifications are tested.
Checkpoint P03 remains BLOCKED. Do not send invitations as part of development or testing without explicit meeting-specific approval.
