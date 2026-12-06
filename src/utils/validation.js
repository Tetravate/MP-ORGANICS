const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate customer enquiry form values.
 * @param {{ name: string, phone: string, email?: string, subject: string, message: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateEnquiryForm(values) {
  const errors = {};

  const name = (values.name || '').trim();
  const phone = (values.phone || '').trim();
  const email = (values.email || '').trim();
  const subject = (values.subject || '').trim();
  const message = (values.message || '').trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^[+\d\s()-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter an enquiry subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Please provide a few more details (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
