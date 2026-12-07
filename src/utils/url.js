/**
 * Sanitize external or CMS-configured URLs to allow only safe HTTP(S) or root-relative paths.
 * Returns an empty string if the URL is invalid or uses an unsafe protocol (e.g. javascript:).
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
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}
