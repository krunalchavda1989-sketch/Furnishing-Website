# 10 — Infrastructure & Deployment Security Audit

## Inspected Configuration
- `public/.htaccess` (copied to `dist/.htaccess` during `npm run build`)
- `vite.config.ts`
- `.gitignore` & `.env` tracking (`git ls-files .env` confirmed `.env` is not tracked in git)

## Findings
1. **Missing Security Headers (`SEC-008` — HIGH):** `public/.htaccess` only configures SPA `mod_rewrite` rules. Missing `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy`.
2. **Directory Listing & Dotfile Protection:** Not explicitly disabled in `public/.htaccess` (`Options -Indexes` and dotfile deny rules missing).
3. **Unverified Live Server Controls (`SEC-015` — Not Verified):** Live TLS cipher suite, HTTP->HTTPS redirect at edge/host, server version headers, and firewall rules are outside the repository and marked **Not Verified**.

## Recommendations
- Add `mod_headers` security headers, `Options -Indexes`, and dotfile/hidden-file access restrictions to `public/.htaccess`.
