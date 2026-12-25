# Asia application anti-abuse — PREVIEW ONLY (25 Dec 2026)

Scope: SHE LEADS ASIA 2027 participant application. No sign-in or account creation: the public application route invokes the receipt RPC anonymously. Team recruitment, Africa, other cohorts, and QA status are unchanged. The existing 24-hour editing window starts on form start and ends earlier if the application is reviewed, as approved.

## Owner decision: no email verification

No OTP, confirmation link, mailbox ownership challenge, DNS lookup, external verification API, provider allowlist or new email-sending workflow. Accept conventional personal, academic and work email addresses with valid syntax, including plus-addressing and punycode domains. This cannot establish that a mailbox exists or belongs to the applicant. The browser and database both validate email format; the database is authoritative.

## Staged changes

- Centered transparent receipt and persistent browser token; reload restores the original receipt when site storage remains available. Existing edit expiry and reviewed status remain authoritative.
- Existing unique active email/cohort index remains in use (case-insensitive); withdrawn applications retain existing behavior. No records deleted.
- New indexed exact match on normalized full name, phone/WhatsApp and city/region. Matching all three identifiers blocks a new active Asia application even with a different email. Normalize case, repeated whitespace, phone punctuation and international 00 prefix. A transaction advisory lock protects against concurrent identity submissions. Existing applicants may edit their own record within the existing window; unchanged legacy matching identities are not locked out. Country and nationality are not duplicate signals. Shared name, phone, city, or IP alone (or only two of the three identity fields) never trigger the identity guard. Matching all three flags a possible duplicate, stops creation of a new record and directs the applicant to WOMATE for review. Existing email uniqueness remains independent. Intentional changes to multiple identifiers may evade detection.
- Existing public legacy v2 endpoint blocks direct Asia calls, while non-Asia paths retain their original logic; private helpers are not exposed to clients.
- 8 submission/edit attempts per receipt per fixed ten-minute bucket and protective 5,000-attempt global ceiling; initial review thresholds, not capacity guarantees. Keyed time-bucketed network signals are advisory only: never block solely on a shared IP, which can also be missing or spoofed. No raw IP stored by this new telemetry. Prune counters older than 48 hours once per active bucket. No extra email counter, fingerprinting or scheduled polling.
- All checks run within the existing application RPC; no additional browser requests, mail, Edge Function invocations or separate Vercel/Render service. There is incremental database compute/storage for the index, indexed lookup and small counters; no measured production savings or guarantee of free-plan capacity.

## Required before production

1. Use an isolated test database/development branch. No available test DB or local PostgreSQL was found; this operation is review-only, not an active migration, and has not been applied.
2. Confirm production function definitions/grants still match inspected originals. Check all legacy consumers; backup definitions/grants and data; prepare rollback preserving all applications.
3. Test new email validation with personal/work/academic examples, malformed addresses, case and whitespace; direct RPC bypass; same email; different email with identical three fields (including normalization and concurrent submissions); shared IP, same country, shared city or phone with different applicants; any two of the three identity fields matching must not trigger the identity guard; same name/phone/city with different country must still flag; existing receipt refresh, new browser, cleared storage, own edits, expiry/reviewed edits; existing legacy duplicates; 8 attempts then ninth; absent/spoofed IP; non-Asia/team/instructor routes. Use test-only fixtures; suppress mail. Verify RLS/grants and telemetry retention. Never infer identity from advisory network counts.
4. Apply only after successful isolated regression testing and explicit owner approval. Then deploy the frontend and retest production.

No production data, deployment or canonical QA checkpoint changed.
