---
trigger: always_on
description: Mandatory core project-level security rules for all features, refactors, migrations, and API changes.
---

# Core Project Security Rules

These rules are mandatory for all future feature development, bug fixes, refactoring, database migrations, and API implementations in this repository.

## Mandatory Engineering Principles
1. **Security First:** Consider threat model, attack surface, and trust boundaries before implementing any feature.
2. **Server-Side Enforcement:** Never rely on frontend/UI restrictions or `localStorage` as security controls. Enforce authentication, authorization, and business rules on the server / database (Supabase Auth + Postgres RLS).
3. **Least Privilege & Deny-by-Default:** Deny access unless explicitly permitted for a verified role/owner.
4. **Never Weaken Security:** Never disable RLS, bypass auth checks, add fallback/demo credentials, or suppress security warnings to simplify implementation.
5. **Secrets & PII Protection:** Never hardcode secrets, never prefix private/service-role keys with `VITE_`, and never log or expose private customer PII (`contact_inquiries`, `newsletter_subscribers`, `admin_users`, `admin_audit_logs`) to unauthorized callers or logs.
6. **Input Validation & Parameterization:** Validate all user-controlled inputs and protect all database queries against injection.
7. **Payments & Subscriptions:** If added in the future, verify all prices, discounts, webhook signatures, and payment statuses server-side.
8. **Dependency Hygiene:** Check new or updated dependencies with `npm audit` for known CVEs before completing work.
9. **Security Tests & Documentation:** Add/update regression tests for sensitive operations and update `docs/security/17-SECURITY-CHANGELOG.md` (and affected `docs/security/*` docs) whenever security-sensitive functionality changes.

## Pre-Completion Security Gate
Before marking any future development task complete, verify:
- [ ] Authentication & Authorization
- [ ] Input validation & Data exposure
- [ ] Database security & Tenant isolation (if applicable)
- [ ] Business logic security
- [ ] Dependency security (`npm audit`) & Automated tests
If any check fails, fix the issue before completing the task.
