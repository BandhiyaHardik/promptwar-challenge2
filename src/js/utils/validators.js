/**
 * Election Guide AI — Input Validators
 * Validates user inputs before processing.
 */

/** Check if a string is non-empty after trimming */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Check if a string is within length bounds */
export function isValidLength(value, min = 1, max = 500) {
  if (typeof value !== 'string') return false;
  const len = value.trim().length;
  return len >= min && len <= max;
}

/** Check if a value is a valid quiz answer index (0-3) */
export function isValidAnswerIndex(index) {
  return Number.isInteger(index) && index >= 0 && index <= 3;
}

/** Check if an email format is roughly valid */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Validate chat input — returns { valid, error } */
export function validateChatInput(input) {
  if (!isNotEmpty(input)) {
    return { valid: false, error: 'emptyInput' };
  }
  if (!isValidLength(input, 1, 500)) {
    return { valid: false, error: 'Message is too long (max 500 characters).' };
  }
  return { valid: true, error: null };
}

export default { isNotEmpty, isValidLength, isValidAnswerIndex, isValidEmail, validateChatInput };
