# QA 03.002 — Anti-bot and scraping coverage (implementation audit)

Date: 25 Dec 2026. Status: PARTIAL, NOT ACCEPTED. This file is not evidence of a WAF deployment.

## Existing verified controls
- Asia applicant receipt RPC uses private ten-minute rate counters (8 per receipt, 5,000 global) and identity/email duplicate checks. The functions exist in production Supabase.
- Public storage image uploads use authenticated owner-path policies.
- Public robots.txt discourages crawlers from CANOPY and application paths. **robots.txt is voluntary and does not stop malicious scraping.**

## Required enforcement before calling site-wide protection implemented
1. In the Vercel production project, enable/configure available Firewall/WAF bot and rate-limiting controls for automated abusive traffic. Use managed challenges and conservative rules first; verify plan entitlement and avoid blanket country/IP blocking. Preserve legitimate public content and applications. Confirm settings via actual dashboard/API evidence, not repo config.
2. Inventory all public Supabase RPC endpoints. Requests go directly from browsers to Supabase; a Vercel WAF alone does not protect them. Review every anonymous SECURITY DEFINER RPC for least privilege, response minimization, ownership checks, and bounded query/response behavior. Implement database-side throttles for sensitive mutating endpoints after isolated regression tests.
3. For sensitive data, enforce authorization at the database, not robots.txt or frontend routing. Keep intended public catalogue and SEO content accessible.
4. Test approved fixtures in staging: normal users, invalid requests, bounded repeated attempts, shared networks, unauthorized roles, and cooldown recovery. No aggressive load tests in production.

## Evidence still required
- Vercel firewall configuration screenshot or API export, rules and observed actions.
- Per-endpoint Supabase RPC review, security tests, and proof no cross-cohort regression.
- Browser/device testing and QA owner sign-off.

No claim of universal scraping prevention: publicly served content can always be copied by determined visitors. Aim to protect private data and raise the cost of abusive automation.
