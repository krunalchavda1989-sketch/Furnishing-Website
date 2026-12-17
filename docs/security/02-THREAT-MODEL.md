# 02 — Threat Model

## Key Assets
1. **Customer PII:** Names, emails, phone numbers, and project scopes in `contact_inquiries`, plus subscriber emails in `newsletter_subscribers`.
2. **Admin Accounts & Audit Trails:** `admin_users` and `admin_audit_logs`.
3. **Brand Storefront Integrity:** `site_settings`, `marketing_settings` (arbitrary JS injection capability), `products`, `collections`, `projects`, `footer_settings`, `home_section_layout`.
4. **Supabase Service Role Key:** Full database bypass credential stored in `.env` (`VITE_SUPABASE_SERVICE_ROLE_KEY`).

## Threat Actors & Scenarios
- **T1 — Unauthenticated Internet Attacker -> Admin Takeover:**
  - *Path:* Visits `/admin` and submits `any@email.com` + `123456` (hits `SEC-001` bypass) OR sets `localStorage.setItem('atelier_admin_session', ...)` (`SEC-002`).
  - *Impact:* Full CMS control, XSS injection via `AdminMarketingSuite`, PII export/deletion.
- **T2 — Direct PostgREST Attacker -> Mass PII Exfiltration & Defacement:**
  - *Path:* Extracts `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the public JS bundle and calls `/rest/v1/contact_inquiries?select=*` or `PATCH /rest/v1/marketing_settings` (`SEC-003`).
  - *Impact:* Exposes all customer inquiries/emails and enables persistent stored XSS on all visitors (`SEC-005`).
- **T3 — Malicious Admin / Compromised CMS -> Stored XSS via SVG or Code Injection:**
  - *Path:* Uploads an SVG containing `<script>` via `ImageUploader.tsx` (`SEC-009`) or injects `<script>` in `marketing_settings` (`SEC-005`).
- **T4 — Automated Bot -> Inquiry & Newsletter Spam:**
  - *Path:* Floods `contact_inquiries` / `newsletter_subscribers` with automated POST requests (no CAPTCHA, no rate limiting).
- **T5 — Supply-Chain / Build Host Attacker:**
  - *Path:* Exploits `cross-spawn@7.0.6` Windows command injection during build/CLI script execution (`SEC-007`).
