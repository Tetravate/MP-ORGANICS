import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function Hero({ hero }) {
  const [imgError, setImgError] = useState(false);

  if (!hero) return null;

  return (
    <section className="border-b border-[#234B2C]/10 bg-[#FAF8F0]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            {hero.eyebrow ? (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#78933C]">
                {hero.eyebrow}
              </p>
            ) : null}

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#234B2C] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {hero.heading}
            </h1>

            {hero.description ? (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                {hero.description}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {hero.primaryCtaText && hero.primaryCtaLink ? (
                <Button to={hero.primaryCtaLink} variant="primary" size="lg">
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </Button>
              ) : null}

              {hero.secondaryCtaText && hero.secondaryCtaLink ? (
                <Button to={hero.secondaryCtaLink} variant="secondary" size="lg">
                  <span>{hero.secondaryCtaText}</span>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#234B2C]/12 bg-[#E8DFA5]/30 shadow-sm">
              {hero.image && !imgError ? (
                <img
                  src={hero.image}
                  alt={hero.imageAlt || hero.heading}
                  width="1376"
                  height="768"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="aspect-[16/10] w-full bg-[#E8DFA5]/40" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
