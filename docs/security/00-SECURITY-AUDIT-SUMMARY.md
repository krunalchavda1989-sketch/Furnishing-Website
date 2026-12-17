# 00 — Security Audit Executive Summary

**Project:** Atelier Living (`furnishing-website`)
**Audit Date:** 2026-12-17
**Audit Scope:** Full-stack codebase, database schema (`supabase/schema.sql`), dependencies (`package.json` / `package-lock.json`), deployment config (`public/.htaccess`, `vite.config.ts`), and scripts (`scripts/*.js`, `db.js`).
**Standards Applied:** OWASP Top 10 (2021), OWASP API Security Top 10 (2023), OWASP ASVS Level 2 / Level 3 (Auth & Access Control), CWE Top 25, NIST SSDF, CIS Benchmarks (where applicable).
> Note: This audit is an internal engineering assessment and does **not** constitute formal compliance certification.

---

## Production Readiness Assessment

**Status:** **NOT READY FOR PRODUCTION** (Critical & High blockers present).

The application is a client-side React 19 + Vite 8 SPA backed directly by Supabase (PostgREST + Supabase Auth). While public storefront browsing works cleanly, the administrative and database security boundaries currently rely on client-side checks, a demo authentication bypass, and completely open Row Level Security (`USING (true)`) policies.

---

## Security Scorecard (100-Point Internal Metric)

| Category | Weight | Current Score | Expected After Remediation | Notes |
|---|---:|---:|---:|---|
| Authentication | 12 | 1 | 11 | Critical login bypass (`pass.length >= 6`), hardcoded fallback credentials, fake password reset |
| Authorization | 15 | 1 | 14 | Client-side-only `localStorage` session check; open Supabase RLS `FOR ALL USING (true)` |
| API Security | 12 | 2 | 10 | Direct PostgREST exposure without role-gated RLS or rate limiting |
| Database Security | 10 | 2 | 9 | Parameterized PostgREST queries, but unrestricted RLS on `admin_users`, `contact_inquiries`, `newsletter_subscribers` |
| Input Validation | 10 | 4 | 9 | Client-only validation; SVG upload & raw `<script>` injection in `MarketingRuntimeManager` |
| Session Security | 8 | 1 | 7 | `localStorage` `atelier_admin_session` forged easily; no Supabase Auth JWT verification on mount |
| Infrastructure Security | 8 | 3 | 7 | No HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`) in `public/.htaccess`; live server TLS/WAF not verified |
| Dependency Security | 5 | 2 | 5 | 1 Critical CVE (`cross-spawn` 7.0.6 via `@react-three/drei` -> `cross-env`) |
| Data Privacy | 5 | 1 | 5 | PII (`contact_inquiries`, `newsletter_subscribers`) readable by `anon` key via open `SELECT` RLS |
| Business Logic Security | 5 | 2 | 4 | Unauthenticated spam/bulk delete/overwrite possible on CMS & inquiry tables |
| Tenant Isolation | 5 | N/A (5/5 normalized) | N/A | Single-tenant brand storefront + single admin portal (no multi-tenant architecture) |
| Logging and Monitoring | 5 | 2 | 4 | `admin_audit_logs` exists, but is publicly readable/deletable via open RLS |
| **Total (Applicable Normalized)** | **100** | **22 / 95 (23.2%)** | **85 / 95 (89.5%)** | Tenant Isolation (5 pts) excluded as N/A |

- **Audit Coverage:** ~92% of application source, schema, and build config inspected; live hosting server (Apache/CDN/TLS) marked **Not Verified**.
- **Vulnerability Counts:**
  - **Critical:** 4
  - **High:** 4
  - **Medium:** 4
  - **Low:** 2
  - **Informational:** 2

---

## Top Priority Findings (Summary)

1. **SEC-001 (CRITICAL):** Unconditional Admin Authentication Bypass (`src/lib/supabase.ts:165-168`) — any email with `@` and password >= 6 chars logs in as `Master Curator`.
2. **SEC-002 (CRITICAL):** Client-Side-Only Session & Forged Admin Access (`src/App.tsx:308`, `src/components/admin/AdminLoginPage.tsx:34`) — `localStorage` JSON object grants `/admin` access without server/JWT verification.
3. **SEC-003 (CRITICAL):** Unrestricted Supabase RLS Policies (`supabase/schema.sql`) — `FOR ALL USING (true)` & `FOR SELECT USING (true)` allow anonymous attackers using the public anon key to read PII (`contact_inquiries`, `newsletter_subscribers`, `admin_users`, `admin_audit_logs`) and tamper with all CMS tables.
4. **SEC-004 (CRITICAL):** `VITE_`-Prefixed Secrets in `.env` & Hardcoded Fallback Admin Password (`src/lib/supabase.ts:101-102`, `.env`) — `VITE_ADMIN_DEFAULT_PASSWORD` and `VITE_SUPABASE_SERVICE_ROLE_KEY` risk client bundle exposure.
5. **SEC-005 (HIGH):** Stored XSS via Unsanitized Custom Code Injection (`src/components/marketing/MarketingRuntimeManager.tsx:278-315`) & Open `marketing_settings` RLS.
6. **SEC-006 (HIGH):** Simulated / Non-Functional Admin Password Reset (`src/components/admin/AdminForgotPasswordModal.tsx:25-61`).
7. **SEC-007 (HIGH):** Critical Dependency Vulnerability in `cross-spawn@7.0.6` (`npm audit`: `GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f`).
8. **SEC-008 (HIGH):** Missing HTTP Security Headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) in `public/.htaccess`.

---

## Next Step (Phase 4 Gate)

Per the audit workflow, **all source code, schema, dependency, and deployment modifications are paused pending user approval** of [13-SECURITY-REMEDIATION-PLAN.md](13-SECURITY-REMEDIATION-PLAN.md).
