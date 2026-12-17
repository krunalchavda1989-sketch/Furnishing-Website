# 16 — Security Maintenance Guide

1. **Dependency Patching:** Run `npm audit` weekly and before every release; test with `npm run lint` and `npm run build`.
2. **Secret Hygiene:** Never prefix private keys, service-role keys, or admin passwords with `VITE_`. Never commit `.env`.
3. **RLS Reviews:** Whenever adding a new table in `supabase/schema.sql`, enable RLS immediately and define explicit `SELECT` / `INSERT` / `UPDATE` / `DELETE` policies using `public.is_active_admin()`.
4. **Key Rotation:** Rotate `SUPABASE_SERVICE_ROLE_KEY` and admin credentials periodically or immediately upon suspected exposure.
