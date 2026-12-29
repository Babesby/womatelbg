# WOMATE & CANOPY — ONE ACTIVE MASTER MANUAL QA CHECKLIST

## Operating rules

1. Only unfinished checks appear here. A check disappears from this active file **only when the owner explicitly confirms it is fully tested and closed**. Record completion in the closure ledger at the bottom; do not erase evidence.
2. Partial approval closes only the approved substeps; remaining tests stay visible. Implementation, owner visual approval and authenticated functional verification are distinct.
3. Never reopen approved manual sections 14.01–14.06, including website, 20 lessons, assessments, handbooks, graphics and videos. Do not reopen previously closed 07.1 acceptance.
4. Use consented, isolated test identities; do not send production emails, process live payments, alter real learner records or run destructive security tests.
5. For each test log date, environment, role, URL/route, expected, actual, evidence, defect, retest and owner decision. Where a route does not exist, locate it via the live menu rather than inventing a URL.
6. Future capability items are **planning/acceptance gates**, not assertions that a feature already exists and not blockers for Asia programme launch unless explicitly approved as such.
7. Design references: Apple (clarity and restraint), Tesla (technical polish), Airbnb (human-centred journeys), international institutions (authority), luxury editorial design (materiality and typography). Preserve WOMATE's existing brand identity; no imitation or automatic redesign.

## Mandatory implementation-first gate — every release and checkpoint

**Before any owner testing, technically verify whether the named release/checkpoint and each relevant UI/functionality are actually implemented.** Inspect the current `main` source, routes/components, database/schema/RPCs and relevant deployment evidence, using bounded read-only checks. Distinguish **Implemented and technically evidenced**, **Partially implemented**, **Not implemented**, and **Unable to verify**; cite exact files/routes and do not infer implementation from a roadmap, placeholder, mockup, historical QA approval or a working unrelated page. Check live/deployed parity when feasible without invasive actions.

**Only test implemented capabilities.** If absent or unverifiable, do **not** present a functional Pass/Fail checklist as though the feature exists. Instead, record the implementation gap, brainstorm ambitious yet achievable UI, user journeys, states, accessibility, responsive and functional ideas aligned with WOMATE's premium institutional credibility, established brand and approved requirements; then propose a scoped implementation plan and seek owner approval **before** changing code or production. For partial implementation, test only confirmed working parts and separately plan missing parts. After approved implementation and technical confirmation, issue the normal owner checklist (Where / What / Why / Pass / Not yet tested / Failed / feedback / Submit). No automatic closure, admissions activation, or reopening of previously approved work. Preserve free-tier constraints, privacy, existing role controls, inline feedback conventions and functional behaviour.

## Execution instructions — complete each checkbox under each numbered checkpoint

For every active checkpoint, record: actual URL and role; step-by-step clicks and data entered; positive and negative results; expected vs actual; desktop/mobile evidence; defect reference and retest; explicit owner closure. The seven subchecks beneath each item are a **minimum**, not a substitute for testing every relevant screen or subfeature. Once fully approved, remove only that numbered checkpoint from the active list and record it in the closure ledger.

## Active checkpoints: where, how, expected result, evidence

## Release 01 — UI/UX and 2026 design parity

## Release 02 — Academic, creative, recruitment and operational readiness

## Release 03 — Cybersecurity, privacy and intellectual property

## Release 04 — Production acceptance and launch

## Release 05 — Global programme expansion and institutional infrastructure (future)

### Release 05 strategic direction — Women, Climate, Intelligence (proposed; not implemented or approved for launch)

**Institutional opportunity:** Position WOMATE at the intersection of women's leadership, climate action, AI and responsible technology. Working narrative: **Women. Climate. Intelligence.** / **Preparing Women to Lead the Future of Climate and Technology.** Preserve WOMATE's climate-leadership mission; treat this as a proposed strategic expansion, not a claim that programmes, products or AI capabilities already exist.

**Five strategic workstreams (discovery and owner decision first):**
1. **AI and climate leadership:** AI literacy, analytics, climate intelligence, predictive modelling, environmental monitoring, technology governance and responsible adoption, grounded in African community needs.
2. **Curriculum integration before programme proliferation:** Consider AI Fundamentals, AI for Climate Action, Climate Data Intelligence, AI Governance, AI for Social Impact and Women in Emerging Technologies within existing She Leads learning. Maintain approved curriculum unless owner authorises changes.
3. **AI for Climate Innovation Fellowship (future option):** Explore women-led prototypes for agricultural advice, flood-risk intelligence, climate information access, waste, energy, environmental data and climate education; partner with researchers, climate experts, developers and funders instead of assuming WOMATE builds every system.
4. **Women, AI Governance and Climate Leadership:** Explore roundtables, research, policy dialogue and partnerships addressing accountability, inclusion, data ownership, transparency and African participation in technology decisions.
5. **AI-enabled WOMATE ecosystem:** Explore carefully governed programme operations, application categorisation (human review and fairness), learning support, research, knowledge discovery, partnerships, impact analysis and multilingual communication; no automated consequential admissions decisions without approved safeguards.

**Suggested priority:** (1) integrate literacy in existing programmes; (2) establish informed thought leadership; (3) develop strategic technology partnerships; (4) assess an innovation fellowship; (5) assess a WOMATE knowledge and collaboration platform. Consider human, data and institutional capacity, not building an in-house foundation model.

**WOMATE Publishing (proposed):** Research-informed editorial programme spanning AI/technology/climate innovation, women/leadership/climate policy, green economy/careers and WOMATE institutional thought leadership. Aim for 2–4 high-quality publications per month only after editorial capacity and approvals are confirmed. Example topics: AI's role in African climate action; women and AI governance; climate data for decisions; the gender gap in climate finance; green careers; community resilience. Preserve evidence, authorship and editorial review.

**WOMATE Academy (proposed paid technical portfolio):** Four academies: **AI & Digital Intelligence** (Artificial Intelligence for Climate Action; Python for Climate Data Science; AI Governance, Ethics and Responsible Technology); **Climate Science & Intelligence** (GIS and Remote Sensing; Climate Risk Assessment and Modelling); **Green Economy & Finance** (Carbon Accounting and GHG Reporting; Climate Finance and Carbon Markets); **Climate Technology & Innovation** (Climate Technology and Digital Innovation). Prioritise feasibility for the first four: AI for Climate Action, Python for Climate Data Science, GIS and Remote Sensing, and Carbon Accounting. Proposed course design: instructor expertise, structured modules, materials, assignments, live sessions where applicable, capstone, assessment, feedback and certificates; evaluate self-paced, instructor-led and professional-cohort delivery. No paid checkout, certification promise or course publication without explicit approval and verification.

**Connected ecosystem concept:** WOMATE Publishing → Academy → Community: **awareness → learning → competence → collaboration → impact**. Consider a future climate knowledge platform linking research, funding opportunities, learning, community and relevant responsible AI tools. Explore open professional course enrolment where appropriate while preserving the women-centred institutional mission.

**Release 05 implementation-first acceptance:** For every proposed stream or module, first inventory existing routes, UI, database, access controls, content, payments (if relevant), staffing and policies. Mark **implemented / partial / absent / unverified**. If absent, prepare premium UI and functionality concepts, user journeys, accessibility/privacy and phased delivery options for owner approval; only then implement and conduct owner QA. These ideas do not automatically expand launch scope or block existing Asia admissions.



### 05.001 — Centralised programme/cohort creation engine.

**Owner follow-up — 29 Dec 2026: BOTH read-only technical design and implementation approval package requested; independent WOMATE Courses build to proceed in a separate chat.** This instruction does **not** approve implementation of 05.001. Preserve this checkpoint as ACTIVE and resume its owner QA only after the separate Courses work and explicit owner direction.

**Detailed database/security findings (read-only):** `public.canopy_programmes` and `public.canopy_programme_cohorts` both have RLS enabled, with a single admin-only SELECT policy each (`canopy_is_womate_admin(auth.uid())`); **no table-level INSERT/UPDATE/DELETE RLS policy was observed**. Both tables use text keys as primary keys, and cohorts have a programme foreign key with ON DELETE RESTRICT. Existing cohort status constraint permits `planning`, `applications`, `selection`, `active`, `closing`, `completed`, `archived` — **not literal `draft`**; therefore UI DRAFT must map to an approved existing lifecycle status (e.g. `planning`) or a separately reviewed migration, never assume `draft` inserts work. Existing checks include year 2026–2100, positive capacity/cohort number, valid start/end order, free/paid access model, nonnegative fees and zero fees for free cohorts. `canopy_admin_cohort_catalog` and `canopy_admin_set_cohort_membership` are SECURITY DEFINER RPCs, not evidence of authorised programme/cohort creation. Any proposed create/update RPC must have explicit server-side admin checks, controlled grants, scoped fields, auditability and negative-role verification; avoid adding direct client table writes.

**Specific 05.001 implementation approval package — NOT AUTHORISED TO EXECUTE:** (A) add isolated admin-only programme catalogue and cohort wizard components and scoped styles, with minimal routing/navigation integration in `src/canopy/CanopyApp.jsx` and `src/canopy/CanopyAdminNavigation.jsx`; (B) add a dedicated programme/cohort data-access module rather than repurpose existing cohort membership RPCs; (C) prepare a reviewed additive SQL migration with admin-authorised create/edit-draft RPCs, explicit grants, audit logging, lifecycle transition guards and compatibility with existing constraints; (D) keep new entries in existing `planning` state, unpublished and admissions-disabled by default, pending separate design confirmation; (E) avoid changing existing Africa 2026, Asia 2027, Africa 2027 keys, current curriculum, admissions, existing RLS policies, approved handbooks or public courses; (F) test first in isolated preview/database clone with administrator, tester and non-admin negative cases, then verify unchanged cohort routes; (G) rollback by disabling/removing new UI entry points and new RPCs only after assessing dependent test data; never roll back or delete existing production cohorts. Before implementation, separately approve exact code diff, migration SQL, environment, scope, risk and rollback plan. No application, database or production modifications made.

**Separate Courses chat compatibility boundary:** Existing source includes `src/learning/ExpertPublicCourses.jsx`, `src/canopy/CanopyCourses.jsx`, `src/canopy/CanopyCourseAdminWorkspace.jsx`, `src/canopy/CanopyCourseCertificateAdmin.jsx`, `src/canopy/CanopyApp.jsx` and `docs/canopy-courses-and-2027-cohorts.md`. Existing public `/courses` and course detail URLs, authenticated `/canopy/courses` and admin `/canopy/manage/courses` are referenced in source; verify actual navigation before live testing. Preserve independent course catalogue, expert review, enrolment/payment-disabled controls, course progress, assessment and manual certificate approval. Do not alter She Leads Africa 2026, Africa 2027 or Asia 2027 cohort UI, memberships, learning, assignments, attendance, certificates, admissions or approved handbooks. Source references are not deployed-parity evidence. Separate Courses implementation requires its own explicit approval and independent QA; it does not close 05.001.

**Owner planning approval — 29 Dec 2026:** Owner approved **scoped implementation planning only**, feedback: None. This is **not** permission to change application code, schema, database data, production, permissions, admissions or existing programmes. Approved handbooks, previous checkpoint closures and existing cohorts remain unchanged. 05.001 stays ACTIVE.

**Scoped technical implementation plan — PROPOSAL FOR SEPARATE OWNER BUILD APPROVAL:**

1. **Baseline and compatibility (read-only):** Inventory `canopy_programmes`, `canopy_programme_cohorts`, keys/constraints, existing rows, foreign keys, RLS policies and grants; inspect `canopy_admin_cohort_catalog` and `canopy_admin_set_cohort_membership` definitions and callers. Map current 2026 Africa / 2027 Asia / 2027 Africa hardcoded runtime references and admissions/curriculum coupling. Record the exact existing public/admin routes and compatibility constraints. No production record changes.
2. **Admin programme catalogue (proposed):** Reuse the established CANOPY admin navigation and design language; search, filter, view, draft new programme, edit drafts, review metadata and archive only eligible inactive drafts. Programme key, name, description, default access model and audience are validated; enforce uniqueness, explicit ownership and meaningful inline feedback near the triggering action.
3. **Admin cohort wizard (proposed):** Choose existing programme; configure unique cohort key, display name, year/number, region, timezone, start/end dates, capacity, access model, competitive entry, optional fees/currency, audience criteria, delivery rules and staff ownership. Use accessible multi-step navigation, desktop/mobile layout, clear required/optional labels, back/continue, save-draft and read-only review summary. Validate chronology, capacity, currency/fee consistency, duplicate programme/cohort identifiers and unsupported region/access combinations.
4. **Server authority and isolation (proposed):** Prefer a narrow, authenticated, administrator-authorised server/RPC interface for draft creation/update after reviewing current database grants and policies; do not assume existing catalogue/membership RPCs grant creation authority. Preserve current RLS and cohort scoping, audit who changed what and when, and prevent cross-programme edits. Never trust client-only role checks or user-editable claims for authorisation.
5. **Safe lifecycle (proposed):** Default every new programme/cohort to DRAFT and non-public, with no automatic admissions, enrolment, messaging, payments, certificate issuance or staff invitations. Separate validation, owner review, explicit publish approval and separate activation of admissions; make status transitions auditable. Archive only where safe; avoid destructive deletion and unintended modification of live cohorts.
6. **Incremental integration (proposed):** Introduce new admin-only routes/components and data access without replacing current cohort-specific runtime, approved lessons, handbooks, admissions, role controls or existing navigation. Keep the legacy/current cohort paths functioning. Do not introduce paid dependencies, polling, heavy database work or extra login friction.
7. **Verification before owner functional QA (proposed):** On an isolated non-production test environment, verify schema/RPC authorisation and negative-role cases; test draft creation, validation, duplicate handling, saved-state persistence, editing, preview, status restrictions, cohort isolation, audit trail, keyboard/mobile accessibility and inline feedback. Verify no emails, admissions activation or other side effects. Only after implementation and technical confirmation, issue owner tests with Where / What / Why / Pass / Not yet tested / Failed / feedback / Submit.

**Implementation approval gate:** Before any build, present the exact proposed file/component changes, SQL/migration and permission impacts, non-production test method, rollback strategy and risks for separate explicit owner approval. **No implementation authorised by the present planning approval.**
**Owner instruction — 29 Dec 2026:** Approved read-only source/database inspection, requested review of proposed functionality before any implementation, and explicitly requested removal of the outdated introductory reorganisation notice and historical Release 07 warning. Those two introductory passages were removed; operating rules, implementation-first gate, approved educational handbooks, active checklist items and closure ledger remain intact.

**Read-only implementation inventory — 29 Dec 2026: PARTIALLY IMPLEMENTED (data model and cohort operations), NOT VERIFIED AS A REUSABLE CREATION ENGINE.** Current `src/canopy/CanopyApp.jsx` includes preconfigured cohort keys for Asia 2027, Africa 2026 and Africa 2027, administrator cohort selection and `/canopy/manage/access`; `src/canopy/CanopyAdminNavigation.jsx` groups programme operations and access management, but does not establish a generic programme/cohort creation screen. Supabase public tables `canopy_programmes` and `canopy_programme_cohorts` exist, with structured programme keys, names, access models and cohort year/region/status, dates, timezone, capacity, admission/fee settings, audience and delivery rules. Existing public RPCs include `canopy_admin_cohort_catalog`, `canopy_admin_set_cohort_membership` and cohort-specific action/attendance methods. These support catalogue and management concepts, but **no authorised generic create-programme/create-cohort RPC or complete admin creation journey has been established** by this inspection. No inserts, mutations or authenticated browser tests were performed. Do not conflate existing catalogue or cohort action RPCs with creating a new cohort.

**Proposed owner-review scope (not implemented/approved for build):** Admin-only programme catalogue with create/edit/draft/archive; cohort creation wizard selecting programme, region, year, timezone, dates, capacity, access/admissions model, fees (where applicable), eligibility, delivery rules, owners and staff; preview/validation and explicit publish/activate confirmation; isolated default-DRAFT state with no automatic applications or notifications; scoped role permissions, duplicate prevention, change audit, safe rollback/archive and mobile-accessible status/inline feedback. Reuse current programme/cohort schema where safe; separately assess missing authorised server/RPC paths and RLS. Existing 2026/2027 cohorts and approved curriculum must remain unchanged. Owner must approve scoped implementation plan before code/schema changes. **05.001 remains ACTIVE; no functional QA or closure authorised.**

**Implementation-first preliminary inspection — 29 Dec 2026:** This is a future-capability planning gate, not evidence that a general programme/cohort creation engine exists. Initial GitHub searches for `createCohort`, `createProgramme` and `cohort create` yielded no matches; this is **insufficient to prove absence**. Classification: **UNABLE TO VERIFY COMPLETE ENGINE / REQUIRES SOURCE AND SCHEMA INVENTORY**. Inspect actual admin programme/cohort management routes, components, role/cohort permissions and existing database/RPC configuration before owner functional QA. Do not mistake preconfigured Asia/Africa cohorts or access switching for reusable programme creation. No new programme, admission activation, schema or application changes authorised.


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

### 06.011 — Donate page premium UI/UX review and improvement.

**Purpose:** Make WOMATE's donation experience credible, transparent, accessible and easy to understand, so supporters can see why their contribution matters and navigate the intended giving journey confidently.

**Public route:** https://www.womate.org/donate

**Status:** Newly requested UI/UX work; implementation-first inspection and owner design approval pending. Do not infer payment functionality or run real transactions.

- [ ] **Where:** Public Donate page, reached from live WOMATE navigation; test desktop and mobile.
- [ ] **Step 1 — Open:** Inspect the actual implemented page, source and deployment parity; document hero, content hierarchy, donation CTAs, trust signals and responsive behaviour.
- [ ] **Step 2 — Normal case:** Review the supported giving journey and CTA destinations using safe, non-transactional navigation; check clarity and feedback.
- [ ] **Step 3 — Boundary case:** Inspect narrow screens, keyboard navigation, incomplete states and unavailable payment options without processing payments.
- [ ] **Step 4 — Persistence and feedback:** Verify visible state, loading/error feedback and back-navigation where implemented; do not create financial records.
- [ ] **Step 5 — Review:** Propose premium, WOMATE-branded hierarchy, typography, contrast, spacing, accessibility and conversion improvements for owner approval before implementation.
- [ ] **Expected:** A polished, accessible, trustworthy donation journey consistent with actual implemented capabilities; no fabricated payment or impact claims.
- [ ] **Evidence / closure:** Record device, URL, dated screenshots, implementation inventory, design proposal, owner decision, approved changes, retest and explicit owner closure.

### 06.012 — Talent Discovery page premium UI/UX review and improvement.

**Purpose:** Present WOMATE's talent opportunities and participant value clearly, enabling visitors and potential partners to understand the offering and find legitimate next steps without confusion or unsupported promises.

**Public route:** https://www.womate.org/talent-discovery

**Status:** Newly requested UI/UX work, distinct from future advanced Talent Discovery checkpoint 06.001; implementation-first inspection and owner design approval pending.

- [ ] **Where:** Public Talent Discovery page, reached from WOMATE navigation; desktop and mobile.
- [ ] **Step 1 — Open:** Inventory live sections, opportunities, cards, forms, links, navigation and implemented functionality; verify source and deployment parity.
- [ ] **Step 2 — Normal case:** Follow existing discovery and application/interest CTAs using approved safe test data only where an actual workflow exists.
- [ ] **Step 3 — Boundary case:** Check empty states, absent opportunities, invalid form input, narrow layouts and keyboard accessibility where relevant.
- [ ] **Step 4 — Persistence and feedback:** Review navigation, error and success messages, and state preservation for implemented interactions only.
- [ ] **Step 5 — Review:** Develop a premium responsive editorial layout, clearer value proposition, restrained cards, hierarchy, accessible CTAs and authentic talent storytelling for owner approval.
- [ ] **Expected:** Clear, coherent, responsive talent discovery without inventing jobs, verification or employer functionality.
- [ ] **Evidence / closure:** Record device, URL, screenshots, implementation status, owner-approved UI scope, functional retest and explicit closure.

### 06.013 — Voices & Impact page premium UI/UX review and improvement.

**Purpose:** Showcase authentic WOMATE participant voices and verifiable programme impact in a compelling, readable and accessible format that builds institutional credibility and makes stories easy to explore.

**Public route:** https://www.womate.org/voices-impact

**Status:** Newly requested UI/UX work; implementation-first inspection and owner design approval pending.

- [ ] **Where:** Public Voices & Impact page, reached from WOMATE navigation; desktop and mobile.
- [ ] **Step 1 — Open:** Inventory live testimonial content, carousels, images, media, impact figures, source attribution, navigation and responsive implementation.
- [ ] **Step 2 — Normal case:** Navigate real stories, filters and media where implemented; verify controls, legibility and interaction.
- [ ] **Step 3 — Boundary case:** Check long quotations, absent media, reduced motion, touch and keyboard controls, small screens and loading states.
- [ ] **Step 4 — Persistence and feedback:** Check implemented carousel state, media behaviour and user-facing feedback without altering participant records.
- [ ] **Step 5 — Review:** Propose an editorial, premium and restrained visual hierarchy with accessible storytelling, authentic attribution and only substantiated impact metrics; seek owner approval before code changes.
- [ ] **Expected:** Engaging, readable, responsive and accessible storytelling without fabricated participant claims or metrics.
- [ ] **Evidence / closure:** Record device, URL, screenshots, source verification, owner design approval, retest and explicit closure.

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

**Carried-forward scope (owner direction, 24 Dec 2026):** Build and test Expert Studio as a Courses feature in Release 09, including instructor/creator authoring, access and role permissions, functional workflows, learner-facing integration, persistence, desktop/mobile UX and evidence-based acceptance. Expert Studio is NOT passed or accepted under SHE LEADS ASIA 2027 QA 02.008. Coordinate with Release 09 course-system checkpoints, especially 09.011–09.015, 09.032 and 09.104, without claiming any of them complete.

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
| 04.010 | 29 Dec 2026 | Owner instruction: **“yes, it's approved. Check. Move on, move on to the next technical manual checklist”**, following read-only 04.010 launch-readiness inspection. Source evidence: Supabase ACTIVE_HEALTHY and 105/105 public tables RLS; GitHub Vercel config enables main deployment; prior closure ledger reviewed. | **OWNER-APPROVED CHECKPOINT CLOSURE WITH MATERIAL EVIDENCE GAPS — NOT A VERIFIED DEPLOYMENT OR AUTHORISATION TO DEPLOY.** Current production Vercel deployment ID, deployed SHA and parity, current-main CI, authenticated smoke tests, recovery proof and release owner/window remain unverified. Latest visible development CI run failed on a feature branch; older release builds do not verify main. Preserve backup/file loss risks accepted in 04.008. Owner expressly forbade production modification, deployment and admissions activation; no release execution occurred. Proceed to 05.001 as future-capability implementation-first planning, not a blocker or automatically approved programme expansion. |
| 04.009 | 29 Dec 2026 | **Explicit owner closure approval**, feedback: None. Owner-reported **5/5 PASS**: (01) Administrator access and navigation; (02) Document discovery and content; (03) Role and audience restrictions; (04) Version history and PDF; (05) Manual accuracy and handover. Individual feedback: None. GitHub implementation-first inspection confirmed documentation UI and source-defined routes/RPC calls; read-only Supabase inspection found 19 distinct document IDs, 54 versions (28 approved, 26 draft), and 3 document RPCs. Consolidated internal administrator operations manual drafted at `docs/WOMATE-CANOPY-ADMIN-OPERATIONS-MANUAL.md` and owner approved draft **for functional QA**. | **CLOSED BY OWNER WITH EVIDENCE LIMITATIONS, NOT INDEPENDENTLY TECHNICALLY ASSURED.** No environment, actual tested routes, account roles, screenshots, PDF artifact or expected-versus-actual evidence supplied. Authenticated access boundaries, end-to-end workflow and document accuracy were not independently reproduced; incident/backup ownership, escalation channel and review cadence remain unconfirmed. Draft manual is not automatically a ratified policy or live database publication. Preserve all previously approved educational handbooks and earlier closures. No production, paid-service, database or application-code changes. Next active: 04.010 — Final launch approval and consolidated deployment. |
| 04.008 | 29 Dec 2026 | Owner reported 5/5 PASS: Backup availability, Recovery readiness, Restoration safety, Data integrity/access, Operational readiness; no individual feedback. Subsequent owner dashboard observation: backups show **upgrade required or no backups**; **no separate uploaded-file backup**. Read-only inspection: WOMATE Supabase project ACTIVE_HEALTHY; 105 public tables with RLS; 752 Auth users; 283 Storage metadata objects in one bucket; six active scheduled jobs with last recorded executions successful. Owner explicitly directed closure **with risks accepted**. | **CLOSED / OWNER APPROVED WITH DOCUMENTED RISKS ACCEPTED — NOT TECHNICALLY VERIFIED AS RECOVERABLE.** No demonstrated available database snapshot, off-site database export, Storage file-byte copy, tested isolated restore, recovery runbook, RPO/RTO, or post-restore Auth/role/cohort verification. Current healthy service and metadata are not recovery proof. Material data-loss exposure remains, including uploaded files; the owner accepted these known limitations for checkpoint closure, not remediation. No paid, database, code or production changes. Next active 04.009 — Administrator manuals and operational documentation. |
| 04.007 | 29 Dec 2026 | Five owner-reported PASS results: Open, Normal case, Boundary case, Persistence and feedback, Review. No failures or written feedback. Owner explicitly approved closure. | **CLOSED / OWNER APPROVED.** The environment/routes submission instead requested Release 06 UI/UX work; actual test URLs, roles, devices, environment and dated screenshots/logs were not supplied. Independent live performance, infrastructure, boundary, persistence and deployed parity verification was not completed; owner-reported results must not be presented as independently verified. No code, database or production changes. Next active checkpoint 04.008 — Backup, recovery and restoration. |
| 04.006 | 29 Dec 2026 | Five owner-reported PASS results: Open, Normal case, Boundary case, Persistence and feedback, Review. No defects reported; owner explicitly approved closure. | **CLOSED / OWNER APPROVED.** Actual routes, roles, devices, date/environment and dated evidence not supplied; independent live authenticated testing, accessibility compliance and deployed visual parity unverified. Prior closures and premium design approval preserved; admissions inactive. No application/database/production changes. |
| 04.005 | 29 Dec 2026 | Five owner-reported PASS results: Open, Normal case, Boundary case, Persistence and feedback, Review. No defects or feedback reported. Explicit owner closure approval. | **CLOSED / OWNER APPROVED.** Routes, roles, cohort identifiers, environment/device and dated evidence not supplied. Independent authenticated cross-cohort testing, deployed parity and historical isolation not independently verified. Earlier closures and premium design approval retained; admissions inactive; no application/database/production changes. |
| 04.004 | 29 Dec 2026 | Five owner-reported PASS results: Open, Normal case, Boundary case, Persistence and feedback, Review. No defects or feedback reported. Owner explicitly approved closure. | **CLOSED / OWNER APPROVED.** Actual route/role, environment/device, dated screenshots and test evidence not supplied; independent authenticated end-to-end testing and live deployment parity remain unverified. Earlier closures retained; admissions inactive; no code, database or production changes. |
| 04.003 | 29 Dec 2026 | Five owner-reported PASS results: Open, Normal case, Boundary case, Persistence and feedback, Review. No feedback or defects reported. Owner explicitly approved closure. | **CLOSED / OWNER APPROVED.** Actual URL/role, date/environment/device and screenshots/evidence not supplied. Independent authenticated end-to-end testing and deployed parity unverified. No application, production or database changes. Next active checkpoint 04.004. |
| Pre-launch premium design gate | 29 Dec 2026 | Owner confirmed premium global UI/UX design gate complete, with 10/10 owner-approved design tests. | **CLOSED / OWNER APPROVED.** Design acceptance is owner-reported; independent deployed visual/functional verification and dated evidence are not claimed. Admissions remain inactive pending separate launch authorisation. Removed from active checklist; later 08.005 and 10.012 remain active as specified. |
| 04.001 | 29 Dec 2026 | Owner confirmed full participant journey complete, 21/21 owner-approved tests, and explicitly requested removal from active Master MD. | **CLOSED / OWNER APPROVED.** Actual route, environment, screenshots and independent authenticated end-to-end verification not supplied in this closure action; preserve assurance limits. No application code, production or database changes. Next active checkpoint 04.003. |
| 04.002 | 29 Dec 2026 | Owner reported Pass on all five Master MD steps (Open, Normal case, Boundary case, Persistence and feedback, Review), with no defects or feedback; owner explicitly approved closure. | **CLOSED / OWNER APPROVED.** Actual route/role, environment, dated screenshots and execution evidence not supplied. Current deployment parity and authenticated end-to-end behaviour not independently verified. No production, code or database changes associated with QA approval. Next active checkpoint 04.003. |
| 03.008 | 27 Dec 2026 | Explicit owner approval after all six individually archived PASS results; `docs/checkpoints/RELEASE-03-008-OWNER-QA.md` | **CLOSED.** Tests 1–6 removed from active testing; evidence preserved. Owner-reported acceptance, no independent browser verification claimed. Reopen only for demonstrated regression. |
| 03.007 | 27 Dec 2026 | Explicit owner approval after all six individually archived PASS results; `docs/checkpoints/RELEASE-03-007-OWNER-QA.md` | **CLOSED.** Tests 1–6 removed from active testing; checkpoint evidence preserved. Owner-reported acceptance only, no independent browser verification claimed. Reopen only for demonstrated regression. |
| 03.006 | 27 Dec 2026 | Owner explicitly approved formal closure after six individually archived PASS results; `docs/checkpoints/RELEASE-03-006-OWNER-QA.md` | **CLOSED.** Tests 1–6 removed from active testing. Owner-reported functional acceptance; no independent browser verification claimed. Reopen only for demonstrated regression. |
| 03.005 | 27 Dec 2026 | Owner explicitly approved formal closure after all six owner-reported PASS results; archived evidence: `docs/checkpoints/RELEASE-03-005-ESSENTIAL-RLS-REVIEW-20261227.md` | **CLOSED.** Tests 1–6 individually closed and removed from active testing. No independent browser verification claimed. Preserve evidence; reopen only for a demonstrated regression. |
| Historical 14.01–14.03 | 17 Dec 2026 | Launch acceptance register | Permanently closed owner approvals |
| Historical 14.04–14.06 | 20 Dec 2026 or approved record | Launch acceptance register | Permanently closed owner approvals; unrelated technical tests remain active |

| 01.001 | 22 Dec 2026 | Owner-reported: six Pass results; Asia 2027 learner dashboard countdown N/A by owner decision; screenshots of sidebar supplied; other metadata/evidence not supplied | Closed on explicit owner instruction. No independent functional verification claimed. Separate unresolved requested navigation gating: Community & opportunities locked through Module 2; Graduation & alumni locked through Module 4. No code fix or retest performed; retain as outstanding implementation request. |

| 01.002 | 22 Dec 2026 | Owner-reported seven Pass results: Asia 2027 learner learning journey, courses/My Courses, module and lesson interfaces, locked content, progress persistence, mobile/desktop; no independent verification claimed | Closed on explicit owner instruction. Asia 2027 has no instructor account; instructor test not applicable. Expert Studio / Expert Courses UI currently appears demo-like; full UI/UX and functional build rolled over to later work, not approved or passed. |

| 01.003 | 23 Dec 2026 | Owner-reported quiz Tests 01–03, 05 and 06 PASS; Test 04 initially FAIL, quiz validation/results/retry fix committed and owner confirmed retry PASS; screenshots of quiz and results supplied; Test 07 persistence code review PASS, no live learner database retest; tester practice intentionally unsaved | Closed on explicit owner instruction to accept technical persistence review and move on. Learner implementation saves via canopy_27_save_practice_quiz and reloads via canopy_27_my_practice_quizzes; this is code-level evidence, not independently verified live persistence. UI redesigned with compact viewport-fit styling; final cross-device visual acceptance not separately confirmed. Brain teasers, games, read-aloud and other catalogue/Expert Studio paths were not individually evidenced in this session; no independent PASS claimed for those subfeatures. |\n\n| 01.004 | 23 Dec 2026 | Owner-reported PASS for seven manual checks: assignment workspace, draft saving, submission, grading and feedback, revision and resubmission, final below-pass result, and persistence after refresh. Asia 2027 tester and learner-facing UI refinements discussed; no independent end-to-end authenticated verification claimed. | Closed on explicit owner approval. Tester scenario results are simulated; actual learner records and server-side finalisation have not been independently verified. Source review found module-release checks in frontend and assignment submission RPC, but live schedule/permissions remain unverified. |

| 01.005 | 23 Dec 2026 | Owner-reported PASS for seven manual checks: CanopyCanvas page opening, project creation/save, portfolio visibility, Climate Missions controls, incomplete-form validation, refresh persistence and mobile layout. Screenshots supplied of Mission UI, but no dated end-to-end test recording, exact route, role, cohort, environment or independent authenticated verification. | Closed on explicit owner approval. GitHub Mission UI responsive CSS fix committed as 20e1850; deployment and cross-device retest not independently verified. Screenshots raised a possible mismatch between mission-submitted and individual-evidence statuses; unresolved observation, not a confirmed defect. No independent role/cohort isolation, audit or persistence verification claimed. |\n\n| 01.006 | 24 Dec 2026 | Owner-reported PASS for seven manual checks: weekly schedule and module dates, live-session details and joining links, session states, attendance persistence, resources/downloads, locked-resource restrictions, and desktop/mobile responsiveness. No screenshots, exact routes, test role, cohort, environment or backend evidence supplied. | Closed on explicit owner approval based on reported results only. No independent authenticated end-to-end testing, Supabase permissions/attendance audit, wrong-role or cross-cohort isolation verification, link availability verification or cross-device visual retest claimed. No defects reported; no independent retest conducted. |\n\n| 01.007 | 24 Dec 2026 | Owner-reported PASS for eight manual checks: Talent Discovery profiles/search/filters; country dropdown height, scrolling and responsiveness; search icon and results; Opportunities details/eligibility/application links; Funding information/links; Ask Canopy normal, empty and error cases; refresh and restricted/wrong-cohort access; desktop/mobile UI and accessibility. No screenshots, actual routes, account role, cohort, environment, logs or detailed observations supplied. | Closed on explicit owner approval based on reported results only. No independent authenticated end-to-end browser verification, Supabase permission/cohort isolation inspection, external-link validation, accessibility audit or cross-device retest claimed. Previously reported Talent dropdown/search UI concerns treated as owner-reported PASS, not independently verified fixes. No defects reported; no independent retest conducted. |\n\n| 01.008 | 24 Dec 2026 | Owner-reported PASS for eight manual checks: notification list/unread indicators/timestamps/details; mark-read persistence; support request submission/validation/feedback/tracking where available; complaints submission/required fields/confidentiality/status tracking; profile editing/save/re-login persistence; settings/preferences/security/navigation; invalid/empty/restricted-access cases; desktop/mobile layout/responsiveness/accessibility. No observations, screenshots, actual URLs, account role/cohort, environment, test data identifiers or detailed logs supplied. Read-only Supabase schema lookup found canopy_notifications, canopy_profiles, canopy_profile_name_changes and canopy_talent_settings; no obviously named support or complaints table found. | Closed on explicit owner approval based on reported PASS only. Schema existence is not proof of authenticated workflow, persistence, access controls, confidentiality or delivery. No independent end-to-end browser testing, database row/RLS/policy validation, support/complaints storage or delivery confirmation, cross-cohort isolation test, accessibility audit or cross-device visual retest. No defects reported and no independent retest conducted. Support/complaint handling may use other objects/services and remains unverified. |\n\n| 01.009 | 24 Dec 2026 | Owner-reported PASS for six checks: overflow/clipping; navigation/dropdowns/search/buttons; light/dark theme contrast; approved hero/cards/typography; keyboard focus/labels/accessibility; visual regression after refresh. No dated screenshots, exact routes, role/cohort, browser/device, test data or detailed negative-case observations supplied. | Closed on explicit owner approval after review. Six owner-reported PASS results only; no independent browser, device, accessibility, security or cross-cohort verification claimed. No defects reported; no independent retest performed. Latest preview-only MFA changes not included in verified live release. |\n\n| 02.001 | 24 Dec 2026 | Owner-reported seven PASS results: handbook availability; participant handbook; facilitator handbook; role/cohort restrictions; version/document integrity; download/persistence; mobile/accessibility. No environment, actual URLs/routes, browser/device, role/cohort identifiers, screenshots, recordings, test data, detailed observations or logs supplied. | Closed by explicit owner approval based on seven reported PASS results. No independent authenticated functional, role/cohort permission, version-integrity, download or accessibility verification claimed. No defects reported; no independent retest performed. Prior approved handbook content remains closed and is not reopened. |\n\n| 02.002 | 24 Dec 2026 | Owner-reported eight PASS results: recruitment page availability; application entry points; form validation; submission; confirmation/communications; staff administration/permissions; persistence/duplicate handling; responsive/accessibility. Environment, tested routes, browser/devices, role/cohort identifiers, test data, dated screenshots/recordings, delivery/audit logs and detailed actual observations were not supplied. | Closed by explicit owner approval based on eight reported PASS results. No independent end-to-end browser, permission/RLS, email delivery, persistence, duplicate handling, accessibility or cross-device verification claimed. No defects reported; no independent retest performed. |\n\n| 02.003 | 24 Dec 2026 | Owner-reported seven PASS results: campaign identity; flyers/promotional assets; links/CTAs; dates/labels/campaign information; role/cohort boundaries; persistence/error handling; mobile/desktop presentation. Environment, actual routes, browser/devices, test-account/cohort identifiers, screenshots/recordings, test data, logs and detailed actual observations not supplied. | Closed on explicit owner approval. No independent browser, asset integrity, CTA destination, role/cohort permission, persistence, accessibility or responsive verification claimed. No defects reported; no independent retest performed. |\n\n| 02.004 | 24 Dec 2026 | Owner-reported eight PASS results: recruitment communication availability; campaign calendar; message content/branding; audience/cohort targeting; sending/delivery feedback; permissions/negative cases; persistence/audit trail; responsive experience. No test environment, actual routes/URLs, browser/device, staff role/cohort, test data, screenshots/recordings, delivery logs, audit records or detailed observations supplied. | Closed by explicit owner approval based on eight reported PASS results. No independent communication sending/delivery, calendar accuracy, targeting, access control, persistence/audit or responsive/accessibility verification claimed. No defects reported; no independent retest performed. |\n\n| 02.005 | 24 Dec 2026 | Owner-reported eight PASS results: partnership/outreach page availability; university/institutional partnership applications; country recruitment/cohort selection; form validation/boundary cases; outreach communications/confirmations; staff administration/permissions; persistence/duplicate handling; responsive/accessibility/privacy-safe experience. No environment, actual routes/URLs, browser/device, staff role, cohort/country identifiers, screenshots/recordings, test records, delivery logs, audit evidence or detailed actual observations supplied. | Closed on explicit owner approval based on eight reported PASS results. No independent end-to-end partnership workflow, country/cohort targeting, form validation, communications/delivery, permission/privacy, persistence/duplicate or accessibility verification claimed. No defects reported; no independent retest performed. |\n\n| 02.006 | 24 Dec 2026 | Owner-reported eight PASS results: staff appointment availability; appointment/role assignment; appointment notifications; orientation materials/access; role readiness/permissions; invalid/boundary cases; persistence/audit trail; responsive/accessibility. Environment, actual routes/URLs, staff roles, cohort identifiers, browser/devices, screenshots, test appointment records, notification delivery logs, audit records and detailed observations were not supplied. | Closed on explicit owner approval based on eight reported PASS results. No independent appointment, role-permission, orientation access, delivery, persistence, audit or accessibility verification claimed. No defects reported; no independent retest performed. |\n\n

| 02.007 | 24 Dec 2026 | Owner-reported seven PASS results: relevant screen opened; normal workflow; boundary/permissions; persistence/feedback; desktop/mobile; evidence capture; owner approval. Explicit closure authorization subsequently provided. Actual route, environment, account role/cohort, detailed actions and test data, screenshots/recordings, persistence/audit logs and expected-versus-actual observations were not supplied for independent review. | Closed by explicit owner instruction despite documented evidence gaps. No confirmed defects reported. No independent browser, workflow, permissions, persistence, responsive or evidence verification claimed; no independent retest performed. |

| 02.008 | 25 Dec 2026 | Owner-reported PASS: Test 1 relevant screens; Test 2 normal academic workflow; Test 3 applicable boundary/permissions; Test 4 persistence/feedback; Test 5 desktop/mobile review and post-deployment retest; Test 6 final production retest and evidence capture; Test 7 explicit closure approval. Production commit 6669d3bc402301bb2aab8f5bb94831457547f0d3 deployed successfully per Vercel status; isolated component/syntax tests passed for module layouts, branded dialogs, Myth Busters and read-aloud changes. No actual URLs, test-account identifiers, detailed observations, dated screenshots/recordings, saved-state evidence, reauthentication outcomes or persistence/audit logs were supplied for independent review. No outstanding defects reported. | Closed by explicit owner approval on 25 Dec 2026, accepting documented evidence gaps and owner-reported results. Expert Studio, standalone expert-course authoring, instructor workflows and full course-system acceptance remain deferred to Release 09 (not passed under 02.008). No independent authenticated end-to-end learner, permissions, cross-cohort, persistence or final production retest claimed. Prior issues addressed through approved deployments; deployment and isolated component tests are not evidence of every manual workflow. |

| 02.009 | 25 Dec 2026 | Owner explicitly approved closure following checklist completion marked by the user. Asia application safeguards installed in Supabase; PR #18 merged to main at commit 3109e402069bf6bca30dbc7fa37ae21691e1dfe2, including receipt UI and client validation. The checklist also covers host applications, partner enquiries and verified-alumni coordinator recruitment, for which independent end-to-end evidence was not supplied. Live Vercel build status, exact routes, screenshots, test accounts, delivery/audit logs and authenticated role-boundary tests were not independently verified. | Closed on explicit owner instruction, accepting these documented evidence gaps; not represented as independently passing all manual tests. No verified end-to-end production retest claimed. Next active checkpoint: 03.001. |\n\n| 03.003 | 27 Dec 2026 | Protected Curriculum and Intellectual Property: six sequential owner-reported PASS tests (authorised access; unauthorised access protection; cross-cohort isolation; curriculum access persistence/session security; protected learning materials and IP; final regression verification). No feedback or defects reported; no independent browser verification or screenshots claimed. | CLOSED / OWNER APPROVED by explicit owner decision on 27 Dec 2026. Preserve owner-reported results; remove from active testing; reopen only upon demonstrated regression. |\n\n| 03.001 | 25 Dec 2026 | Read-only Supabase production assessment: no public tables lacking RLS returned; storage avatar bucket owner-path policies reviewed; 41 anonymous-executable SECURITY DEFINER functions identified for deeper review; Security Advisor reported RLS-enabled tables without policies (not necessarily vulnerabilities). Owner subsequently stated the workflow works and explicitly approved closure. No independent authenticated browser/role-boundary or comprehensive function-level exploit testing was performed; no screenshots or test-account evidence supplied. | Closed by explicit owner approval with evidence limitations and residual function-authorization review documented. No claim of independently verified full penetration test. Next active checkpoint 03.002. |\n\n| 03.002 | 28 Dec 2026 | Passive security umbrella: owner submitted 8/8 PASS, zero failures, covering public website/SEO, CANOPY login, applications, learner/staff journeys, private content, public talent/uploads, build hygiene and free-tier performance. Focused read-only technical checks confirmed 101/101 public tables have RLS, four owner-path avatar storage policies, and GitHub exclusions for .env, dist and .vercel. 42 anon-executable SECURITY DEFINER RPCs inventoried, not individually audited. Production bundle/source maps, Vercel configuration and independent performance comparison were not independently verified; no demonstrated critical defect in focused checks. No production, code, or database changes made. | CLOSED / OWNER APPROVED explicitly on 28 Dec 2026, accepting residual assurance limits. Do not reopen without demonstrated issue. Next active checkpoint 03.004; 03.003 already closed 27 Dec. |

| 03.004 | 28 Dec 2026 | API authentication, rate limiting and input validation: owner submitted 6/6 PASS, zero failures, zero untested, no feedback. Bounded read-only review found public-table RLS enabled, basic API input-size/field validation, bearer auth and course completion checks for protected feedback, and documented meeting API authentication. No confirmed critical defect. Comprehensive rate-limit behavior, individual privileged RPC role/ownership authorization, deployed revision parity and negative staging probes were not independently verified; retain as residual assurance limitations, not passed technical tests. No production/code/database changes. | CLOSED / OWNER APPROVED explicitly 28 Dec 2026. Do not reopen without demonstrated issue. Next active master checkpoint 03.009. |

| 03.009 | 28 Dec 2026 | Monitoring, backups and incident response: owner submitted 6/6 PASS, zero failed or untested, final feedback none. Owner observed Supabase 28 Dec 20:55:40 POST /rest/v1/rpc/canopy_get_my_opportunities HTTP 400 / P0001 'Learner access required.' Read-only inspection confirmed RPC intentionally rejects authenticated profiles without learner role; triggering account/role not independently established, so this is not a confirmed defect. Supabase project ACTIVE_HEALTHY and health advisor had no warning-or-higher issues at inspection. Vercel logs, backups/recovery availability, rollback, and incident ownership were owner-reported passes; actual restoration, incident drill, and rollback were not independently exercised. No production changes. | CLOSED / OWNER APPROVED explicitly 28 Dec 2026. Preserve limitations and log observation; do not reopen without demonstrated issue. Next active master checkpoint 03.010. |

| 03.010 | 29 Dec 2026 | Authorised penetration testing, remediation and deployment: owner submitted 6/6 PASS (authorisation boundaries; existing findings/remediation; input handling; deployment/rollback readiness; secrets/permissions/storage; release acceptance), zero failures, zero untested, final feedback none. Bounded read-only review: Supabase project ACTIVE_HEALTHY, health advisor no warning-or-higher findings, security advisor no critical findings. No invasive or comprehensive penetration test; no executed rollback; privileged RPC authorisation not exhaustively tested; production secrets/storage permissions not independently audited in full. These are residual assurance limits, not verified passes or reported failures. No production changes. | CLOSED / OWNER APPROVED explicitly 29 Dec 2026. Do not reopen without demonstrated issue. Next active: owner-requested pre-launch premium global UI/UX design gate, preceding Release 04.001. |

## Safe test-account cleanup — pending identification

Do not delete users merely because display names match. First list exact Auth user IDs, email addresses, cohort memberships, dependent records and ownership. Distinguish test-only identities from legitimate owner/staff accounts. Obtain explicit approval of the precise IDs and cleanup plan; then remove test-only records transactionally with a rollback/audit record. Never bulk-delete historical learner or staff records.
