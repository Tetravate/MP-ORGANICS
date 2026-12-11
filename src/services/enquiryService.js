import siteConfig from '../config/siteConfig.js';
import { sanitizeTextInput } from '../utils/validation.js';

/**
 * Submit a customer enquiry to an external form-to-email provider
 * configured via Vite environment variables (no secrets stored in source).
 *
 * Supported providers out-of-the-box:
 * - Formspree (set VITE_ENQUIRY_ENDPOINT=https://formspree.io/f/<id>)
 * - Web3Forms (set VITE_ENQUIRY_ENDPOINT=https://api.web3forms.com/submit and VITE_ENQUIRY_ACCESS_KEY=<public_key>)
 * - Any JSON POST webhook accepting { name, phone, email, subject, message }
 *
 * @param {{ name: string, phone: string, email?: string, subject: string, message: string }} formData
 * @returns {Promise<{ message: string }>}
 */
export async function submitEnquiry(formData) {
  const { endpoint, accessKey, timeoutMs = 15000 } = siteConfig.enquiry;

  if (!endpoint) {
    throw new Error(
      'Enquiry form endpoint is not configured yet. Please reach us directly by phone or WhatsApp.'
    );
  }

  const payload = {
    name: sanitizeTextInput(formData.name),
    phone: sanitizeTextInput(formData.phone),
    email: sanitizeTextInput(formData.email || ''),
    subject: sanitizeTextInput(formData.subject),
    message: sanitizeTextInput(formData.message),
  };

  if (accessKey) {
    payload.access_key = accessKey;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw new Error(
        'The enquiry request timed out. Please check your connection and try again, or contact us via phone or WhatsApp.'
      );
    }
    throw new Error(
      'Unable to reach the enquiry service. Please check your connection or contact us via phone or WhatsApp.'
    );
  } finally {
    clearTimeout(timeoutId);
  }

  let responseBody = null;
  try {
    responseBody = await response.json();
  } catch {
    responseBody = null;
  }

  if (!response.ok || (responseBody && responseBody.success === false)) {
    const providerMessage =
      responseBody?.message ||
      responseBody?.error ||
      (Array.isArray(responseBody?.errors) ? responseBody.errors.map((e) => e.message).join(', ') : '');

    throw new Error(
      providerMessage ||
        'We could not submit your enquiry right now. Please try again or reach us via phone or WhatsApp.'
    );
  }

  return {
    message: 'Thank you. Your enquiry has been sent and our team will respond shortly.',
  };
}
