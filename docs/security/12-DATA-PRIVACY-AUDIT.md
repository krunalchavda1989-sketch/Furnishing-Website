# 12 — Data Privacy Audit

## Personal Data Collected
- **Contact Inquiries (`contact_inquiries`):** Client name, email, phone, product interest, project scope, message.
- **Newsletter Subscribers (`newsletter_subscribers`):** Email address, subscription status.
- **Admin Users & Audit Logs (`admin_users`, `admin_audit_logs`):** Admin email, name, role, last login, activity details.

## Findings
- **Unauthorized PII Exposure (`SEC-003` — CRITICAL):** Open `SELECT` RLS (`USING (true)`) allows anonymous extraction of all inquiry PII and subscriber emails via PostgREST.
- **Missing Retention / Deletion Controls:** No automated retention window or documented user data deletion procedure exists.

## Recommendations
- Restrict `SELECT` / `UPDATE` / `DELETE` on `contact_inquiries` and `newsletter_subscribers` strictly to authenticated admins.
- Document data retention and deletion handling in `SECURITY.md` / maintenance procedures.
