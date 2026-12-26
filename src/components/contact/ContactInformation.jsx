import {
  Phone,
  WhatsappLogo,
  Envelope,
  MapPin,
  Clock,
  ArrowSquareOut,
  User,
} from '@phosphor-icons/react';
import Button from '../common/Button';
import { formatTelHref, formatWhatsAppHref } from '../../utils/whatsapp';
import { sanitizeUrl } from '../../utils/url';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactInformation({ contact }) {
  const { t } = useLanguage();
  if (!contact) return null;

  const phoneItems = [
    {
      label: t('contact.primaryPhone'),
      number: contact.primaryPhone,
      href: formatTelHref(contact.primaryPhone),
      variant: 'primary',
    },
    {
      label: t('contact.officePhone'),
      number: contact.officePhone,
      href: formatTelHref(contact.officePhone),
      variant: 'secondary',
    },
    {
      label: t('contact.customerCare'),
      number: contact.customerCare,
      href: formatTelHref(contact.customerCare),
      variant: 'secondary',
    },
  ].filter((item) => item.number && item.href);

  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';
  const mapsHref = sanitizeUrl(contact.googleMapsUrl);

  return (
    <div className="flex min-w-0 flex-col gap-6 rounded-2xl border border-[#224229]/15 bg-white p-5 shadow-sm sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#224229]">
          {contact.companyName || 'MP ORGANICS'}
        </h2>
        {contact.branchManager ? (
          <p className="mt-1.5 inline-flex flex-wrap items-center gap-2 text-sm font-medium text-[#252A24]/90 sm:text-base">
            <User size={16} className="shrink-0 text-[#FF6F61]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#224229]">{t('footer.branchManager')}:</strong>{' '}
              {contact.branchManager}
            </span>
          </p>
        ) : null}
      </div>

      <div className="space-y-3.5 border-t border-[#224229]/12 pt-5">
        {phoneItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#224229]/10 bg-[#F8F4E3]/60 px-3.5 py-3 sm:px-4"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#224229]/75 sm:text-xs">
                {item.label}
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#224229]">
                {item.number}
              </p>
            </div>
            <Button
              href={item.href}
              variant={item.variant}
              size="sm"
              className="shrink-0 px-3.5 sm:px-4"
            >
              <Phone size={16} weight="bold" aria-hidden="true" />
              <span>{t('cta.call')}</span>
            </Button>
          </div>
        ))}

        {contact.email ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F4E3] text-[#FF6F61] shadow-xs">
              <Envelope size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#224229]/75">
                {t('contact.email')}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-0.5 inline-flex min-h-[44px] items-center break-all text-base font-semibold text-[#224229] hover:underline sm:min-h-0"
              >
                {contact.email}
              </a>
            </div>
          </div>
        ) : null}

        {contact.address ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F4E3] text-[#FF6F61] shadow-xs">
              <MapPin size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#224229]/75">
                {t('contact.address')}
              </p>
              <p className="mt-0.5 break-words text-sm leading-relaxed text-[#252A24] sm:text-base">
                {contact.address}
              </p>
            </div>
          </div>
        ) : null}

        {contact.businessHours ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F4E3] text-[#FF6F61] shadow-xs">
              <Clock size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#224229]/75">
                {t('contact.businessHours')}
              </p>
              <p className="mt-0.5 text-sm text-[#252A24] sm:text-base">{contact.businessHours}</p>
            </div>
          </div>
        ) : null}
      </div>

      {whatsappHref || mapsHref ? (
        <div className="mt-1 flex flex-col gap-3 border-t border-[#224229]/12 pt-5">
          {whatsappHref ? (
            <Button href={whatsappHref} external variant="primary" size="md" className="w-full">
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>{t('footer.whatsapp')}</span>
            </Button>
          ) : null}

          {mapsHref ? (
            <Button
              href={mapsHref}
              external
              variant="secondary"
              size="md"
              className="w-full"
            >
              <ArrowSquareOut size={18} weight="bold" aria-hidden="true" />
              <span>{t('cta.maps')}</span>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
