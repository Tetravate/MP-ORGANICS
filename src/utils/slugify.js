/**
 * Convert a string into a URL-safe lowercase slug.
 * @param {string} value
 * @returns {string}
 */
export function slugify(value) {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
