import { Link } from 'react-router-dom';
import { Phone, WhatsappLogo, Envelope, MapPin } from '@phosphor-icons/react';
import {
  getCompanyInfo,
  getContactInfo,
  getVideoSettings,
} from '../../services/contentService';
import { formatTelHref, formatWhatsAppHref } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const company = getCompanyInfo();
  const contact = getContactInfo();
  const videos = getVideoSettings();

  const footerLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.products'), to: '/products' },
    ...(videos.enabled ? [{ label: t('nav.videos'), to: '/videos' }] : []),
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  const primaryTel = formatTelHref(contact.primaryPhone);
  const officeTel = formatTelHref(contact.officePhone);
  const careTel = formatTelHref(contact.customerCare);
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';

  return (
    <footer className="border-t border-[#224229]/15 bg-[#224229] text-white">
      <div className="site-container pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          <div className="min-w-0 md:col-span-5">
            <Link to="/" className="inline-flex min-h-[44px] items-center gap-3">
              <img
                src="/logo/mp-organics-mark.svg"
                alt=""
                width="36"
                height="36"
                className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[#F8F4E3]/30"
              />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {company.companyName}
              </span>
            </Link>
            {company.tagline ? (
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F8F4E3]/85 sm:text-base">
                {company.tagline}
              </p>
            ) : null}
            {contact.branchManager ? (
              <p className="mt-3 text-sm text-white/85">
                <span className="font-medium text-[#F8F4E3]">{t('footer.branchManager')}:</span>{' '}
                {contact.branchManager}
              </p>
            ) : null}
          </div>

          <div className="min-w-0 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F4E3]/80">
              {t('footer.navigation')}
            </h2>
            <ul className="mt-3 space-y-1">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-white/85 transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F4E3]/80">
              {t('footer.directContact')}
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-white/90">
              {contact.primaryPhone && primaryTel ? (
                <li>
                  <a
                    href={primaryTel}
                    className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    <Phone size={18} className="shrink-0 text-[#FF6F61]" aria-hidden="true" />
                    <span>{t('footer.primary')}: {contact.primaryPhone}</span>
                  </a>
                </li>
              ) : null}

              {contact.officePhone && officeTel ? (
                <li>
                  <a
                    href={officeTel}
                    className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    <Phone size={18} className="shrink-0 text-[#FF6F61]" aria-hidden="true" />
                    <span>{t('footer.office')}: {contact.officePhone}</span>
                  </a>
                </li>
              ) : null}

              {contact.customerCare && careTel ? (
                <li>
                  <a
                    href={careTel}
                    className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    <Phone size={18} className="shrink-0 text-[#FF6F61]" aria-hidden="true" />
                    <span>{t('footer.customerCare')}: {contact.customerCare}</span>
                  </a>
                </li>
              ) : null}

              {whatsappHref ? (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    <WhatsappLogo
                      size={18}
                      className="shrink-0 text-[#FF6F61]"
                      aria-hidden="true"
                    />
                    <span>{t('footer.whatsapp')}</span>
                  </a>
                </li>
              ) : null}

              {contact.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2.5 break-all transition-colors hover:text-[#FF6F61] sm:min-h-[36px]"
                  >
                    <Envelope size={18} className="shrink-0 text-[#FF6F61]" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </li>
              ) : null}

              {contact.address ? (
                <li className="flex items-start gap-2.5 pt-1 text-white/80">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#FF6F61]" aria-hidden="true" />
                  <span className="break-words leading-relaxed">{contact.address}</span>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.companyName}. All rights reserved.
          </p>
          {contact.businessHours ? <p>{contact.businessHours}</p> : null}
        </div>
      </div>
    </footer>
  );
}
