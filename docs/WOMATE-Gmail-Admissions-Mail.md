# WOMATE Admissions Gmail — one-time activation

The admissions mail architecture sends directly through Google's Gmail API. No Resend, SendGrid, Mailchimp, or other email-delivery vendor is required.

## Sender

- Intended mailbox: `womatead@gmail.com`
- Supabase Edge Function: `womate-admissions-mail`
- Gmail scope: `https://www.googleapis.com/auth/gmail.send`
- Worker schedule after activation: every 5 minutes
- Reminder queue schedule: daily at 07:15 UTC

## One-time Google authorization

1. Sign in to the Google account that owns `womatead@gmail.com`.
2. In Google Cloud, create or select a WOMATE-owned project.
3. Enable **Gmail API**.
4. Configure the Google Auth / OAuth consent screen for WOMATE.
5. Create an OAuth 2.0 client for a **Web application**.
6. Authorize only the Gmail sending scope:
   `https://www.googleapis.com/auth/gmail.send`
7. Request **offline access** and consent so Google returns a refresh token.
8. Store the resulting credentials directly in Supabase **Edge Functions → Secrets**. Never put these values in GitHub or browser code.

Required Supabase secrets:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REFRESH_TOKEN`
- `WOMATE_GMAIL_FROM=womatead@gmail.com`
- `WOMATE_GMAIL_NAME=WOMATE`

Do not paste the client secret or refresh token into ChatGPT or commit them to the repository.

## Activate delivery

After the secrets have been set, enable the mail worker through the WOMATE admin database control:
`public.womate_admin_set_mail_enabled(true)`

This activates the existing cron worker `womate-admissions-mail-worker`.

## What is already automated

Admissions events automatically enter the mail queue for:

- application received
- under review
- selected
- not selected
- offer accepted
- Canopy account linked
- onboarding complete
- offer expiry reminder
- incomplete-onboarding reminder

The worker uses branded HTML mail, Gmail message-ID tracking, exponential retry/backoff, and queue status tracking.

## Permanent email design standard — owner approved 20 December 2026

The programme owner confirmed receipt and approved the revised non-selection email design on 20 December 2026. This is the permanent WOMATE/Canopy email identity; use it for all future non-selection email templates, previews and transactional communications.

- Send only from the authorized WOMATE mailbox and brand identity (WOMATE/Canopy); never send WOMATE programme mail from Dr. Samuel K. Boateng's account.
- White header with the official WOMATE logo centered, with adequate clear space.
- Deep WOMATE green (`#073B39`) main body with readable white text; retain meaningful content, links, programme-specific appointment details and accessibility.
- Use the existing selection-email footer artwork on every non-selection email: `https://www.womate.org/assets/asia/selection-email-footer.jpg`. Retain the WOMATE website and contact details.
- Responsive, email-client-compatible layout; preserve the approved selection email artwork, format and delivery workflow as the sole design exception.
- Reuse `emailHtml`, `standardHeaderRow`, `standardFooterRow` and the `brandEmailHtml` send-time guard in `supabase/functions/womate-admissions-mail/index.ts`; do not introduce independent decorative identities. Any detailed template must retain its programme-specific content within the approved branding.
- Waitlist communication is permanently retired; do not restore its template, enqueue or send notices. Unsuccessful applicant communication remains private email only.

This design approval is final. Future technical maintenance must preserve it unless the programme owner expressly approves a change. Design confirmation is not blanket acceptance of all admissions delivery or security workflows.

## Sending limits

Gmail/Google Workspace sending limits still apply. Do not burst thousands of messages from a new sender. For a normal @gmail.com mailbox, plan for roughly 500 outgoing messages per rolling day; Google Workspace accounts generally support higher daily volume. The queue is intentionally designed to pace and retry delivery.

## Security

- Gmail OAuth credentials live only in Supabase secrets.
- Admissions and mail queue tables are protected by RLS and do not grant direct read access to anonymous or ordinary authenticated users.
- The Edge Function requires WOMATE's internal worker token before it processes queued messages.
- The worker is disabled until WOMATE Gmail authorization is complete.

## Asia programme team recruitment — owner-approved 20 December 2026

Automated verification, recruitment acknowledgement, shortlist, selected-for-next-steps, appointment confirmation and staff onboarding messages are permanently retired. Issue one personalized `asia_team_offer` for a selected Guest Speaker, Programme Host / Moderator or Learning Experience Coordinator after final module confirmation, without a separate email ownership check. It contains the role, module, session timing, role-specific next steps and a private digital engagement acceptance/decline link. The existing unsuccessful-applicant template remains available. Record final appointment internally; retain acceptance, approved host session sheet, module and private offer acceptance guards. Canopy activation still requires a confirmed appointment and verified account. No separate administrative email ownership verification is required for speakers, hosts or coordinators. The private emailed offer records proof of link possession on acceptance; Canopy account verification still applies to staff access. Institutional partner outreach retains its distinct existing verification safeguard. The recruitment email switch was enabled on 20 December 2026 by owner instruction. The 137 previously held verification rows (102 speakers, 35 hosts) were cancelled without sending; all application records remain intact. Participant admissions mail is unaffected.

Role-specific engagement previews (Guest Speaker, Programme Host / Moderator, Learning Experience Coordinator) were accepted by WOMATE Gmail for the owner's email on 20 December 2026, using the approved non-selection design, dummy module schedule and non-actionable public links. No recruitment records or real offers were created. Inbox confirmation remains for the owner.

**Final staff selection standard — 20 December 2026 (owner instruction).** Supersedes the prior proposed-engagement and acceptance-link workflow. For Asia 2027 guest speakers, hosts/moderators and learning experience coordinators, administrator final selection requires a confirmed module, configured session and approved current module guide. It records an appointment and queues one role-specific professional selection letter (white logo header, deep green body, approved standard image footer), without an offer, second acceptance or confirmation step. The approved module guide is attached as printable HTML. Speakers and hosts are asked for portrait, preferred name, professional title, affiliation and brief biography; speakers also supply their discussion/presentation title for session artwork. Coordinators retain verified matching Canopy sign-in and cohort/module-restricted activation; no email links grant access. Institutional partner outreach and learner admissions are unchanged. Recruitment delivery remains enabled. Three isolated Module 01 previews were accepted by WOMATE Gmail for the owner on 20 December 2026, with all three guide filenames confirmed by the delivery response. No actual applicants selected or emails sent to applicants during testing. Owner inbox review remains pending. Legacy 2026 assignment policy is restricted to the legacy cohort, not Asia waiting screens. Previously closed release 14.05 and 14.06 remain closed.
