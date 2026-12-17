import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const read = (relPath) => fs.readFileSync(path.join(rootDir, relPath), 'utf8');

// Import TypeScript security helpers via Node 22+ strip-types or test equivalent logic + source invariants
const securityTs = read('src/utils/security.ts');

test('security.ts exports required validation helpers', () => {
  for (const fn of [
    'sanitizeExternalUrl',
    'isAllowedImageUpload',
    'isAllowedImageUrl',
    'isValidGa4Id',
    'isValidGtmId',
    'isValidMetaPixelId',
    'sanitizeCustomHtml'
  ]) {
    assert.ok(securityTs.includes(`export const ${fn}`), `Missing helper ${fn}`);
  }
});

test('Authentication: no hardcoded demo password or local bypass in src/lib/supabase.ts', () => {
  const supabaseTs = read('src/lib/supabase.ts');
  assert.ok(!supabaseTs.includes('AtelierAdmin2026!'), 'Hardcoded demo password must be removed');
  assert.ok(!supabaseTs.includes('VITE_ADMIN_DEFAULT_'), 'VITE_ADMIN_DEFAULT_* must not be read in client code');
  assert.ok(!supabaseTs.includes('pass.length >= 6'), 'Demo length>=6 auth bypass must be removed');
  assert.ok(supabaseTs.includes('supabase.auth.signInWithPassword'), 'Must authenticate via Supabase Auth');
  assert.ok(supabaseTs.includes('getVerifiedAdminSession'), 'Must provide server-verified session check');
  assert.ok(supabaseTs.includes('logoutAdminFromSupabase'), 'Must provide signOut revocation');
});

test('Authorization: App.tsx & AdminLoginPage.tsx do not trust localStorage for admin session', () => {
  const appTsx = read('src/App.tsx');
  const loginTsx = read('src/components/admin/AdminLoginPage.tsx');
  assert.ok(!appTsx.includes('JSON.parse(savedSession)'), 'App.tsx must not parse localStorage as admin session');
  assert.ok(appTsx.includes('getVerifiedAdminSession'), 'App.tsx must verify session via Supabase Auth');
  assert.ok(!loginTsx.includes("localStorage.setItem('atelier_admin_session'"), 'AdminLoginPage must not persist session in localStorage');
});

test('Password Reset: AdminForgotPasswordModal uses Supabase recovery instead of simulated OTP', () => {
  const modalTsx = read('src/components/admin/AdminForgotPasswordModal.tsx');
  assert.ok(modalTsx.includes('requestAdminPasswordReset'), 'Must call real Supabase reset helper');
  assert.ok(!modalTsx.includes('setTimeout('), 'Must not use fake setTimeout OTP simulation');
});

test('Database RLS: supabase/schema.sql enforces is_active_admin() and removes USING (true) on writes/PII', () => {
  const schemaSql = read('supabase/schema.sql');
  assert.ok(schemaSql.includes('CREATE OR REPLACE FUNCTION public.is_active_admin()'), 'Missing is_active_admin() helper');
  assert.ok(!/FOR ALL USING \(true\)/i.test(schemaSql), 'Found insecure FOR ALL USING (true) policy');
  assert.ok(!/ON public\.contact_inquiries FOR SELECT USING \(true\)/i.test(schemaSql), 'contact_inquiries must not allow public SELECT');
  assert.ok(!/ON public\.newsletter_subscribers FOR SELECT USING \(true\)/i.test(schemaSql), 'newsletter_subscribers must not allow public SELECT');
  assert.ok(!/ON public\.admin_users FOR SELECT USING \(true\)/i.test(schemaSql), 'admin_users must not allow public SELECT');
  assert.ok(!/ON public\.admin_audit_logs FOR SELECT USING \(true\)/i.test(schemaSql), 'admin_audit_logs must not allow public SELECT');
});

test('XSS & Upload Controls: MarketingRuntimeManager and ImageUploader enforce sanitization', () => {
  const marketingTsx = read('src/components/marketing/MarketingRuntimeManager.tsx');
  const uploaderTsx = read('src/components/ui/ImageUploader.tsx');
  assert.ok(!marketingTsx.includes('oldScript.innerHTML') && !marketingTsx.includes('createTextNode'), 'Arbitrary <script> recreation must be removed');
  assert.ok(marketingTsx.includes('sanitizeCustomHtml'), 'Must sanitize custom HTML');
  assert.ok(marketingTsx.includes('isValidGa4Id'), 'Must validate GA4 ID');
  assert.ok(marketingTsx.includes('isValidGtmId'), 'Must validate GTM ID');
  assert.ok(marketingTsx.includes('isValidMetaPixelId'), 'Must validate Meta Pixel ID');
  assert.ok(uploaderTsx.includes('isAllowedImageUpload'), 'ImageUploader must enforce raster MIME allowlist');
  assert.ok(uploaderTsx.includes('isAllowedImageUrl'), 'ImageUploader must validate external image URLs');
});

test('Deployment & Secrets: .env.example and public/.htaccess follow security rules', () => {
  const envExample = read('.env.example');
  const htaccess = read('public/.htaccess');
  assert.ok(!envExample.includes('VITE_SUPABASE_SERVICE_ROLE_KEY'), 'Service role key must not have VITE_ prefix');
  assert.ok(!envExample.includes('VITE_ADMIN_DEFAULT_PASSWORD'), 'Default admin password must not be in .env.example');
  assert.ok(htaccess.includes('Options -Indexes'), 'Directory listing must be disabled');
  assert.ok(htaccess.includes('X-Content-Type-Options'), 'Missing X-Content-Type-Options header');
  assert.ok(htaccess.includes('X-Frame-Options'), 'Missing X-Frame-Options header');
  assert.ok(htaccess.includes('Content-Security-Policy'), 'Missing Content-Security-Policy header');
});

test('Spam Protection: ContactPage integrates SpamCaptcha and honeypot verification', () => {
  const contactTsx = read('src/pages/ContactPage.tsx');
  const captchaTsx = read('src/components/ui/SpamCaptcha.tsx');
  assert.ok(contactTsx.includes('SpamCaptcha'), 'ContactPage must render SpamCaptcha');
  assert.ok(contactTsx.includes('captchaVerified'), 'ContactPage must enforce captchaVerified');
  assert.ok(captchaTsx.includes('canvasRef'), 'SpamCaptcha must render challenge on canvas');
  assert.ok(captchaTsx.includes('companyWebsite'), 'SpamCaptcha must include honeypot field');
});
