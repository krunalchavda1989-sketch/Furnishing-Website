---
trigger: always_on
description: Mandatory tenant isolation rules (currently single-tenant N/A; strict requirements if multi-tenancy is added).
---

# Tenant Isolation Rules

## Current Architecture Note
This repository is currently a **single-tenant** storefront and admin CMS.

## Mandatory Rules If Multi-Tenancy Is Introduced
1. **Server-Derived Tenant Context:** Never trust a `tenant_id` / `organization_id` sent from the frontend without verifying authenticated user membership (`auth.uid()`) on the server/RLS.
2. **Row-Level Isolation:** Every tenant-scoped table must include `tenant_id` and enforce RLS policies filtering by verified tenant membership on `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
3. **Storage, Cache & Job Isolation:** Namespace all uploaded files, `localStorage`/caches, exports, analytics, and background jobs by verified `tenant_id`.
4. **Cross-Tenant Regression Tests:** Any multi-tenant feature must include automated tests using at least two isolated test tenants verifying zero cross-tenant read, modify, delete, or export capability.
