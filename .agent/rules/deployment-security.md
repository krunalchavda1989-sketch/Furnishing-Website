---
trigger: always_on
description: Mandatory deployment, secrets management, HTTP headers, and dependency security rules.
---

# Deployment & Infrastructure Security Rules

1. **Secret Management:**
   - `.env` must remain in `.gitignore` and never be committed to Git.
   - `.env.example` must contain placeholder values only.
   - Never prefix server/admin secrets (`SUPABASE_SERVICE_ROLE_KEY`, database passwords, API secrets) with `VITE_`.
2. **HTTP Security Headers (`public/.htaccess`):**
   - Maintain `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security` (over HTTPS), and a compatible `Content-Security-Policy`.
   - Keep `Options -Indexes` enabled and block direct web access to dotfiles (`.env`, `.git`).
3. **Dependency Security:**
   - Run `npm audit` when adding or updating packages and resolve Critical/High CVEs before release without blindly breaking compatibility.
4. **No Unauthorized Production Changes:** Never modify live server configs or deploy/push to production without explicit authorization.
5. **Audit Trail:** Update `docs/security/17-SECURITY-CHANGELOG.md` whenever security-sensitive code, schema, headers, or dependencies change.
