---
trigger: always_on
description: Mandatory API security rules for PostgREST, Supabase Edge Functions, and external integrations.
---

# API Security Rules

1. **Authentication & Authorization on Every Endpoint:** Never expose unauthenticated read/write endpoints for admin or PII resources.
2. **Minimal Data Exposure:** Select only the columns required by the caller; never return internal secrets, tokens, or unnecessary PII in API responses.
3. **Schema & Input Validation:** Validate all incoming payloads (types, lengths, allowed enums, URL schemes) before persistence or external requests.
4. **Abuse & Rate-Limit Controls:** Public submission flows (contact inquiries, newsletter signups) must include anti-spam protections (cooldowns, honeypots, and server/edge rate limiting where supported).
5. **Safe Third-Party Consumption:** Validate external API URLs/IDs (e.g., GA4 `G-*`, GTM `GTM-*`, Meta Pixel numeric IDs) and treat all third-party responses as untrusted. Prevent SSRF by never fetching arbitrary user-supplied URLs from server scripts/functions.
6. **No Public Debug Endpoints:** Never expose internal diagnostic or schema-push endpoints publicly.
