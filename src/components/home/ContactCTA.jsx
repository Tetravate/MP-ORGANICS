import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import Button from '../common/Button';
import { getContactInfo } from '../../services/contentService';
import { formatWhatsAppHref } from '../../utils/whatsapp';

export default function ContactCTA({ data }) {
  if (!data) return null;

  const contact = getContactInfo();
  const whatsappHref = formatWhatsAppHref(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );

  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#224229] px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {data.heading}
              </h2>
              {data.description ? (
                <p className="mt-3 text-base leading-relaxed text-[#F8F4E3]/90 sm:text-lg">
                  {data.description}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {data.primaryCtaText && data.primaryCtaLink ? (
                <Button to={data.primaryCtaLink} variant="cream" size="lg">
                  <span>{data.primaryCtaText}</span>
                  <ArrowRight size={18} weight="bold" className="text-[#FF6F61]" aria-hidden="true" />
                </Button>
              ) : null}

              {whatsappHref ? (
                <Button href={whatsappHref} external variant="outlineLight" size="lg">
                  <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
