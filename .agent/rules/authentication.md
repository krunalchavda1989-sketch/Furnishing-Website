---
trigger: always_on
description: Mandatory authentication security rules (no demo bypasses, no hardcoded passwords, real Supabase Auth flows).
---

# Authentication Security Rules

1. **No Demo/Fallback Bypasses:** Never implement fallback login logic (such as accepting arbitrary emails/passwords or client-side default passwords) in `src/lib/supabase.ts` or any auth module.
2. **Server-Verified Auth Only:** All admin/protected logins must authenticate via `supabase.auth.signInWithPassword` (or equivalent server-verified provider) and verify active account status against `admin_users` on the server/RLS.
3. **No Hardcoded Credentials:** Never embed default admin emails/passwords or `VITE_ADMIN_DEFAULT_*` in client code.
4. **Secure Password Recovery:** Password resets must use `supabase.auth.resetPasswordForEmail` with verified recovery tokens—never simulated `setTimeout` / client-only OTP checks.
5. **Account Enumeration & Error Hygiene:** Return generic authentication failure messages without disclosing whether an email exists.
6. **Session Lifecycle:** Verify active sessions via `supabase.auth.getSession()` / `onAuthStateChange` and revoke sessions on logout via `supabase.auth.signOut()`.
7. **Audit Logging:** Record admin login successes, failures, and password changes in `admin_audit_logs` without logging passwords or tokens.
