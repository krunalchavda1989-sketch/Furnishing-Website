# 05 — Authorization & Access Control Audit

## Current Implementation
- **Route Guard:** `src/App.tsx:307-317, 540-545` renders `AdminDashboard` if `adminUser` state is truthy.
- **Database Access Control:** `supabase/schema.sql` RLS policies across all 21 tables.

## Findings
1. **Client-Side-Only Session (`SEC-002` — CRITICAL):** `src/App.tsx:308` reads `localStorage.getItem('atelier_admin_session')` and trusts the parsed JSON directly. No server-side or Supabase JWT verification occurs.
2. **Open RLS Policies (`SEC-003` — CRITICAL):** Every table in `supabase/schema.sql` allows `FOR ALL USING (true)` or `FOR SELECT USING (true)` to anonymous requests using `VITE_SUPABASE_ANON_KEY`.
3. **Missing Role Verification:** `admin_users` table is not enforced via Postgres RLS (`auth.uid()` / `auth.jwt()`).

## Recommendations
- Verify `supabase.auth.getSession()` on app load and subscribe to `supabase.auth.onAuthStateChange`.
- Replace `USING (true)` policies in `supabase/schema.sql` with authenticated admin checks (`auth.role() = 'authenticated'` and `EXISTS (SELECT 1 FROM public.admin_users WHERE email = auth.jwt()->>'email' AND status = 'Active')`).
