# 13 — Prioritized Security Remediation Plan (Phase 4)

**Status:** **AWAITING USER APPROVAL** before modifying source code, database schemas, dependencies, or deployment configs.

---

## Priority 1 — Critical Vulnerabilities
1. **Fix `SEC-001` & `SEC-004` (Remove Auth Bypass & Hardcoded Credentials):**
   - Remove the `(cleanEmail.includes('@') && pass.length >= 6)` bypass, hardcoded `'AtelierAdmin2026!'` fallback, and `VITE_ADMIN_DEFAULT_*` client reads in `src/lib/supabase.ts`.
   - Enforce real `supabase.auth.signInWithPassword` + `admin_users` active status check.
   - Rename `VITE_SUPABASE_SERVICE_ROLE_KEY` -> `SUPABASE_SERVICE_ROLE_KEY` in `.env`, `.env.example`, and `scripts/*.js` (and recommend rotating keys in Supabase Dashboard).
   - *Compatibility Risk:* Admin login will require a valid Supabase Auth account in the live Supabase project (cannot log in with arbitrary demo credentials).
2. **Fix `SEC-002` (Enforce Real Supabase Auth Session):**
   - Update `src/App.tsx`, `src/components/admin/AdminLoginPage.tsx`, and logout handlers to verify `supabase.auth.getSession()` / `onAuthStateChange` and call `supabase.auth.signOut()` on logout rather than trusting forged `localStorage` JSON.
3. **Fix `SEC-003` (Lock Down Supabase RLS Policies in `supabase/schema.sql`):**
   - Replace `FOR ALL USING (true)` and public `SELECT` on sensitive tables with a helper SQL function `public.is_active_admin()` checking `auth.role() = 'authenticated'` and `EXISTS (SELECT 1 FROM public.admin_users WHERE lower(email) = lower(auth.jwt()->>'email') AND status = 'Active')`.
   - Keep `SELECT` public on storefront catalog/CMS tables (`products`, `collections`, `projects`, `site_settings`, `showrooms`, `contact_settings`, `testimonials`, `brand_partners`, `story_settings`, `hero_slides`, `marketing_settings`, `atelier_experience`, `why_atelier_living`, `designers_architects_section`, `final_cta_section`, `home_section_layout`, `footer_settings`), and `INSERT`-only for `anon` on `contact_inquiries` and `newsletter_subscribers`.
   - *Compatibility Risk:* Must be applied in Supabase SQL Editor and requires admin users to authenticate via Supabase Auth.

## Priority 2 — High Vulnerabilities
4. **Fix `SEC-005` (Harden `MarketingRuntimeManager.tsx` & Validate Tracking IDs):**
   - Validate GA4/GTM (`G-`, `GTM-`) and Meta Pixel numeric IDs with strict regexes, and disable/sanitize unsafe arbitrary `<script>` injection (or gate behind explicit safe-tag sanitization).
5. **Fix `SEC-006` (Real Password Reset via Supabase Auth):**
   - Wire `AdminForgotPasswordModal.tsx` to `supabase.auth.resetPasswordForEmail`.
6. **Fix `SEC-007` (Patch `cross-spawn` Critical CVE):**
   - Run `npm audit fix` (or configure `overrides`) and verify `npm audit` = 0 vulnerabilities and `npm run build` passes.
7. **Fix `SEC-008` (HTTP Security Headers in `public/.htaccess`):**
   - Add `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Options -Indexes`, dotfile protection, and a compatible `Content-Security-Policy`.

## Priority 3 — Medium & Low Improvements
8. **Fix `SEC-009` & `SEC-010` (Upload & URL Sanitization):**
   - Restrict `ImageUploader.tsx` to `image/jpeg`, `image/png`, `image/webp`, `image/avif` (block `image/svg+xml`), and enforce `https:`/`http:` URL validation for `ImageUploader`, `Navbar`, `Footer`, and `FloatingWhatsApp`.
9. **Fix `SEC-011` (Anti-Spam Throttling + Honeypot):**
   - Add honeypot field and submission cooldown to `ContactPage.tsx` and `Footer.tsx`.
10. **Fix `SEC-013` & `SEC-014` (Logging Hygiene & `.env.example`):**
    - Gate verbose debug logs behind `import.meta.env.DEV`, update `.env.example`, and add automated security regression tests.
