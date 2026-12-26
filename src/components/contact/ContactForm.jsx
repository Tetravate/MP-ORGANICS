import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle, PaperPlaneTilt, WarningCircle } from '@phosphor-icons/react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import { ENQUIRY_LIMITS, validateEnquiryForm } from '../../utils/validation';
import { submitEnquiry } from '../../services/enquiryService';
import { useLanguage } from '../../context/LanguageContext';

const INITIAL_VALUES = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') || '';
  const subjectParam = searchParams.get('subject') || '';

  const [values, setValues] = useState(() => ({
    ...INITIAL_VALUES,
    subject: subjectParam || (productParam ? `Product Enquiry: ${productParam}` : ''),
    message: productParam
      ? `Hello MP Organics, I would like to enquire about ${productParam}.`
      : '',
  }));

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    if (!productParam && !subjectParam) return;
    setValues((prev) => ({
      ...prev,
      subject: prev.subject || subjectParam || `Product Enquiry: ${productParam}`,
      message:
        prev.message ||
        (productParam ? `Hello MP Organics, I would like to enquire about ${productParam}.` : ''),
    }));
  }, [productParam, subjectParam]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    const { errors: validationErrors } = validateEnquiryForm(values);
    if (validationErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validationErrors[name] }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'submitting') return;

    if (honeypot.trim()) {
      setStatus('success');
      setFeedbackMessage('Thank you. Your enquiry has been received.');
      return;
    }

    const { isValid, errors: validationErrors } = validateEnquiryForm(values);
    if (!isValid) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please review the highlighted fields below before submitting.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const result = await submitEnquiry(values);
      setStatus('success');
      setFeedbackMessage(result.message);
      setValues(INITIAL_VALUES);
    } catch (error) {
      setStatus('error');
      setFeedbackMessage(
        error instanceof Error
          ? error.message
          : 'Unable to submit your enquiry right now. Please try again.'
      );
    }
  }

  function handleResetSuccess() {
    setStatus('idle');
    setFeedbackMessage('');
    setErrors({});
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-2xl border border-[#224229]/20 bg-white p-8 text-center shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F4E3] text-[#FF6F61]">
          <CheckCircle size={28} weight="fill" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-[#224229]">
          {t('form.sentTitle')}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-[#252A24]/80">
          {feedbackMessage}
        </p>
        <div className="mt-6">
          <Button onClick={handleResetSuccess} variant="secondary" size="md">
            {t('form.sendAnother')}
          </Button>
        </div>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#224229]/15 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-[#224229]">
        {t('form.heading')}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#252A24]/75">
        {t('form.subtitle')}
      </p>

      {status === 'error' && feedbackMessage ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <WarningCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{feedbackMessage}</span>
        </div>
      ) : null}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-name"
          name="name"
          label={t('form.name')}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your full name"
          required
          disabled={isSubmitting}
          autoComplete="name"
          maxLength={ENQUIRY_LIMITS.nameMax}
          error={errors.name}
        />

        <FormField
          id="enquiry-phone"
          name="phone"
          type="tel"
          label={t('form.phone')}
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="+91 98765 43210"
          required
          disabled={isSubmitting}
          autoComplete="tel"
          error={errors.phone}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-email"
          name="email"
          type="email"
          label={t('form.email')}
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          required={false}
          disabled={isSubmitting}
          autoComplete="email"
          maxLength={ENQUIRY_LIMITS.emailMax}
          error={errors.email}
        />

        <FormField
          id="enquiry-subject"
          name="subject"
          label={t('form.subject')}
          value={values.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Product enquiry or bulk order"
          required
          disabled={isSubmitting}
          maxLength={ENQUIRY_LIMITS.subjectMax}
          error={errors.subject}
        />
      </div>

      <div className="mt-5">
        <FormField
          id="enquiry-message"
          name="message"
          label={t('form.message')}
          multiline
          rows={5}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Share the product name, quantity, or questions you have..."
          required
          disabled={isSubmitting}
          maxLength={ENQUIRY_LIMITS.messageMax}
          error={errors.message}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#252A24]/65">
          {lang === 'ta' ? '* குறிப்பிட்ட புலங்கள் கட்டாயம்.' : 'Fields marked with * are required.'}
        </p>

        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
          <span>{isSubmitting ? t('form.submitting') : t('form.submit')}</span>
        </Button>
      </div>
    </form>
  );
}
