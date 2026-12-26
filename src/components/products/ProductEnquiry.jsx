import { EnvelopeSimple, WhatsappLogo } from '@phosphor-icons/react';
import Button from '../common/Button';
import { getContactInfo } from '../../services/contentService';
import { buildProductWhatsAppMessage, formatWhatsAppHref } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function ProductEnquiry({ productName }) {
  const { lang, t } = useLanguage();
  const contact = getContactInfo();
  const whatsappMessage = buildProductWhatsAppMessage(productName);
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, whatsappMessage)
    : '';
  const enquirySubject = `Product Enquiry: ${productName}`;
  const contactUrl = `/contact?product=${encodeURIComponent(productName)}&subject=${encodeURIComponent(enquirySubject)}`;

  return (
    <div className="rounded-2xl border border-[#224229]/15 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="break-words font-display text-lg font-semibold text-[#224229]">
        {lang === 'ta' ? `${productName} பற்றி விசாரிக்க விரும்புகிறீர்களா?` : `Interested in ${productName}?`}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
        {lang === 'ta'
          ? 'பேக் அளவுகள், இருப்பு அல்லது மொத்த விலை விவரங்களுக்கு எங்கள் குழுவை நேரடியாகத் தொடர்பு கொள்ளுங்கள்.'
          : 'Request pack options, availability, or wholesale pricing directly from our team.'}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button to={contactUrl} variant="primary" size="md" className="w-full sm:w-auto">
          <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
          <span>{lang === 'ta' ? 'இப்பொருள் பற்றி விசாரிக்க' : 'Enquire About This Product'}</span>
        </Button>

        {whatsappHref ? (
          <Button href={whatsappHref} external variant="secondary" size="md" className="w-full sm:w-auto">
            <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
            <span>{t('cta.whatsappUs')}</span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
