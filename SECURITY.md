# Security Policy

## Reporting a Vulnerability
If you discover a security vulnerability in Atelier Living (`furnishing-website`), please report it privately to the project maintainers rather than opening a public GitHub issue.

## Supported Security Controls
- **Authentication:** Supabase Auth (`signInWithPassword` + active `admin_users` verification)
- **Database Access:** PostgreSQL Row Level Security (RLS) in `supabase/schema.sql`
- **Transport & Headers:** HTTPS + Apache security headers configured in `public/.htaccess`
- **Secrets:** Stored exclusively in `.env` (excluded from version control via `.gitignore`); never prefix private/service-role keys with `VITE_`.
