# QA 03.002 — Passive security umbrella (owner-scoped, 25 December 2026)

## Owner directive
Protect WOMATE's public website and CANOPY against unauthorized access, bulk scraping, opportunistic cloning and abusive automated traffic **without changing established workflows**. Do not reopen completed application validation, duplicate detection, receipt, login, payments or form limits. Do not introduce CAPTCHA, OTP, additional login steps, paid vendors, external network calls, polling, cron jobs, or aggressive IP/country blocks. Stay within free Vercel, Supabase and GitHub plans; avoid extra egress and database scans. Do not change robots.txt/SEO, routes, public content, UI, or UX without explicit approval.

## Zero-friction implementation track
1. **Build-time protection (preferred):** inspect production build artifacts and source maps. Ensure private keys, service-role tokens, internal documentation, database dumps, source maps and unpublished assets are not emitted into public static files. This requires no per-request overhead.
2. **Server/database permissions:** read-only audit of Supabase anonymous grants, RLS, SECURITY DEFINER functions, storage policies, and public response shapes. Tighten only demonstrably overbroad data access, with a minimal migration and regression proof; never restrict intentional public content or established workflows.
3. **Hosting controls:** inspect available no-cost built-in Vercel security features. Use only already-included passive protections that do not challenge ordinary users or change latency materially. No assumed WAF entitlement and no paid upgrade.
4. **Scraping realism:** keep intentionally public website pages and SEO indexable. Never claim that robots.txt prevents copying. Protect confidential records and unpublished content rather than blocking ordinary browsing.

## Mandatory regression gates
- Compare existing route, SEO, form, CANOPY learner/staff, public talent, upload and collaboration behavior before/after.
- No additional browser requests, network calls, scheduled jobs or runtime dependencies.
- Verify static build excludes sensitive files and source maps; confirm no server secrets in client bundle.
- Confirm RLS and grants preserve authorized access and public content.
- Keep QA 03.002 OPEN until actual checks and explicit owner closure.

## Current status
Planning/audit only. No passive protection change deployed; no Vercel firewall access available. Previous staged form-rate-limit proposal was withdrawn as out of scope. Existing application protections remain untouched.
