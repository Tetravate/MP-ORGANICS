import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import Button from '../common/Button';
import { getContactInfo } from '../../services/contentService';
import { formatWhatsAppHref } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactCTA({ data }) {
  const { t } = useLanguage();
  if (!data) return null;

  const contact = getContactInfo();
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';

  return (
    <section className="pb-12 sm:pb-16 lg:pb-20">
      <div className="site-container">
        <div className="rounded-3xl bg-[#224229] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl min-w-0">
              <h2 className="heading-section font-semibold text-white">
                {data.heading}
              </h2>
              {data.description ? (
                <p className="text-lead mt-3 text-[#F8F4E3]/90">
                  {data.description}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center shrink-0">
              {data.primaryCtaText && data.primaryCtaLink ? (
                <Button
                  to={data.primaryCtaLink}
                  variant="cream"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>{data.primaryCtaText}</span>
                  <ArrowRight size={18} weight="bold" className="text-[#FF6F61]" aria-hidden="true" />
                </Button>
              ) : null}

              {whatsappHref ? (
                <Button
                  href={whatsappHref}
                  external
                  variant="outlineLight"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                  <span>{t('cta.whatsappUs')}</span>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
