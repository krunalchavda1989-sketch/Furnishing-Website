/**
 * Shared client-side security validation and sanitization helpers.
 * Note: Server/database authorization is always enforced by Supabase Auth + Postgres RLS.
 */

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif'
]);

const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB

/**
 * Validates that an external URL uses http: or https: protocol only.
 * Blocks javascript:, vbscript:, data:, and malformed URLs.
 */
export const sanitizeExternalUrl = (rawUrl?: string | null): string | null => {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Validates uploaded image files against an explicit raster MIME allowlist and 8MB cap.
 * Blocks SVG uploads (`image/svg+xml`) to prevent stored SVG XSS.
 */
export const isAllowedImageUpload = (file: {
  type: string;
  size: number;
}): { valid: boolean; error?: string } => {
  const mime = (file.type || '').toLowerCase();
  if (!ALLOWED_IMAGE_MIME_TYPES.has(mime)) {
    return {
      valid: false,
      error: 'Only JPEG, PNG, WEBP, or AVIF images are allowed (SVG is blocked for security).'
    };
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: 'Please select an image smaller than 8MB.'
    };
  }
  return { valid: true };
};

/**
 * Validates image URLs or data URIs (allowing https:/http: or raster data:image/*).
 */
export const isAllowedImageUrl = (rawUrl?: string | null): boolean => {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  if (/^data:image\/(jpeg|jpg|png|webp|avif);base64,[a-z0-9+/=]+$/i.test(trimmed)) {
    return true;
  }

  return sanitizeExternalUrl(trimmed) !== null;
};

/**
 * Validates Google Analytics 4 (G-XXXXXXXXXX) or Universal (UA-...) IDs.
 */
export const isValidGa4Id = (id?: string | null): boolean => {
  if (!id) return false;
  return /^(G-[A-Z0-9]{6,20}|UA-[0-9]+-[0-9]+)$/i.test(id.trim());
};

/**
 * Validates Google Tag Manager container IDs (GTM-XXXXXXX).
 */
export const isValidGtmId = (id?: string | null): boolean => {
  if (!id) return false;
  return /^GTM-[A-Z0-9]{5,15}$/i.test(id.trim());
};

/**
 * Validates Meta Pixel numeric IDs.
 */
export const isValidMetaPixelId = (id?: string | null): boolean => {
  if (!id) return false;
  return /^[0-9]{10,20}$/.test(id.trim());
};

/**
 * Strips executable <script>, <iframe>, <object>, <embed>, inline on* handlers,
 * and javascript:/vbscript: URIs from custom HTML snippets.
 */
export const sanitizeCustomHtml = (rawHtml: string): string => {
  if (!rawHtml) return '';
  return rawHtml
    .replace(/<\s*(script|iframe|object|embed|form|base)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|iframe|object|embed|base)[^>]*\/?\s*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html):[\s\S]*?\2/gi, '$1=$2#$2');
};
