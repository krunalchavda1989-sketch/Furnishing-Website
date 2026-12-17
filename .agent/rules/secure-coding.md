---
trigger: always_on
description: Mandatory secure coding rules for React, TypeScript, Vite, XSS prevention, and file uploads.
---

# Secure Coding Rules

1. **XSS Prevention:**
   - Never use `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, or `new Function()` with unvalidated or untrusted input.
   - Restrict `MarketingRuntimeManager` script/tag injection to validated tracking IDs or sanitized/allowlisted markup.
2. **URL & Redirect Safety:** Validate all external URLs (`Navbar`, `Footer`, `ImageUploader`, `FloatingWhatsApp`) to allow only `https:` and `http:` protocols—block `javascript:`, `vbscript:`, and `data:text/html`.
3. **File Upload Security (`ImageUploader.tsx`):**
   - Allow only explicit raster image MIME types (`image/jpeg`, `image/png`, `image/webp`, `image/avif`) and enforce file size limits (`<= 8MB`).
   - Block `image/svg+xml` uploads to prevent stored SVG XSS.
4. **TypeScript & Code Integrity:** Never use `any` to bypass security/type checks or disable security linters without documented justification.
5. **Logging Hygiene:** Never log passwords, tokens, API keys, or customer PII to the browser console in production (`import.meta.env.DEV` only for non-sensitive diagnostics).
6. **Regression Testing:** Every security-sensitive feature or fix must have corresponding automated security tests.
