---
trigger: always_on
description: Mandatory authorization and access control rules (deny-by-default, server-side RBAC, no client-only guards).
---

# Authorization & Access Control Rules

1. **Deny-by-Default:** Every protected route, admin action, and database mutation must deny access unless explicitly authorized.
2. **Never Trust Client State:** Do not treat React state, URL routing, or `localStorage` (`atelier_admin_session`) as an authorization boundary.
3. **Server/Database Enforcement:** Every privileged read/write/delete in Supabase (`products`, `collections`, `projects`, `site_settings`, `marketing_settings`, `contact_inquiries`, `newsletter_subscribers`, `admin_users`, `admin_audit_logs`, etc.) must be enforced by Postgres Row Level Security (RLS) checking `auth.role() = 'authenticated'` and active admin membership.
4. **Object & Function Level Authorization:** Verify role/ownership on every operation to prevent BOLA/IDOR, BFLA, horizontal/vertical privilege escalation, and mass assignment.
5. **PII Access Restriction:** Anonymous (`anon`) callers must never be able to `SELECT`, `UPDATE`, or `DELETE` `contact_inquiries`, `newsletter_subscribers`, `admin_users`, or `admin_audit_logs`.
