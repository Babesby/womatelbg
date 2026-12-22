# WOMATE — Release 07 active-only acceptance tracker

Last reconciled: 2026-12-22.

This file contains **only remaining Release 07 work**. Completed work is recorded in `WOMATE_MASTER_ROADMAP.md`, not retained as active rows. This is separate from `docs/batch-14-active.md`, which remains closed and unchanged.

## Outstanding

| ID | Active work | Closure evidence |
| --- | --- | --- |
| 07.2 | Dashboard, sidebar, navigation, welcome and countdown | Owner production acceptance against 2026 design and 2027 cohort rules. |
| 07.3 | Learning journey, course/module/lesson interfaces | Owner production acceptance. |
| 07.4 | Quizzes, brain teasers, games and read-aloud | Owner production acceptance. |
| 07.5 | Assignment drafts, submissions, grading, feedback and revisions | Owner production acceptance. |
| 07.6 | CanopyCanvas, portfolio and Climate Missions | Owner production acceptance. |
| 07.7 | Weekly schedules, live sessions, attendance and resources | Owner production acceptance. |
| 07.8 | Talent Discovery, opportunities, funding and Ask Canopy | Owner production acceptance. |
| 07.9 | Notifications, support, complaints, profile and settings | Owner production acceptance. |
| 07.10 | Mobile, tablet, desktop, accessibility, themes and visual regression | Owner production acceptance. |

## Closure rule

Do not reintroduce completed Release 07 items into this active-only list unless a newly verified regression is explicitly reopened. Do not alter the closed Batch 14 tracker.

Release 07.1 owner acceptance was reported on 2026-12-22: nine of nine production tests passed, no feedback issues. This note records closure evidence without adding a completed row to the active table. An independent deployment-build or CI confirmation was not obtained from this tracker update; the production functionality was accepted by the owner.

## 07.2 acceptance checkpoint — 2026-12-22

Owner-reported production testing: **10 passed, 5 pending, 0 failed**. Release 07.2 remains open. Pending: correct Asia 2027 waiting dashboard (1), correct personalised welcome/cohort (2), countdown correctness (4), sidebar permissions (6), and unavailable-feature behaviour (9). Passed: programme date (3), no inherited 2026 content (5), logo/Home (7), visible navigation routes (8), mobile sidebar (10), premium design (11), visual consistency (12), desktop fit (13), tablet/mobile layout (14), loading/empty/error states (15).

A separate controlled **test-only** Asia 2027 accepted-offer fixture was created for `fkyiisgh@gmail.com`, reference `WOM-TEST-FKY-072`. This is **not** a genuine programme selection and must be cleaned up after testing. Do not count a fixture as a real admitted learner. Do not close 07.2 until all five pending items are production-tested and approved.

### 07.2 official selection-email QA correction

Owner requires all WOMATE admissions mail exclusively through the Supabase admissions worker and official WOMATE sender. The earlier manually fabricated `sent` selection queue row without Gmail receipt was cancelled. New official `selected` template row `ee87fc30-2d2d-4d2d-8e2c-688ac6594d64` for test-only `fkyiisgh@gmail.com` is **pending**, not verified sent. The test fixture `WOM-TEST-FKY-072` was temporarily reset to `selected` for normal worker delivery. **Before testing accepted-offer bypass**, verify the queue is `sent` with a real Gmail message ID, then restore the test fixture to `offer_accepted` (with accepted timestamp); do not restore while delivery is pending because normal delivery confirmation requires selected status. Release 07.2 remains open; Batch 14 stays closed.

### Official selection email dispatched (22 Dec 2026)

Official Supabase `womate-admissions-mail` worker was invoked directly through the configured authenticated pg_net workflow (request 10974). The test-only selection queue `ee87fc30-2d2d-4d2d-8e2c-688ac6594d64` was confirmed `sent` at 15:03:22 UTC, Gmail message ID `1a29e474e9c9382d`, no error. Test fixture `WOM-TEST-FKY-072` restored to `offer_accepted` for already-accepted card login testing. Onboarding is **not complete**; do not claim skip until onboarding completed and retested. Release 07.2 open, Batch 14 closed.
