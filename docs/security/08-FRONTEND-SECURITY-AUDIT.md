# 08 — Frontend Security Audit

## Scope
React 19 + TypeScript + Vite 8 SPA (`src/`).

## Findings
1. **Stored XSS via `MarketingRuntimeManager.tsx` (`SEC-005` — HIGH):** Lines 278-315 inject `headerCode` and `footerCode` via `innerHTML` and execute `<script>` elements dynamically.
2. **SVG / Unsafe File Upload (`SEC-009` — MEDIUM):** `ImageUploader.tsx:35` accepts any `image/*` including `image/svg+xml`, and `urlInput` lacks protocol validation.
3. **Unvalidated `window.open` URLs (`SEC-010` — MEDIUM):** `Navbar.tsx:93` and `Footer.tsx:140,162` open CMS-configured external URLs without verifying `https://` / `http://`.
4. **Client-Side Auth & `localStorage` (`SEC-001`, `SEC-002`, `SEC-012`):** Covered in Audits 04 & 05.
5. **No `dangerouslySetInnerHTML` in React Components:** Verified via full `src/` scan (only `MarketingRuntimeManager.tsx` uses DOM `innerHTML`).

## Recommendations
- Enforce strict URL protocol validation (`https:` / `http:`) before `window.open` or rendering external links.
- Restrict `ImageUploader.tsx` to raster image MIME types (`image/jpeg`, `image/png`, `image/webp`, `image/avif`) and `https://` URLs.
- Restrict or sanitize custom HTML/script injection and pair with a strict Content Security Policy.
