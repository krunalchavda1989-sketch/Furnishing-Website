# 15 — Production Security Checklist

- [ ] Remove demo authentication bypass and hardcoded admin credentials (`SEC-001`, `SEC-004`)
- [ ] Enforce Supabase Auth JWT session verification on `/admin` (`SEC-002`)
- [ ] Apply least-privilege RLS policies in Supabase SQL Editor (`SEC-003`)
- [ ] Rename `VITE_SUPABASE_SERVICE_ROLE_KEY` to `SUPABASE_SERVICE_ROLE_KEY` and rotate keys (`SEC-004`)
- [ ] Enable MFA and strong password policy in Supabase Auth Dashboard
- [ ] Harden `MarketingRuntimeManager.tsx` and tracking ID validation (`SEC-005`)
- [ ] Wire real `supabase.auth.resetPasswordForEmail` flow (`SEC-006`)
- [ ] Patch `cross-spawn` CVE and verify `npm audit` = 0 (`SEC-007`)
- [ ] Deploy updated `public/.htaccess` with security headers and `Options -Indexes` (`SEC-008`)
- [ ] Restrict `ImageUploader.tsx` MIME types (block SVG) and validate external URLs (`SEC-009`, `SEC-010`)
- [ ] Verify HTTPS enforcement and TLS configuration on live hosting server
