/**
 * Election Guide AI — Input Sanitizer
 * Prevents XSS attacks by sanitizing user inputs.
 */

/**
 * Sanitize a string by escaping HTML entities.
 * @param {string} input - Raw user input
 * @returns {string} Sanitized string safe for HTML rendering
 */
export function sanitizeHTML(input) {
  if (typeof input !== 'string') return '';
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;', '/': '&#x2F;', '`': '&#96;' };
  return input.replace(/[&<>"'/`]/g, char => map[char]);
}

/**
 * Strip all HTML tags from a string.
 * @param {string} input - Input that may contain HTML
 * @returns {string} Plain text without HTML tags
 */
export function stripTags(input) {
  if (typeof input !== 'string') return '';
  return input.replace(/<[^>]*>/g, '');
}

/**
 * Sanitize input for chat messages — trim, limit length, strip tags.
 * @param {string} input - Raw chat input
 * @param {number} maxLength - Maximum allowed length (default: 500)
 * @returns {string} Cleaned input ready for processing
 */
export function sanitizeChatInput(input, maxLength = 500) {
  if (typeof input !== 'string') return '';
  let cleaned = stripTags(input).trim();
  if (cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength);
  }
  return cleaned;
}

export default { sanitizeHTML, stripTags, sanitizeChatInput };
