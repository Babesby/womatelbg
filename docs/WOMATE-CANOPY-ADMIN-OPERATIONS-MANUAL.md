# WOMATE CANOPY — Administrator Operations Manual
**Status:** DRAFT FOR OWNER REVIEW · **Checkpoint:** 04.009 · **Prepared:** 29 December 2026
**Scope:** WOMATE public programmes and CANOPY administration. This is an internal operational reference, not a replacement for approved academic handbooks or the active QA register.

> **Safety and verification:** Screens, privileges, cohort applicability and deployed behaviour must be checked with an authorised account before operational use. Do not use this manual to bypass access controls, activate admissions, send bulk communications, alter production data, or execute a recovery. When a control is missing, stop and report it rather than improvising.

## 1. Ownership and source of truth
- The active QA and owner acceptance source is [WOMATE-ACTIVE-MANUAL-QA.md](./WOMATE-ACTIVE-MANUAL-QA.md). Close a checkpoint only with explicit owner approval and retain evidence in its closure ledger.
- Existing approved programme handbooks, lesson material, assessment instructions, participant guidance and historic closures remain unchanged. This manual cross-references them; it does not reapprove or rewrite them.
- Admin operational owner, backup owner, incident escalation contacts, documentation review cadence and deputy approver: **TO BE CONFIRMED BY WOMATE OWNER**. Do not publish personal contact information in this repository.
- Each operational change needs a dated record: environment, cohort, authorised role, action, expected and actual result, evidence reference, reviewer and owner decision.

## 2. Access, roles and cohort isolation
1. Sign in through the current CANOPY entry point using an authorised individual account. Never share credentials or session tokens.
2. Navigate from the live CANOPY sidebar; admin functions are conditional on role and selected cohort. Confirm the visible cohort before acting.
3. Source navigation includes `/canopy/manage` (Operations), `/canopy/manage/access`, `/canopy/manage/reviews`, `/canopy/manage/attendance`, `/canopy/manage/certificates`, `/canopy/manage/communications`, `/canopy/manage/reports`, and `/canopy/manage/team-access`. These are source-defined paths, **not independently verified deployed routes**.
4. The **Programme documentation** link `/canopy/manage/staff-handbooks` is conditional on administrator role and selected Asia 2027 cohort. Do not assume all staff or other cohorts can access it.
5. Before creating, updating or revoking access, check authorised identity, role, programme/cohort and scope. Use an approved test account for negative access tests; never inspect another participant's private records without authorisation.
6. If an expected page or role is missing, capture route, role, cohort and error; classify as unverified/partial rather than granting wider permissions.

## 3. Admissions, selection and communications
- Admin navigation exposes `/canopy/manage/admissions` for applicable nonlegacy cohorts, `/canopy/manage/communications`, and `/canopy/manage/selection-codes`. Availability varies by role/cohort.
- Before any admissions action, verify the official cohort configuration, dates, intake status, applicant record and authorised decision-maker. **Do not activate a cohort or issue selection codes as part of a documentation check.**
- For communications, validate recipient scope and message content with the owner; use a consented test recipient for QA. Avoid real bulk messages and unintended partner/internal address disclosure.
- Preserve admissions audit trails and reasons for decisions. Archive/restore only through approved UI flows, never ad hoc SQL.
- Escalate unexpected duplicate applications, access denial, missing records, failed notifications or cross-cohort results without repeating potentially harmful actions.

## 4. Academic operations and completion
- Source-defined admin functions include weekly schedules (`/canopy/manage/schedule-2027`, conditional), assignment reviews, attendance, evaluations, certificates, graduate registry and reports.
- Confirm the selected programme and module before updating a schedule, reviewing work, recording attendance or approving a certificate.
- Record review decisions and participant feedback through the intended workflow. Check saved state after refresh only when doing so is safe.
- Do not issue completion credentials solely on the basis of a page view or quiz click. The documented cohort blueprint requires manual validation of programme requirements and approval.
- Keep 2026 Cohort 2 and 2027 programme records isolated. Some legacy administrative modules are not established as fully ported to 2027.
- Courses and masterclasses have distinct approval and publication rules; do not enable disabled payment/enrolment flows or treat draft courses as published.

## 5. Programme documentation and handbook lifecycle
- Source implementation: `src/canopy/CanopyStaffHandbooks.jsx` and RPCs `womate_asia_document_list`, `womate_asia_document_change`, `womate_asia_document_history` via `src/canopy/canopyLearningApi.js`.
- The interface supports document search, audience/category filters, viewing, administrator revision, draft approval, history and PDF download. Source visibility rules differ for participants, coordinators, staff and administrators.
- For a proposed revision: confirm the document ID, audience, cohort and current version; draft only approved changes; review the draft; obtain the required content approval; then use the existing approval action. Check the new status/version and the authorised audience's view.
- Preserve the original approved educational content and prior versions. A draft is not automatically a published handbook.
- Read-only database inventory on 29 December 2026: 19 distinct document IDs, 54 versions, of which 28 approved and 26 draft. Counts are historical observations, not an ongoing monitoring guarantee.
- Downloading a PDF in source is implemented, but actual deployed output and document access controls still require authorised browser QA.

## 6. Reporting, privacy and audit
- Source-defined reports: `/canopy/manage/reports`; additional programme-specific reporting and registry modules may be present.
- Verify report cohort, reporting period, source definitions and access role. Do not export personally identifiable information into public files or third-party channels.
- Keep private operational notifications separate from communications visible to institutional partners. Share only minimum necessary information.
- For incidents and defects, log time, affected feature, cohort, severity, observed behaviour, anonymised evidence, authorised investigator and resolution/retest. Never commit secrets, access tokens or raw applicant datasets.

## 7. Incident response and escalation — proposed procedure, pending owner ratification
1. **Identify and contain:** Record symptoms, time, affected roles/cohorts and impact. Do not run destructive fixes or repeatedly trigger failing bulk operations.
2. **Escalate:** Notify the designated internal incident owner through the approved private channel. **Named incident owner and channel not yet confirmed.**
3. **Preserve evidence:** Save redacted error messages, audit references and relevant status information. Do not expose personal data.
4. **Assess impact:** Determine whether authentication, admissions, programme operations, uploaded files or communications are affected.
5. **Plan recovery:** Require explicit owner approval for any write, deployment rollback, credential rotation or restore; assess data loss and downstream effects.
6. **Verify and close:** Test only approved recovery steps with role/cohort boundaries; record expected versus actual and owner signoff.
- This section is a proposed process, not proof that an approved incident-response policy or on-call arrangement exists.

## 8. Disaster recovery — inherited risk from closed checkpoint 04.008
- 04.008 was closed by explicit owner risk acceptance, **not** by successful recovery testing.
- Owner dashboard evidence reported database backups as upgrade-required or unavailable and **no separate uploaded-file backup**.
- Database metadata and an ACTIVE_HEALTHY project do not establish that database records, Auth accounts, file bytes or service configurations can be recovered.
- Do **not** initiate a production restore, destructive recovery drill, paid upgrade or new infrastructure service based on this manual.
- Before declaring disaster readiness, obtain independently recoverable database and Storage copies, documented retention and owners, an isolated restoration exercise, Auth/role/cohort checks, operational service restoration evidence, and agreed recovery point/time objectives.
- Track this accepted risk in operational governance without reopening the closed QA checkpoint unless the owner expressly requests a new review.

## 9. Routine checks and staff handover
**At the start of an authorised operations session:** confirm account, role, cohort and relevant dashboard; review unresolved incidents and pending approvals without exposing private data.

**Before a consequential action:** verify authorisation, affected cohort, expected outcome, recipient/data scope and whether owner approval is required.

**At handover:** record current cohort, pending admissions/reviews/certificates, scheduled communications, outstanding support cases, unresolved defects, accepted risks, documentation versions and the next responsible person. Store evidence in approved internal locations, not public repositories.

**Periodic governance (cadence pending owner approval):** review access and documentation accuracy, changes in programme configuration, security/privacy incidents, backup availability and operational ownership. Avoid new polling, background jobs or costly services.

## 10. Verification and open decisions for 04.009
The following remain **not independently verified** and must not be marked Passed merely because this draft exists:
- Authenticated live route parity, navigation and role/cohort visibility.
- Accuracy and completeness of each instruction against deployed administrator workflows.
- End-to-end draft/revision/approval/history/PDF lifecycle using consented test material.
- Completeness of incident escalation contacts, ownership, backup responsibilities, RPO/RTO and handover signoff.
- Owner editorial approval and publication/visibility decision for this manual.

**Owner review requested:** confirm the manual's operational scope, accountable roles, escalation channel, review cadence and whether this repository document should remain the internal canonical manual. Do not automatically copy it into the live programme-document database.

## References
- [CANOPY 2027 implementation notes](./canopy-courses-and-2027-cohorts.md)
- [Active Master QA register](./WOMATE-ACTIVE-MANUAL-QA.md)
- [Historic CANOPY operations SQL application notes](../CANOPY_OPERATIONS/README_APPLY.md) — historical technical reference, **not** an instruction to reapply migrations.
- Source: `src/canopy/CanopyApp.jsx`, `CanopyAdminNavigation.jsx`, `CanopyStaffHandbooks.jsx`, `canopyLearningApi.js`.
