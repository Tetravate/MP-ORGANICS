import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function AboutPreview({ introSection }) {
  const [imgError, setImgError] = useState(false);

  if (!introSection) return null;

  return (
    <section className="section-padding border-y border-[#234B2C]/10 bg-[#E8DFA5]/25">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 xl:gap-16">
          <div className="min-w-0 md:col-span-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#234B2C]/12 bg-white shadow-sm">
              {introSection.image && !imgError ? (
                <img
                  src={introSection.image}
                  alt={introSection.imageAlt || introSection.heading}
                  loading="lazy"
                  width="1200"
                  height="896"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="aspect-[4/3] w-full bg-[#E8DFA5]/40" />
              )}
            </div>
          </div>

          <div className="min-w-0 md:col-span-7 lg:col-span-7">
            <h2 className="heading-section font-semibold text-[#234B2C]">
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
