const SAFE_PROTOCOLS = new Set(['http:', 'https:', 'tel:', 'mailto:']);

/**
 * Sanitize external or CMS-configured URLs to allow only safe HTTP(S), tel:, mailto:, or root-relative paths.
 * Returns an empty string if the URL is invalid or uses an unsafe protocol (e.g. javascript:, data:).
 * @param {string} value
 * @returns {string}
 */
export function sanitizeUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (SAFE_PROTOCOLS.has(parsed.protocol)) {
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : trimmed;
    }
    return '';
  } catch {
    return '';
  }
}
