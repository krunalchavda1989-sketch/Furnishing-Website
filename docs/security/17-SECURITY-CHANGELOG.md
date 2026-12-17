# 17 — Security Changelog

## 2026-12-17 — Phase 5–7 Security Remediation (`security/remediation-2026-12`)
- **Authentication (`SEC-001`, `SEC-004`, `SEC-006`):** Removed demo login bypass (`pass.length >= 6`), hardcoded `'AtelierAdmin2026!'` fallback, and `VITE_ADMIN_DEFAULT_*` client reads in `src/lib/supabase.ts`. Enforced `supabase.auth.signInWithPassword` + active `admin_users` verification. Wired `AdminForgotPasswordModal.tsx` to `supabase.auth.resetPasswordForEmail`.
- **Session & Authorization (`SEC-002`):** Replaced `localStorage` `atelier_admin_session` trust in `src/App.tsx` and `src/components/admin/AdminLoginPage.tsx` with `getVerifiedAdminSession()`, `onAuthStateChange`, and `logoutAdminFromSupabase()`.
- **Database RLS (`SEC-003`):** Added `public.is_active_admin()` (`SECURITY DEFINER`) in `supabase/schema.sql` and locked down all 21 tables (restricting PII reads and all admin mutations to verified active admins).
- **XSS, Upload, URL, & Anti-Spam (`SEC-005`, `SEC-009`, `SEC-010`, `SEC-011`):** Created `src/utils/security.ts` and integrated tracking ID validation + HTML sanitization in `MarketingRuntimeManager.tsx`, raster-only upload allowlists (blocking SVG) in `ImageUploader.tsx`, `https:`/`http:` URL validation in `Navbar.tsx` and `Footer.tsx`, and submission cooldowns in `ContactPage.tsx` and `Footer.tsx`.
- **Infrastructure & Dependencies (`SEC-007`, `SEC-008`):** Fixed `cross-spawn` critical CVE via `npm audit fix` (`0 vulnerabilities`). Hardened `public/.htaccess` with `Options -Indexes`, dotfile blocking, and security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- **Tests & Rules:** Added `tests/security.test.mjs` (`7/7` passing) and permanent project security rules in `.agent/rules/`.

## 2026-12-17 — Initial Comprehensive Security Audit (Phases 1–4)
- Completed full-stack codebase, schema, dependency, and deployment configuration audit.
- Created `docs/security/` audit documentation (`00` through `17`) and `SECURITY.md`.
