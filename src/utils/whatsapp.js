/**
 * Normalize a phone number for `tel:` links (preserves leading `+` and digits).
 * @param {string} phone
 * @returns {string}
 */
export function formatTelHref(phone) {
  if (typeof phone !== 'string') return '';
  const trimmed = phone.trim();
  if (!trimmed) return '';
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

/**
 * Build a `https://wa.me/...` link with an optional prefilled message.
 * Automatically prepends India country code `91` for 10-digit local numbers.
 * Returns an empty string if the number has no usable digits.
 * @param {string} number
 * @param {string} [message]
 * @returns {string}
 */
export function formatWhatsAppHref(number, message = '') {
  if (typeof number !== 'string') return '';
  const rawDigits = number.replace(/\D/g, '');
  if (!rawDigits) return '';
  const digits = rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;
  const baseUrl = `https://wa.me/${digits}`;
  const cleanMessage = typeof message === 'string' ? message.trim() : '';
  if (!cleanMessage) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Build a product-specific WhatsApp enquiry message.
 * @param {string} productName
 * @returns {string}
 */
export function buildProductWhatsAppMessage(productName) {
  const name =
    typeof productName === 'string' && productName.trim() ? productName.trim() : 'your products';
  return `Hello MP ORGANICS, I would like to enquire about ${name}.`;
}
