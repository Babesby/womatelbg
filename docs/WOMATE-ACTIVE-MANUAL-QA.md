# WOMATE & CANOPY — ONE ACTIVE MASTER MANUAL QA CHECKLIST

**Reorganized:** 22 December 2026. **START: 01.001. END: 10.012. This is the only active testing checklist.** Historical roadmap and acceptance evidence are archival sources, not competing task lists. Do not edit application code as part of this register.

## Read this first

**Do not resume historical Release 07.001.** The old 07–15 development/testing labels were consolidated and renumbered as Releases 01–09, and remaining launch acceptance checks as Release 10. The original source IDs are historical only. Every active item is open until the owner explicitly approves it. Approved 14.01–14.06 and 07.1 remain excluded. Do not confuse this checklist's Release 07 with historical Release 07.

## Operating rules

1. Only unfinished checks appear here. A check disappears from this active file **only when the owner explicitly confirms it is fully tested and closed**. Record completion in the closure ledger at the bottom; do not erase evidence.
2. Partial approval closes only the approved substeps; remaining tests stay visible. Implementation, owner visual approval and authenticated functional verification are distinct.
3. Never reopen approved manual sections 14.01–14.06, including website, 20 lessons, assessments, handbooks, graphics and videos. Do not reopen previously closed 07.1 acceptance.
4. Use consented, isolated test identities; do not send production emails, process live payments, alter real learner records or run destructive security tests.
5. For each test log date, environment, role, URL/route, expected, actual, evidence, defect, retest and owner decision. Where a route does not exist, locate it via the live menu rather than inventing a URL.
6. Future capability items are **planning/acceptance gates**, not assertions that a feature already exists and not blockers for Asia programme launch unless explicitly approved as such.
7. Design references: Apple (clarity and restraint), Tesla (technical polish), Airbnb (human-centred journeys), international institutions (authority), luxury editorial design (materiality and typography). Preserve WOMATE's existing brand identity; no imitation or automatic redesign.

## Execution instructions — complete each checkbox under each numbered checkpoint

For every active checkpoint, record: actual URL and role; step-by-step clicks and data entered; positive and negative results; expected vs actual; desktop/mobile evidence; defect reference and retest; explicit owner closure. The seven subchecks beneath each item are a **minimum**, not a substitute for testing every relevant screen or subfeature. Once fully approved, remove only that numbered checkpoint from the active list and record it in the closure ledger.

## Active checkpoints: where, how, expected result, evidence

## Release 01 — UI/UX and 2026 design parity

### 01.001 — Dashboard, sidebar, navigation, welcome and countdown.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.002 — Learning journey, course/module/lesson interfaces.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.003 — Quizzes, brain teasers, games and read-aloud.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.004 — Assignment drafts, submissions, grading, feedback and revisions.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.005 — CanopyCanvas, portfolio and Climate Missions.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.006 — Weekly schedules, live sessions, attendance and resources.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.007 — Talent Discovery, opportunities, funding and Ask Canopy.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.008 — Notifications, support, complaints, profile and settings.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 01.009 — Mobile, tablet, desktop, accessibility, themes and visual regression.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 02 — Academic, creative, recruitment and operational readiness

### 02.001 — Participant and facilitator handbooks.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.002 — Public recruitment landing pages and application experience.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.003 — Flagship campaign identity, flyers and digital assets.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.004 — Recruitment communications and campaign calendar.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.005 — Partnerships, university outreach and country recruitment.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.006 — Staff appointments, orientation and role preparation.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.007 — Speaker confirmations, live session schedules and materials.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.008 — Programme rehearsal and academic/operational acceptance.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 02.009 — Public host application, partner enquiry and verified-alumni coordinator application tests; final recruitment experience approval.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 03 — Cybersecurity, privacy and intellectual property

### 03.001 — Authorised vulnerability and attack-surface assessment.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.002 — Anti-scraping, automated bots and abuse prevention.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.003 — Protected curriculum and intellectual property.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.004 — API authentication, rate limiting and input validation.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.005 — RLS, privileged functions and cohort isolation.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.006 — MFA, account takeover prevention and session security.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.007 — Staff/administrator permissions and audit logging.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.008 — Private storage, uploads and personal information protection.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.009 — Monitoring, backups and incident response.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 03.010 — Authorised penetration testing, remediation and deployment.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 04 — Production acceptance and launch

### 04.001 — Full participant journey.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.002 — Admin/staff journey.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.003 — Assignment submission, grading and revision.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.004 — Graduation, certificates and alumni.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.005 — Cross-cohort and historical regression.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.006 — Mobile, accessibility and visual acceptance.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.007 — Performance and infrastructure optimisation.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.008 — Backup, recovery and restoration.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.009 — Administrator manuals and operational documentation.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 04.010 — Final launch approval and consolidated deployment.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 05 — Global programme expansion and institutional infrastructure (future)

### 05.001 — Centralised programme/cohort creation engine.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.002 — Regional and country configuration.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.003 — Reusable curriculum management.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.004 — Multilingual learning and communications.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.005 — Regional chapters and country representatives.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.006 — University and institutional partnership portals.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.007 — Specialist courses and masterclasses.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.008 — International faculty and expert directory.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.009 — Institutional governance and regional reporting.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 05.010 — Global scalability, security and deployment.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 06 — Careers, partnerships and financial sustainability (future)

### 06.001 — Advanced Talent Discovery.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.002 — Verified portfolios and skills.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.003 — Employer/partner portal.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.004 — Internship, employment and volunteering marketplace.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.005 — Research collaboration and professional project matching.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.006 — Advanced mentorship and networking.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.007 — Scholarships, grants and funding.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.008 — Sponsorship, donations and institutional funding management.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.009 — Sustainable revenue models and financial reporting.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 06.010 — Partner verification, privacy, security and deployment.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 07 — Responsible AI, research and global impact intelligence (future)

### 07.001 — Advanced Ask Canopy.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.002 — Curriculum-grounded AI knowledge infrastructure.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.003 — Personalised learning recommendations.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.004 — AI-supported assessment and feedback assistance.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.005 — Climate research and knowledge repository.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.006 — Collaborative research and publications.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.007 — Global women climate leadership observatory.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.008 — Longitudinal graduate impact.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.009 — Institutional impact intelligence and annual reporting.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 07.010 — AI governance, responsible technology and security validation.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 08 — Consolidated testing, regression and final acceptance

### 08.001 — Admissions, recruitment, authentication and onboarding (01–02): applications, duplicate prevention, selection codes, offer acceptance/expiry, email verification, password recovery, Google sign-in, membership activation, role assignment, onboarding and notification delivery. Test valid, invalid, expired and repeated requests.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.002 — Learning and assessments (03–04): all 20 Asia lessons, five modules, lesson unlocks, progress, direct URLs, quizzes, saved scores, assignments, draft persistence, submission attempts, deadlines, revisions, grading and feedback; Asia curriculum academic accuracy and lesson Key Takeaways approved 17 December 2026; verify functional delivery, Brain Teasers, word searches, concept matching, Myth Busters, Climate Crush, replay, game accessibility and all embedded videos/read-aloud.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.003 — Staff operations and programme delivery (05): authorised real-account testing for administrator, programme manager, coordinator, learning fellow, learner and tester; staff invitations/revocation, permissions, cohort scopes, grading, attendance, scheduling, communications, reports and support.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.004 — Graduation and alumni (06): genuine eligibility and ineligibility cases, issuance/revocation, print and QR verification, consent-based reflections, alumni access, directory, mentorship, regional opportunities and impact reporting. Validate privacy and historical credential continuity.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.005 — UI/UX and programme parity (07): side-by-side Africa Cohort 2 2026 versus Asia 2027 screen comparison; mobile, tablet and desktop; light/dark themes, keyboard, screen reader, contrast, focus, reduced motion, responsive layouts; CanopyCanvas export/drafts, portfolio, Climate Missions, schedules, Talent Discovery, Spotlight (after implementation), opportunity/funding submissions, administrator review, notifications, profile, Ask Canopy and support. Validate actual accounts and error/retry states.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.006 — Academic, creative, recruitment and operational acceptance (08): Asia academic lesson review, assessments/games and public website manual review closed 17 December 2026; remaining handbooks, authenticated recruitment workflows, campaign assets, email delivery, staff and speaker rehearsal, operational readiness sign-off.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.007 — Cybersecurity and privacy (09): authorised security regression, authentication/session checks, role and cohort isolation, ownership, database RLS/RPC/storage permissions, anonymous access denial, input validation, privacy/consent, abuse prevention and remediation. Run targeted checks before deployment as well as consolidated acceptance; no destructive production tests.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.008 — Production launch and historical regression (10): real-account end-to-end testing, 2026 record and credential preservation, cross-cohort negative tests, deployment/build/smoke checks, performance, free-tier resource consumption, backups and recovery, error handling and launch readiness. These are mandatory pre-launch gates, even when tracked here.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.009 — Future capability acceptance (11–13): regional and global programme configuration, multilingual curriculum, university/partner roles, faculty governance, career and employer workflows, talent portfolios, grants, sponsorship, financial workflows, responsible AI grounding, privacy, assessment assistance, research, reporting and impact intelligence. Test only implemented features; record deferred functionality separately.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.010 — Consolidated final QA and sign-off: maintain a test matrix by release/batch, role, cohort, device and scenario; record expected/actual results, evidence, commit/deployment, defects, severity, owner and retest outcome. Run automated tests where available and authenticated browser/manual acceptance where required. No fabricated passes; unresolved blockers stay open. Consolidate corrections into minimal commits/deployments, preserve 2026, remain within free-tier constraints, and require explicit acceptance before marking Release 14 complete.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 08.011 — Asia 2027 scheduling, recruitment and communications regression (Release 08 follow-up): verify the five Supabase live-session records (11, 18, 25 March and 1, 8 April 2027, Thursdays 11:00–12:30 UTC, 90 minutes); verify speaker/host module selection, automatic local time, availability reset and confirmation, interview/podcast-style recruitment copy, and Canopy learner/admin schedule and attendance consistency. Test timezone conversions, Google Calendar add-event links, email template rendering and delivery, and automatic calendar invitations once implemented in the original release, including confirmed-recipient scope, duplicate-send prevention, and correct session dates. Review the supplied screen recording and reproduce the Ask Canopy disappearing-launcher issue; verify persistence after session hydration, refresh, navigation and mobile/desktop viewport changes, Asia-specific quick topics, grounded answers and assessment/privacy guardrails. Record authenticated desktop/mobile browser evidence, production deployment smoke checks, defects and retest outcomes. Automatic invitation implementation remains outstanding development work, not a completed test. Preserve Africa and historical attendance records; no new paid services. These checks do not waive mandatory pre-launch acceptance gates.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 09 — WOMATE Courses & Professional Learning

### 09.001 — Confirm titles, academic scope, duration and prerequisites.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.002 — Define module and lesson learning outcomes.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.003 — Prepare credible references and reading lists.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.004 — Define assessment and certification requirements.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.005 — Premium /courses catalogue.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.006 — Individual course landing pages.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.007 — Curriculum, outcomes, instructors and FAQs.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.008 — Responsive hero artwork and course cards.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.009 — Search metadata and social sharing.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.010 — Enrolment CTA controlled by launch readiness.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.011 — My Courses dashboard and course navigation.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.012 — Module progression and lesson completion.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.013 — Continue learning functionality.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.014 — Resource library and learner support.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.015 — Course-specific progress and access isolation.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.016 — Author all 16 lessons for Course 01.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.017 — Author all 16 lessons for Course 02.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.018 — Produce illustrations and supporting materials.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.019 — Author knowledge checks and learning activities.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.020 — Obtain independent academic approval.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.021 — Module-specific Word Search.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.022 — Myth Busters and Connect the Concepts.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.023 — Climate Crush learning missions.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.024 — Quizzes and read-aloud.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.025 — Accessible, low-bandwidth learning controls.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.026 — Eight applied assessments.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.027 — Eight assessment rubrics and model submissions.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.028 — Draft saving and submission.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.029 — Grading, feedback and resubmission.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.030 — Course-specific assessment eligibility.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.031 — Verified-email registration.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.032 — Course-specific enrolment and permissions.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.033 — Secure learner progress and enrolment records.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.034 — Prevent unauthorised course access.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.035 — Approve course pricing and financial terms.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.036 — Approve refund and cancellation policy.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.037 — Implement approved payment integration.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.038 — Server-side transaction verification.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.039 — Receipts, reconciliation and revenue reporting.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.040 — No paid dependency without explicit approval.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.041 — Two official course certificate designs.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.042 — Completion eligibility and administrative review.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.043 — Secure certificate issuance and verification.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.044 — Learner certificate download.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.045 — Separate course and She Leads certificates.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.046 — Visual course and lesson authoring.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.047 — Structured text, image and video content.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.048 — Preview, reorder, save and resume drafts.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.049 — Academic review and publication workflow.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.050 — Version control and instructor ownership.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.051 — Two course visual identities.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.052 — Course hero graphics and thumbnails.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.053 — Promotional and introduction videos.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.054 — Social media campaign.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.055 — Learner handbook and course guides.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.056 — Enrolment confirmation.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.057 — Course welcome email.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.058 — Learning reminders.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.059 — Assessment feedback notifications.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.060 — Completion and certificate communications.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.061 — Academic specialist sign-off.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.062 — Desktop, mobile and tablet acceptance.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.063 — Accessibility and performance testing.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.064 — Payment and permissions validation.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.065 — Historical cohort regression testing.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.066 — Real-account end-to-end testing.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.067 — Confirm academic and commercial approval.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.068 — Consolidate related implementation changes.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.069 — Validate database migrations.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.070 — Build, commit and deploy.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.071 — Verify production acceptance.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.072 — Open enrolment only after approval.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.073 — Establish operational monitoring.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.074 — Inventory every public route and authenticated CANOPY role/page, actual rendered components, existing design tokens, CSS, assets, fonts, responsive states, menus, forms, modals, email and document branding.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.075 — Capture owner-reviewable desktop/tablet/mobile before screenshots, current performance and Core Web Vitals, accessibility, keyboard behaviour, conversion paths, errors, broken links and layout shifts.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.076 — Audit current GitHub architecture and Supabase schemas, RLS and storage dependencies in read-only mode; document reusable components and dependencies. Avoid sensitive data exports.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.077 — Classify each proposed change as preserve / subtle polish / functional correction / optional new capability; document concrete reason, affected routes, risk and rollback.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.078 — Owner approves the inventory and precise scope before design implementation.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.079 — Extract and retain actual production brand tokens and logo assets; consolidate only inconsistent component variants.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.080 — Improve spacing, typography hierarchy, alignment, accessible contrast, icon consistency, hover/focus/active states, card rhythm, media cropping and responsive polish within existing identity.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.081 — Create before/after comparisons and visual-regression snapshots for all changed shared components; retain approved originals as rollback reference.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.082 — No gratuitous gradients, metallic gold, 3D effects, autoplay, oversized motion or expensive media.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.083 — Preserve successful existing hero, WOMATE positioning, signature programmes, impact evidence, leader stories and trusted partner presentation.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.084 — Audit visual hierarchy, first-screen clarity, hero media, CTAs, mobile crop, section transitions, readability, navigation and footer; refine only verified weaknesses.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.085 — Keep real people, approved imagery, authentic results and partner claims; no invented metrics or AI-generated people presented as participants.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.086 — Test existing user journeys and conversion baselines against a staging preview; do not replace the live homepage wholesale.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.087 — Audit About, leadership, She Leads Africa/Asia, Circle, WoK Action, Research, Publications, Climate Honours, Resilient Minds, opportunities, funding, talent, volunteering, merchandise, donation and course pages where implemented.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.088 — Preserve each programme's personality while tightening common header/footer, content width, typography, spacing, breadcrumbs, imagery, CTAs, forms, responsive behaviour, metadata and accessibility.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.089 — Keep URLs, redirects, SEO metadata, structured data and existing approved content; review any proposed information-architecture changes separately.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.090 — Preserve role-scoped dashboards, cohort separation, curriculum, assignments, grades, progress, applications, graduation and certificates.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.091 — Improve only evidenced navigation, empty/error/loading states, mobile controls, consistent components, document previews and clear status feedback.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.092 — Do not treat styling as a fix for the Release 14 document-version/approval/download defects. Verify correct approved version, PDF MIME/bytes, branded assets, permissions, audit trail and attachments in their dedicated technical acceptance work.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.093 — No new email campaigns, admission decisions, data migrations or access changes from UI refinement.

- [ ] **Where:** WOMATE public recruitment pages, CANOPY staff administration, approved test inbox and delivery audit logs.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.094 — Evaluate unified WOMATE identity, verified credentials, opportunity discovery, global Atlas, opt-in professional directory, responsible AI assistance and evidence-led impact reporting only against existing infrastructure and actual user needs.

- [ ] **Where:** WOMATE institutional pages, admin configuration and approved future-capability specification; inspect implemented interfaces only.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.095 — Produce feasibility, privacy, RLS, operating cost, maintenance, accessibility and duplication assessments; implement none automatically.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.096 — Require separate owner approval and security review for each feature.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.097 — Staging branch/preview first; preserve baseline commit and documented rollback.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.098 — Run build, lint/type checks, automated visual diffs, responsive and cross-browser checks, WCAG-oriented accessibility tests and performance budgets.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.099 — Test authenticated role-by-role CANOPY flows and public forms; verify historical 2026 and Asia 2027 cohort isolation, email and certificate verification, document PDF/download/approval, payments where present, RLS and storage policies.

- [ ] **Where:** Supabase dashboard (Auth, Database, Storage, Security Advisor), application access controls and authorised staging/browser test accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.100 — No destructive schema changes; use additive, reviewed migrations only if separately approved.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.101 — Record actual evidence, owner acceptance and failures; any material regression blocks release.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.102 — Ship in small reversible batches: shared design tokens/components, homepage, public programme pages, CANOPY polish, then separately approved enhancements.

- [ ] **Where:** WOMATE public site and CANOPY page in desktop, tablet and mobile viewport; compare against existing approved baseline.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.103 — Compare staging to baseline and obtain owner approval before each production rollout; monitor errors, performance and user journeys after deployment.

- [ ] **Where:** Relevant public WOMATE page or authorised CANOPY role dashboard; locate the exact live route from navigation.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

### 09.104 — Keep Release 15 Courses 15.1–15.14 acceptance independent, and do not claim either workstream complete until tested.

- [ ] **Where:** WOMATE Courses catalogue / CANOPY My Courses / Expert Studio / module and lesson pages, using authorised instructor and learner accounts.
- [ ] **Step 1 — Open:** Navigate to the relevant screen with the correct role, cohort and device. Record the actual route; if absent, mark **Not implemented**, not Passed.
- [ ] **Step 2 — Normal case:** Perform the named action with approved test data. Record what actually happened.
- [ ] **Step 3 — Boundary case:** Try an invalid, incomplete, expired, wrong-role or wrong-cohort case as appropriate, without touching real records.
- [ ] **Step 4 — Persistence and feedback:** Refresh or sign out/in where applicable; check saved state, error handling, messages and audit evidence.
- [ ] **Step 5 — Review:** Check usability, copy, responsiveness, privacy and permissions relevant to this checkpoint; record any fix separately.
- [ ] **Expected:** The named feature behaves according to the approved requirements; no unauthorized access, incorrect cross-cohort effect, hidden failure or unintended side effect.
- [ ] **Evidence / closure:** Capture dated screenshot or recording, role and environment, test data reference, expected vs actual, defect ID if needed, retest outcome and explicit owner closure.

## Release 10 — Final cross-workstream verification and acceptance

### 10.001 — Recruitment: role-specific staff selection letters, approved module guide attachments and live inbox receipt
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.002 — Admissions: application, decision, offer acceptance/decline and account claim end-to-end
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.003 — Learner: five-module journey, drafts, submissions, selective revision and grading
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.004 — Documents: real PDF downloads, correct file signatures, permitted module-specific access and 14.04.18 defect retest
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.005 — Staff: Programme Operations, Expert Studio, Talent Discovery and financial consent/invoice boundaries
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.006 — Schedule: 2027 session times, timezone conversions, meeting links and graduation confirmation
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.007 — Security: privileged functions and RLS warning disposition, storage policies and auth settings
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.008 — Cross-cohort: historical 2026 graduate credentials and 2027 Asia/Africa isolation
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.009 — Deployment: production smoke, error monitoring, backups, accessibility and performance
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.010 — Courses UI: catalogue, course detail, My Courses, instructor authoring, mobile visual polish, preview, approval and learner enrolment
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.011 — Institutional future outlook: regional programmes, faculty, partnerships, research, responsible AI and funding approval gates
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

### 10.012 — Premium brand audit: Apple restraint, Tesla precision, Airbnb humanity, institutional authority and luxury editorial quality; preserve approved WOMATE identity
- [ ] **Where:** Find the relevant public page, CANOPY role dashboard, Supabase control or approved design baseline.
- [ ] **Open and inspect:** Record actual URL, role, cohort and device.
- [ ] **Normal case:** Perform the workflow end-to-end using an authorized test fixture.
- [ ] **Negative case:** Check an invalid or unauthorized state safely.
- [ ] **Review:** Check accuracy, UI, privacy, delivery and persistence.
- [ ] **Expected and evidence:** Document actual vs expected, screenshot/log, defects and retest. Close only with explicit owner confirmation.

## Closure ledger (not part of the active checklist)

| ID | Owner-confirmed closure date | Evidence | Notes |
|---|---|---|---|
| Historical 14.01–14.03 | 17 Dec 2026 | Launch acceptance register | Permanently closed owner approvals |
| Historical 14.04–14.06 | 20 Dec 2026 or approved record | Launch acceptance register | Permanently closed owner approvals; unrelated technical tests remain active |

## Safe test-account cleanup — pending identification

Do not delete users merely because display names match. First list exact Auth user IDs, email addresses, cohort memberships, dependent records and ownership. Distinguish test-only identities from legitimate owner/staff accounts. Obtain explicit approval of the precise IDs and cleanup plan; then remove test-only records transactionally with a rollback/audit record. Never bulk-delete historical learner or staff records.
