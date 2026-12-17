---
trigger: always_on
description: Mandatory database and Supabase PostgreSQL security rules (strict RLS, parameterization, safe migrations).
---

# Database Security Rules

1. **Strict RLS on Every Table:** Every table in `supabase/schema.sql` must have `ENABLE ROW LEVEL SECURITY` and least-privilege policies. Never use `FOR ALL USING (true)` or `FOR SELECT USING (true)` on sensitive or admin-managed tables.
2. **Parameterized Queries Only:** Use `@supabase/supabase-js` query builders or parameterized SQL (`$1`, `$2`). Never concatenate user input into SQL strings.
3. **Least-Privilege Keys:** Frontend code must only ever use `VITE_SUPABASE_ANON_KEY`. `SUPABASE_SERVICE_ROLE_KEY` must never have a `VITE_` prefix and may only be used in trusted server/CLI contexts.
4. **Audit Log Integrity:** `admin_audit_logs` must be append-only for normal admin operations; prevent anonymous reads/writes/deletes.
5. **Safe Migrations:** Never run destructive migrations (`DROP TABLE`, `TRUNCATE`, unguarded `DELETE`) against production without explicit user approval and backup verification.
6. **Schema Constraints:** Enforce `NOT NULL`, `UNIQUE`, `CHECK`, and foreign-key constraints in SQL rather than relying solely on UI validation.
