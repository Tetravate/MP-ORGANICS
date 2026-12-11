import { EnvelopeSimple, WhatsappLogo } from '@phosphor-icons/react';
import Button from '../common/Button';
import { getContactInfo } from '../../services/contentService';
import { buildProductWhatsAppMessage, formatWhatsAppHref } from '../../utils/whatsapp';

export default function ProductEnquiry({ productName }) {
  const contact = getContactInfo();
  const whatsappMessage = buildProductWhatsAppMessage(productName);
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, whatsappMessage)
    : '';
  const enquirySubject = `Product Enquiry: ${productName}`;
  const contactUrl = `/contact?product=${encodeURIComponent(productName)}&subject=${encodeURIComponent(enquirySubject)}`;

  return (
    <div className="rounded-2xl border border-[#234B2C]/15 bg-[#E8DFA5]/30 p-5 sm:p-6">
      <h2 className="break-words font-display text-lg font-semibold text-[#234B2C]">
        Interested in {productName}?
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
        Request pack options, availability, or wholesale pricing directly from our team.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button to={contactUrl} variant="primary" size="md" className="w-full sm:w-auto">
          <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
          <span>Enquire About This Product</span>
        </Button>

        {whatsappHref ? (
          <Button href={whatsappHref} external variant="secondary" size="md" className="w-full sm:w-auto">
            <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
