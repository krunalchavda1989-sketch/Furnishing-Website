# 07 — Database Security Audit

## Engine & Schema
- **Database:** Supabase PostgreSQL (`supabase/schema.sql`, 21 tables).
- **Query Layer:** `@supabase/supabase-js` PostgREST client (`src/lib/supabase.ts`), using parameterized query builder methods (`.eq()`, `.select()`, `.upsert()`, `.delete()`). No raw SQL string concatenation exists in `src/`.

## Findings
1. **Open RLS (`SEC-003` — CRITICAL):** All 21 tables enable RLS (`ENABLE ROW LEVEL SECURITY`) but immediately grant `USING (true)` / `WITH CHECK (true)` for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
2. **Service Role Key Naming (`SEC-004` — CRITICAL):** `.env` uses `VITE_SUPABASE_SERVICE_ROLE_KEY` for `scripts/push-schema.js` and `scripts/test-and-seed-supabase.js`. While not referenced in `src/`, the `VITE_` prefix risks accidental client bundling.
3. **Audit Log Tampering:** `admin_audit_logs` allows `FOR DELETE USING (true)`, letting anyone delete audit history.

## Recommendations
- Lock down RLS on all 21 tables; disallow `DELETE` on `admin_audit_logs` for non-service-role clients (or restrict to verified Super Admin).
- Rename `VITE_SUPABASE_SERVICE_ROLE_KEY` to `SUPABASE_SERVICE_ROLE_KEY` in `.env`, `.env.example`, and `scripts/*.js`.
