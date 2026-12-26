import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function AboutPreview({ introSection }) {
  const [imgError, setImgError] = useState(false);

  if (!introSection) return null;

  return (
    <section className="section-padding border-y border-[#224229]/12 bg-white">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 xl:gap-16">
          <div className="min-w-0 md:col-span-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-[#F8F4E3] shadow-sm">
              {introSection.image && !imgError ? (
                <img
                  src={introSection.image}
                  alt={introSection.imageAlt || introSection.heading}
                  loading="lazy"
                  decoding="async"
                  width="1000"
                  height="666"
                  onError={() => setImgError(true)}
                  className="aspect-[3/2] w-full object-cover"
                />
              ) : (
                <div className="aspect-[3/2] w-full bg-[#F8F4E3]" />
              )}
            </div>
          </div>

          <div className="min-w-0 md:col-span-7 lg:col-span-7">
            <h2 className="heading-section font-semibold text-[#224229]">
              {introSection.heading}
            </h2>
            {introSection.body ? (
              <p className="text-lead mt-4 max-w-[60ch] text-[#252A24]/85">
                {introSection.body}
              </p>
            ) : null}

            {introSection.ctaText && introSection.ctaLink ? (
              <div className="mt-7">
                <Button
                  to={introSection.ctaLink}
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <span>{introSection.ctaText}</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
