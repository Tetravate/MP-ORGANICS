const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ENQUIRY_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 150,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
};

/**
 * Strip ASCII control characters (except newlines/tabs) and normalize whitespace.
 * @param {string} value
 * @returns {string}
 */
export function sanitizeTextInput(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

/**
 * Validate customer enquiry form values.
 * @param {{ name: string, phone: string, email?: string, subject: string, message: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateEnquiryForm(values) {
  const errors = {};

  const name = sanitizeTextInput(values.name || '');
  const phone = sanitizeTextInput(values.phone || '');
  const email = sanitizeTextInput(values.email || '');
  const subject = sanitizeTextInput(values.subject || '');
  const message = sanitizeTextInput(values.message || '');

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < ENQUIRY_LIMITS.nameMin) {
    errors.name = `Name must be at least ${ENQUIRY_LIMITS.nameMin} characters.`;
  } else if (name.length > ENQUIRY_LIMITS.nameMax) {
    errors.name = `Name must be ${ENQUIRY_LIMITS.nameMax} characters or fewer.`;
  }

  const phoneDigits = phone.replace(/\D/g, '');
  const isTenDigitMobile = phoneDigits.length === 10 && !/^[6-9]/.test(phoneDigits);
  const isIndiaPrefixedInvalid =
    phoneDigits.length === 12 && phoneDigits.startsWith('91') && !/^91[6-9]/.test(phoneDigits);

  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (
    !/^[+\d\s()-]+$/.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    isTenDigitMobile ||
    isIndiaPrefixedInvalid
  ) {
    errors.phone = 'Please enter a valid phone number (e.g. +91 98765 43210).';
  }

  if (email) {
    if (email.length > ENQUIRY_LIMITS.emailMax) {
      errors.email = `Email must be ${ENQUIRY_LIMITS.emailMax} characters or fewer.`;
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!subject) {
    errors.subject = 'Please enter an enquiry subject.';
  } else if (subject.length < ENQUIRY_LIMITS.subjectMin) {
    errors.subject = `Subject must be at least ${ENQUIRY_LIMITS.subjectMin} characters.`;
  } else if (subject.length > ENQUIRY_LIMITS.subjectMax) {
    errors.subject = `Subject must be ${ENQUIRY_LIMITS.subjectMax} characters or fewer.`;
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < ENQUIRY_LIMITS.messageMin) {
    errors.message = `Please provide a few more details (at least ${ENQUIRY_LIMITS.messageMin} characters).`;
  } else if (message.length > ENQUIRY_LIMITS.messageMax) {
    errors.message = `Message must be ${ENQUIRY_LIMITS.messageMax} characters or fewer.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
