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

export default function ContactInformation({ contact }) {
  if (!contact) return null;

  const phoneItems = [
    {
      label: 'Primary Contact',
      number: contact.primaryPhone,
      href: formatTelHref(contact.primaryPhone),
      variant: 'primary',
    },
    {
      label: 'Office Number',
      number: contact.officePhone,
      href: formatTelHref(contact.officePhone),
      variant: 'secondary',
    },
    {
      label: 'Customer Care',
      number: contact.customerCare,
      href: formatTelHref(contact.customerCare),
      variant: 'secondary',
    },
  ].filter((item) => item.number && item.href);

  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';

  return (
    <div className="flex min-w-0 flex-col gap-6 rounded-2xl border border-[#234B2C]/15 bg-[#E8DFA5]/25 p-5 sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#234B2C]">
          {contact.companyName || 'MP ORGANICS'}
        </h2>
        {contact.branchManager ? (
          <p className="mt-1.5 inline-flex flex-wrap items-center gap-2 text-sm font-medium text-[#252A24]/90 sm:text-base">
            <User size={16} className="shrink-0 text-[#234B2C]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#234B2C]">Branch Manager:</strong>{' '}
              {contact.branchManager}
            </span>
          </p>
        ) : null}
      </div>

      <div className="space-y-3.5 border-t border-[#234B2C]/15 pt-5">
        {phoneItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#234B2C]/10 bg-white px-3.5 py-3 sm:px-4"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#234B2C]/75 sm:text-xs">
                {item.label}
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#234B2C]">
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
              <span>Call</span>
            </Button>
          </div>
        ))}

        {contact.email ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <Envelope size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#234B2C]/75">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-0.5 inline-flex min-h-[44px] items-center break-all text-base font-semibold text-[#234B2C] hover:underline sm:min-h-0"
              >
                {contact.email}
              </a>
            </div>
          </div>
        ) : null}

        {contact.address ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <MapPin size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#234B2C]/75">
                Address
              </p>
              <p className="mt-0.5 break-words text-sm leading-relaxed text-[#252A24] sm:text-base">
                {contact.address}
              </p>
            </div>
          </div>
        ) : null}

        {contact.businessHours ? (
          <div className="flex items-start gap-3.5 pt-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <Clock size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#234B2C]/75">
                Business Hours
              </p>
              <p className="mt-0.5 text-sm text-[#252A24] sm:text-base">{contact.businessHours}</p>
            </div>
          </div>
        ) : null}
      </div>

      {whatsappHref || contact.googleMapsUrl ? (
        <div className="mt-1 flex flex-col gap-3 border-t border-[#234B2C]/15 pt-5">
          {whatsappHref ? (
            <Button href={whatsappHref} external variant="primary" size="md" className="w-full">
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </Button>
          ) : null}

          {contact.googleMapsUrl ? (
            <Button
              href={contact.googleMapsUrl}
              external
              variant="secondary"
              size="md"
              className="w-full"
            >
              <ArrowSquareOut size={18} weight="bold" aria-hidden="true" />
              <span>View on Google Maps</span>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
