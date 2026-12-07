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

export default function ContactInformation({ contact }) {
  if (!contact) return null;

  const primaryTel = formatTelHref(contact.primaryPhone);
  const officeTel = formatTelHref(contact.officePhone);
  const careTel = formatTelHref(contact.customerCare);
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';
  const mapsHref = sanitizeUrl(contact.googleMapsUrl);

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-[#234B2C]/15 bg-[#E8DFA5]/25 p-6 sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#234B2C]">
          {contact.companyName || 'MP ORGANICS'}
        </h2>
        {contact.branchManager ? (
          <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#252A24]/90">
            <User size={16} className="text-[#234B2C]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#234B2C]">Branch Manager:</strong>{' '}
              {contact.branchManager}
            </span>
          </p>
        ) : null}
      </div>

      <div className="space-y-4 border-t border-[#234B2C]/15 pt-5">
        {contact.primaryPhone && primaryTel ? (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[#234B2C]/10 bg-white px-4 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Primary Contact
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#234B2C]">
                {contact.primaryPhone}
              </p>
            </div>
            <Button href={primaryTel} variant="primary" size="sm">
              <Phone size={16} weight="bold" aria-hidden="true" />
              <span>Call</span>
            </Button>
          </div>
        ) : null}

        {contact.officePhone && officeTel ? (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[#234B2C]/10 bg-white px-4 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Office Number
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#234B2C]">
                {contact.officePhone}
              </p>
            </div>
            <Button href={officeTel} variant="secondary" size="sm">
              <Phone size={16} weight="bold" aria-hidden="true" />
              <span>Call</span>
            </Button>
          </div>
        ) : null}

        {contact.customerCare && careTel ? (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[#234B2C]/10 bg-white px-4 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Customer Care
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#234B2C]">
                {contact.customerCare}
              </p>
            </div>
            <Button href={careTel} variant="secondary" size="sm">
              <Phone size={16} weight="bold" aria-hidden="true" />
              <span>Call</span>
            </Button>
          </div>
        ) : null}

        {contact.email ? (
          <div className="flex items-start gap-3.5 pt-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <Envelope size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-0.5 inline-block break-all text-base font-semibold text-[#234B2C] hover:underline"
              >
                {contact.email}
              </a>
            </div>
          </div>
        ) : null}

        {contact.address ? (
          <div className="flex items-start gap-3.5 pt-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <MapPin size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Address
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-[#252A24]">
                {contact.address}
              </p>
            </div>
          </div>
        ) : null}

        {contact.businessHours ? (
          <div className="flex items-start gap-3.5 pt-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#234B2C] shadow-xs">
              <Clock size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234B2C]/75">
                Business Hours
              </p>
              <p className="mt-0.5 text-sm text-[#252A24]">{contact.businessHours}</p>
            </div>
          </div>
        ) : null}
      </div>

      {whatsappHref || mapsHref ? (
        <div className="mt-2 flex flex-col gap-3 border-t border-[#234B2C]/15 pt-5">
          {whatsappHref ? (
            <Button href={whatsappHref} external variant="primary" size="md" className="w-full">
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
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
              <span>View on Google Maps</span>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
