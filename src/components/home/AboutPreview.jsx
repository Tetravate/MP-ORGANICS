import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function AboutPreview({ introSection }) {
  const [imgError, setImgError] = useState(false);

  if (!introSection) return null;

  return (
    <section className="border-y border-[#234B2C]/10 bg-[#E8DFA5]/25 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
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

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#234B2C] sm:text-4xl">
              {introSection.heading}
            </h2>
            {introSection.body ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                {introSection.body}
              </p>
            ) : null}

            {introSection.ctaText && introSection.ctaLink ? (
              <div className="mt-7">
                <Button to={introSection.ctaLink} variant="primary" size="md">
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
