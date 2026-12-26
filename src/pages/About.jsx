import { useState } from 'react';
import {
  ArrowRight,
  ArrowSquareOut,
  Leaf,
  MapPin,
  Phone,
  User,
  WhatsappLogo,
  Envelope,
} from '@phosphor-icons/react';
import SeoHead from '../components/common/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Reveal from '../components/common/Reveal';
import { getCompanyInfo, getContactInfo } from '../services/contentService';
import { useLanguage } from '../context/LanguageContext';
import { localizeCompany, localizeContact } from '../i18n/localize';
import { formatTelHref, formatWhatsAppHref } from '../utils/whatsapp';
import { sanitizeUrl } from '../utils/url';

function SafePhoto({
  src,
  alt,
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  aspectClass = 'aspect-[4/3]',
  imgClassName = 'h-full w-full object-cover',
  fallbackLabel = 'MP ORGANICS',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex ${aspectClass} w-full flex-col items-center justify-center gap-2 bg-[#E8DCC4]/55 text-[#1E3D2B]/70`}
      >
        <Leaf size={32} className="text-[#1E3D2B]" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={`${aspectClass} w-full ${imgClassName}`.trim()}
    />
  );
}

export default function About() {
  const { lang, t } = useLanguage();
  const company = localizeCompany(getCompanyInfo(), lang);
  const contact = localizeContact(getContactInfo(), lang);

  const hero = company.hero;
  const whatWeDo = company.whatWeDo;
  const commitment = company.commitment;
  const locationSection = company.locationSection;
  const whoWeAreImage = company.images[0];

  const primaryCallHref = formatTelHref(contact.primaryPhone);
  const whatsappHref = contact.whatsappEnabled
    ? formatWhatsAppHref(contact.whatsappNumber, contact.whatsappDefaultMessage)
    : '';
  const mapsHref = sanitizeUrl(contact.googleMapsUrl);
  const [commitmentImgError, setCommitmentImgError] = useState(false);

  const phoneEntries = [
    { label: t('contact.primaryPhone'), value: contact.primaryPhone, href: formatTelHref(contact.primaryPhone) },
    { label: t('contact.officePhone'), value: contact.officePhone, href: formatTelHref(contact.officePhone) },
    { label: t('contact.customerCare'), value: contact.customerCare, href: formatTelHref(contact.customerCare) },
  ].filter((entry) => entry.value && entry.href);

  return (
    <div className="bg-[#F5F2E5] text-[#252A24]">
      <SeoHead
        exactTitle
        title="About MP ORGANICS | Agricultural Products in Theni"
        description="Learn about MP ORGANICS, an agricultural products retail and distribution business serving farmers and agricultural customers in Annaimalayanpatti, Theni, Tamil Nadu."
        image={hero.image || whoWeAreImage?.src}
      />

      {/* Section 1: Hero – Introducing MP ORGANICS */}
      <section className="border-b border-[#1E3D2B]/12 bg-[#F5F2E5] py-10 sm:py-14 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:col-span-6">
              {hero.eyebrow ? (
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1E3D2B]/15 bg-[#E8DCC4]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3D2B]">
                  <span className="h-2 w-2 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                  <span>{hero.eyebrow}</span>
                </p>
              ) : null}

              <h1 className="heading-hero font-bold text-[#1E3D2B]">
                {hero.heading}
              </h1>

              {hero.description ? (
                <p className="text-lead mt-4 max-w-[58ch] text-[#252A24]/85 sm:mt-5">
                  {hero.description}
                </p>
              ) : null}

              {hero.tagline ? (
                <p className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[#1E3D2B]/12 bg-[#E8DCC4]/55 px-4 py-2.5 text-sm font-semibold text-[#1E3D2B] sm:text-base">
                  <Leaf size={18} weight="fill" className="shrink-0 text-[#1E3D2B]" aria-hidden="true" />
                  <span>{hero.tagline}</span>
                </p>
              ) : null}

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  to={hero.primaryCtaLink || '/products'}
                  variant="primary"
                  size="lg"
                  className="w-full !border-[#1E3D2B] !bg-[#1E3D2B] !text-white hover:!bg-[#152D1F] sm:w-auto"
                >
                  <span>{hero.primaryCtaText || 'Explore Our Products'}</span>
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </Button>

                <Button
                  to={hero.secondaryCtaLink || '/contact'}
                  variant="secondary"
                  size="lg"
                  className="w-full !border-[#1E3D2B]/25 !bg-white !text-[#1E3D2B] hover:!border-[#FF6F61]/60 hover:!bg-[#E8DCC4]/40 sm:w-auto"
                >
                  <span>{hero.secondaryCtaText || 'Contact Us'}</span>
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#1E3D2B]/15 bg-white p-1.5 shadow-sm sm:p-2">
                <div className="overflow-hidden rounded-xl">
                  <SafePhoto
                    src={hero.image}
                    alt={hero.imageAlt}
                    width="1248"
                    height="832"
                    loading="eager"
                    fetchPriority="high"
                    aspectClass="aspect-[3/2]"
                    imgClassName="object-cover transition-transform duration-500 hover:scale-[1.02]"
                    fallbackLabel="MP ORGANICS Agricultural Products"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Who We Are */}
      <section className="section-padding border-b border-[#1E3D2B]/12 bg-white">
        <div className="site-container">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="min-w-0 lg:col-span-6">
                <SectionHeading
                  eyebrow="Who We Are"
                  title={`About ${company.companyName}`}
                  titleClassName="text-[#1E3D2B]"
                  eyebrowClassName="text-[#1E3D2B]"
                  dotClassName="bg-[#FF6F61]"
                />

                <p className="mt-5 max-w-[62ch] whitespace-pre-line text-base leading-relaxed text-[#252A24]/85 sm:text-[17px]">
                  {company.aboutContent}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#1E3D2B]/12 bg-[#E8DCC4]/45 px-4 py-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3D2B]/75">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1E3D2B] sm:text-base">
                      Annaimalayanpatti, Theni, Tamil Nadu
                    </p>
                  </div>

                  {company.branchManager ? (
                    <div className="rounded-xl border border-[#1E3D2B]/12 bg-[#E8DCC4]/45 px-4 py-3.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3D2B]/75">
                        Branch Manager
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#1E3D2B] sm:text-base">
                        {company.branchManager}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <figure className="overflow-hidden rounded-2xl border border-[#1E3D2B]/12 bg-[#F5F2E5] shadow-sm">
                  <SafePhoto
                    src={whoWeAreImage?.src}
                    alt={whoWeAreImage?.alt || 'MP ORGANICS agricultural retail shop in Theni, Tamil Nadu'}
                    width="1248"
                    height="832"
                    aspectClass="aspect-[3/2]"
                    imgClassName="object-cover transition-transform duration-500 hover:scale-[1.02]"
                    fallbackLabel="MP ORGANICS Shop"
                  />
                  {whoWeAreImage?.caption ? (
                    <figcaption className="border-t border-[#1E3D2B]/10 bg-[#E8DCC4]/40 px-5 py-3 text-xs font-medium text-[#1E3D2B]/85 sm:text-sm">
                      {whoWeAreImage.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: What We Do */}
      {whatWeDo.items.length > 0 ? (
        <section className="section-padding border-b border-[#1E3D2B]/12 bg-[#F5F2E5]">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                eyebrow="What We Do"
                title={whatWeDo.heading}
                description={whatWeDo.description}
                titleClassName="text-[#1E3D2B]"
                eyebrowClassName="text-[#1E3D2B]"
                dotClassName="bg-[#FF6F61]"
              />

              <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-3 xl:gap-7">
                {whatWeDo.items.map((item, index) => (
                  <article
                    key={`${item.title}-${index}`}
                    className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#1E3D2B]/12 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6F61]/55 hover:shadow-md"
                  >
                    <div className="overflow-hidden border-b border-[#1E3D2B]/10 bg-[#E8DCC4]/35">
                      <SafePhoto
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        width="800"
                        height="640"
                        aspectClass="aspect-[5/4]"
                        imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={item.title}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6 xl:p-7">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E8DCC4]/75 px-3 py-1 text-xs font-semibold tracking-wider text-[#1E3D2B]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                        <span>0{index + 1}</span>
                      </span>

                      <h3 className="mt-4 break-words font-display text-xl font-semibold tracking-tight text-[#1E3D2B]">
                        {item.title}
                      </h3>

                      {item.description ? (
                        <p className="mt-2.5 break-words text-sm leading-relaxed text-[#252A24]/80 sm:text-[15px]">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Section 4: Our Core Values */}
      {company.values.length > 0 ? (
        <section className="section-padding border-b border-[#1E3D2B]/12 bg-white">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                eyebrow="Our Core Values"
                title={company.valuesHeading}
                titleClassName="text-[#1E3D2B]"
                eyebrowClassName="text-[#1E3D2B]"
                dotClassName="bg-[#FF6F61]"
              />

              <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
                {company.values.map((value, index) => (
                  <article
                    key={`${value.title}-${index}`}
                    className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#1E3D2B]/12 bg-[#E8DCC4]/35 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6F61]/55 hover:bg-[#E8DCC4]/50 hover:shadow-md xl:p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#1E3D2B]/15 bg-white shadow-xs ring-2 ring-[#E8DCC4]/80 transition-all duration-200 group-hover:ring-[#FF6F61]/45">
                        <SafePhoto
                          src={value.image}
                          alt={value.imageAlt || value.title}
                          width="256"
                          height="256"
                          aspectClass="aspect-square"
                          imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          fallbackLabel={value.title}
                        />
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#1E3D2B] ring-1 ring-[#1E3D2B]/10">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                        <span>0{index + 1}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 break-words font-display text-lg font-semibold tracking-tight text-[#1E3D2B] xl:text-xl">
                      {value.title}
                    </h3>

                    {value.description ? (
                      <p className="mt-2.5 break-words text-sm leading-relaxed text-[#252A24]/85 sm:text-[15px]">
                        {value.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Section 5: Our Commitment */}
      <section className="relative overflow-hidden bg-[#1E3D2B] text-white">
        {commitment.image && !commitmentImgError ? (
          <img
            src={commitment.image}
            alt={commitment.imageAlt || commitment.heading}
            width="1376"
            height="768"
            loading="lazy"
            onError={() => setCommitmentImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        ) : null}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1E3D2B] via-[#1E3D2B]/90 to-[#1E3D2B]/70"
          aria-hidden="true"
        />

        <div className="site-container relative z-10 py-14 sm:py-20 lg:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E8DCC4]/30 bg-[#1E3D2B]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCC4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                <span>Our Commitment</span>
              </p>

              <h2 className="heading-section mt-4 font-bold text-white">
                {commitment.heading}
              </h2>

              {commitment.body ? (
                <p className="text-lead mt-5 max-w-[62ch] whitespace-pre-line text-white/90">
                  {commitment.body}
                </p>
              ) : null}

              <div className="mt-8">
                <Button
                  to={commitment.ctaLink || '/products'}
                  variant="cream"
                  size="lg"
                  className="w-full !border-[#E8DCC4] !bg-[#E8DCC4] !text-[#1E3D2B] hover:!bg-white sm:w-auto"
                >
                  <span>{commitment.ctaText || 'Explore Our Products'}</span>
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 6: Location and Contact */}
      <section className="section-padding bg-[#F5F2E5]">
        <div className="site-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <SectionHeading
                  eyebrow="Location & Contact"
                  title={locationSection.heading}
                  description={locationSection.description}
                  titleClassName="text-[#1E3D2B]"
                  eyebrowClassName="text-[#1E3D2B]"
                  dotClassName="bg-[#FF6F61]"
                />

                <div className="mt-7 rounded-2xl border border-[#1E3D2B]/12 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E3D2B]/12 pb-5">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#1E3D2B]">
                          {contact.companyName || company.companyName}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#252A24]/80 sm:text-base">
                          {locationSection.locationLabel}
                        </p>
                      </div>

                      {contact.branchManager ? (
                        <div className="inline-flex items-center gap-2 rounded-xl bg-[#E8DCC4]/55 px-3.5 py-2 text-sm text-[#1E3D2B]">
                          <User size={16} weight="bold" className="shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Branch Manager:</strong> {contact.branchManager}
                          </span>
                        </div>
                      ) : null}
                    </div>

                    {contact.address ? (
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8DCC4]/70 text-[#1E3D2B]">
                          <MapPin size={20} weight="bold" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3D2B]/75">
                            Business Address
                          </p>
                          <p className="mt-1 break-words text-sm leading-relaxed text-[#252A24] sm:text-base">
                            {contact.address}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {phoneEntries.length > 0 ? (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {phoneEntries.map((entry) => (
                          <a
                            key={entry.label}
                            href={entry.href}
                            className="flex min-h-[44px] flex-col justify-center rounded-xl border border-[#1E3D2B]/12 bg-[#F5F2E5]/70 px-4 py-3 transition-colors hover:border-[#FF6F61]/55 hover:bg-[#E8DCC4]/45"
                          >
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3D2B]/75">
                              {entry.label}
                            </span>
                            <span className="mt-0.5 text-sm font-semibold text-[#1E3D2B] sm:text-base">
                              {entry.value}
                            </span>
                          </a>
                        ))}
                      </div>
                    ) : null}

                    {contact.email ? (
                      <div className="flex items-center gap-3 text-sm sm:text-base">
                        <Envelope size={18} className="shrink-0 text-[#1E3D2B]" aria-hidden="true" />
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-semibold text-[#1E3D2B] hover:underline"
                        >
                          {contact.email}
                        </a>
                      </div>
                    ) : null}

                    <div className="flex flex-col gap-3 border-t border-[#1E3D2B]/12 pt-5 sm:flex-row sm:flex-wrap">
                      {primaryCallHref ? (
                        <Button
                          href={primaryCallHref}
                          variant="primary"
                          size="md"
                          className="w-full !border-[#1E3D2B] !bg-[#1E3D2B] !text-white hover:!bg-[#152D1F] sm:w-auto"
                        >
                          <Phone size={18} weight="bold" aria-hidden="true" />
                          <span>Call Now</span>
                        </Button>
                      ) : null}

                      {whatsappHref ? (
                        <Button
                          href={whatsappHref}
                          external
                          variant="secondary"
                          size="md"
                          className="w-full !border-[#1E3D2B]/25 !bg-[#E8DCC4]/55 !text-[#1E3D2B] hover:!border-[#FF6F61]/60 hover:!bg-[#E8DCC4] sm:w-auto"
                        >
                          <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </Button>
                      ) : null}

                      <Button
                        to="/contact"
                        variant="secondary"
                        size="md"
                        className="w-full !border-[#1E3D2B]/25 !bg-white !text-[#1E3D2B] hover:!border-[#FF6F61]/60 hover:!bg-[#F5F2E5] sm:w-auto"
                      >
                        <span>Contact Us</span>
                        <ArrowRight size={16} weight="bold" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1E3D2B]/15 bg-[#1E3D2B] p-6 text-white shadow-sm sm:p-8">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8DCC4] text-[#1E3D2B]">
                      <MapPin size={24} weight="fill" aria-hidden="true" />
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCC4]">
                      Visit Our Location
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                      Annaimalayanpatti, Theni
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                      {contact.address || locationSection.locationLabel}
                    </p>
                  </div>

                  <div className="mt-8 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                    <p className="text-xs font-medium text-[#E8DCC4]">
                      Google Maps Directions
                    </p>
                    <p className="mt-1 text-sm text-white/85">
                      Open our verified business location directly in Google Maps for directions.
                    </p>

                    {mapsHref ? (
                      <div className="mt-4">
                        <Button
                          href={mapsHref}
                          external
                          variant="cream"
                          size="md"
                          className="w-full !border-[#E8DCC4] !bg-[#E8DCC4] !text-[#1E3D2B] hover:!bg-white"
                        >
                          <ArrowSquareOut size={18} weight="bold" aria-hidden="true" />
                          <span>View on Google Maps</span>
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
