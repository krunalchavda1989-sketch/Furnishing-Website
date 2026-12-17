# 06 — API Security Audit

## API Surface
The application has no custom Node/Express backend; all API calls go directly from the browser to Supabase PostgREST (`/rest/v1/*`) and Supabase Auth (`/auth/v1/*`) via `@supabase/supabase-js`.

## Findings
- **Unauthenticated Read/Write via Anon Key (`SEC-003` — CRITICAL):** Because `VITE_SUPABASE_ANON_KEY` is intentionally public in browser apps, security relies 100% on RLS. Open `USING (true)` policies expose all CRUD endpoints without authentication.
- **No Rate Limiting on Public Inserts (`SEC-011` — MEDIUM):** `contact_inquiries` and `newsletter_subscribers` accept unlimited anonymous `POST` requests.
- **Excessive Data Exposure:** `SELECT *` on `admin_users`, `admin_audit_logs`, `contact_inquiries`, and `newsletter_subscribers` is permitted for `anon`.

## Recommendations
- Enforce strict least-privilege RLS on every PostgREST table.
- Return only minimal fields needed for public storefront rendering.
- Add client-side submission throttling/honeypot and server/Edge rate limiting where supported.
