# WOMATE Canopy — Pragmatic release progression (27 December 2026)

## Owner direction
Stop expanding 03.004 into further security-audit subphases. Prioritize functioning user journeys, avoid modifying unrelated working code, fix demonstrated critical blockers, and move through the **existing** master roadmap. Technical-only checks do not require manual owner testing.

## Deferred technical findings — preserved, not closed
- 03.004.01–03.004.03 technical baseline and RPC inventory: `docs/checkpoints/RELEASE-03-004-API-SECURITY-BASELINE-20261227.md`, `RELEASE-03-004-02-PRIVILEGED-RPC-CLASSIFICATION.md`, `RELEASE-03-004-03-RPC-DEPENDENCIES-AND-VERIFICATION.md`.
- 41 anonymous-executable security-definer RPCs classified; caller tracing incomplete; selected-card code/attempt controls, delegated helper behavior, public rate limits and independent role-boundary testing remain follow-up.
- No confirmed exploit established in this review; no database grants, production policies or working user flows changed. Reopen only for a demonstrated critical defect, actual incident, or specifically scheduled security work.
- **Master register remains authoritative**: `03.002` anti-scraping, `03.003` protected curriculum/IP, `03.004` API security all remain listed open. Do not imply that operational workstream `03.003.04` closed master `03.003`.

## Next functionality-focused work: master 03.003 — Protected curriculum and intellectual property
Master 03.002 is chronologically first open but is a security checkpoint; defer its deep audit under the owner's direction rather than mark it passed. Prioritize 03.003 as the next functionality-focused checkpoint; this is a **work sequencing decision**, not master checkpoint closure.

### Existing implementation evidence
- `src/canopy/CanopyCourses.jsx` implements course library, locked previews, lesson reader, completion and assessment submission, and expert authoring UI.
- `src/learning/ExpertPublicCourses.jsx` reads `womate_course_public_catalog` to display approved expert masterclasses.
- `docs/canopy-courses-and-2027-cohorts.md` describes short courses as Coming Soon with payment/enrolment disabled, and expert masterclasses as private drafts requiring manual approval. Do not mistake intentionally disabled enrolment for a defect.
- No authenticated end-to-end testing was performed in this checkpoint, and no changes to application code were made.

## Practical next implementation step
Review the existing course API role/ownership gates and the actual 03.003 functional expectations. Fix only a demonstrated defect affecting intended learner/instructor/admin access or curriculum privacy; otherwise record ready/deferred and move to the next master checkpoint. No blanket redesign, broad audit, or speculative feature work. User-facing approval controls should be buttons.
