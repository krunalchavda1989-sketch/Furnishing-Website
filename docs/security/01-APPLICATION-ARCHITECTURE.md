# 01 — Application Architecture & Attack Surface

## Technology Stack
- **Frontend Framework:** React `19.2.8`, TypeScript `~6.0.2`, Vite `8.3.8` (`vite.config.ts`)
- **UI & 3D Rendering:** Tailwind CSS `^4.3.3` (`@tailwindcss/vite`), Lucide React `^1.28.0`, Framer Motion `^12.43.0`, GSAP `^3.15.0`, Lenis `^1.3.25`, Three.js `^0.185.1`, `@react-three/fiber` `^9.7.0`, `@react-three/drei` `^10.7.7`
- **Backend / BaaS:** Supabase (`@supabase/supabase-js` `^2.0.0`, resolved `2.112.2`) — PostgREST REST API + Supabase Auth (`signInWithPassword`)
- **Database Engine:** PostgreSQL (Supabase-managed, 21 active tables in `supabase/schema.sql`)
- **Deployment Target:** Static SPA build (`dist/`) served behind Apache (`public/.htaccess` SPA rewrite via `scripts/copy-htaccess.js`)
- **Linting & Build:** `oxlint` (`1.75.0`), `tsc -b`, `vite build`
- **Operational Scripts (Node.js):** `db.js`, `scripts/push-schema.js`, `scripts/seed-supabase-data.js`, `scripts/test-and-seed-supabase.js`

## Trust Boundaries
1. **Browser (Untrusted Client) -> Vite Bundle:** All `import.meta.env.VITE_*` values are compiled into public JS.
2. **Browser -> Supabase PostgREST (`/rest/v1/*`):** Authenticated only with `VITE_SUPABASE_ANON_KEY` unless a user signs in via Supabase Auth and passes an `Authorization: Bearer <jwt>` session token.
3. **Browser -> Third-Party Scripts (`MarketingRuntimeManager.tsx`):** Loads GTM, GA4, Meta Pixel, Google Fonts, and arbitrary custom HTML/JS from `marketing_settings`.
4. **Admin Portal (`/admin`) -> Browser `localStorage` & Supabase:** Currently lacks server-side JWT enforcement on RLS policies.

## Attack Surfaces
- Client-side admin login & password reset (`/admin`)
- Supabase PostgREST API endpoints for all 21 tables
- Contact Inquiry & Newsletter subscription forms (`ContactPage.tsx`, `Footer.tsx`)
- Admin CMS rich/raw HTML code injection (`AdminMarketingSuite.tsx` -> `MarketingRuntimeManager.tsx`)
- Image upload & external URL inputs (`ImageUploader.tsx`)
- External links & redirects (`Navbar.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`)
- Static web server configuration (`public/.htaccess`)
