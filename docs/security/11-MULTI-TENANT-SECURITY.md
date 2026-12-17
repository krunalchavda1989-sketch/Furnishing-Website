# 11 — Multi-Tenant SaaS Security Audit

## Applicability Assessment
**Status:** **Not Applicable (N/A)**

This application is a single-tenant brand storefront and single-organization admin CMS for Atelier Living. It does not support multiple workspaces, tenants, organizations, or vendor accounts.

If multi-tenancy is introduced in the future, every table must include a `tenant_id` column enforced via Postgres RLS against `auth.uid()` membership tables, with isolated storage paths and automated cross-tenant regression tests.
