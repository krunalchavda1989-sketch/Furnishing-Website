# 04 — Authentication Audit

## Current Implementation
- **Login UI:** `src/components/admin/AdminLoginPage.tsx`
- **Auth Logic:** `loginAdminWithSupabase` in `src/lib/supabase.ts:97-185`
- **Password Reset UI:** `src/components/admin/AdminForgotPasswordModal.tsx`

## Findings
1. **Demo Auth Bypass (`SEC-001` — CRITICAL):** `src/lib/supabase.ts:165-168` accepts `(cleanEmail.includes('@') && pass.length >= 6)` as a valid `Master Curator` login whenever Supabase Auth fails or is offline.
2. **Hardcoded Fallback Password (`SEC-004` — CRITICAL):** `src/lib/supabase.ts:101-102` defaults to `'admin@atelier-living.com'` / `'AtelierAdmin2026!'` and reads `VITE_ADMIN_DEFAULT_PASSWORD` into client JS.
3. **Fake Password Reset (`SEC-006` — HIGH):** `AdminForgotPasswordModal.tsx` simulates OTP sending and password reset with `setTimeout` without calling `supabase.auth.resetPasswordForEmail`.
4. **Brute-Force / MFA / Password Policy:** Delegated to Supabase Auth when configured, but bypassed by the local fallback. Live Supabase Auth MFA & password policy settings are **Not Verified**.

## Recommendations
- Authenticate strictly via `supabase.auth.signInWithPassword`.
- Remove all fallback/demo credential checks and `VITE_ADMIN_DEFAULT_*` variables.
- Enable MFA (TOTP) and strong password requirements in the Supabase Dashboard.
- Wire `AdminForgotPasswordModal` to `supabase.auth.resetPasswordForEmail`.
