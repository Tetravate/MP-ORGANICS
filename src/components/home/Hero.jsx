import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function Hero({ hero }) {
  const [imgError, setImgError] = useState(false);

  if (!hero) return null;

  return (
    <section className="border-b border-[#224229]/12 bg-[#F8F4E3]">
      <div className="site-container py-8 sm:py-12 md:py-14 lg:py-16 xl:py-20">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 xl:gap-16">
          <div className="min-w-0 md:col-span-6 lg:col-span-5 xl:col-span-5">
            {hero.eyebrow ? (
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#224229]">
                <span className="h-2 w-2 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                <span>{hero.eyebrow}</span>
              </p>
            ) : null}

            <h1 className="heading-hero font-bold text-[#224229]">
              {hero.heading}
            </h1>

            {hero.description ? (
              <p className="text-lead mt-4 max-w-[54ch] text-[#252A24]/85 sm:mt-5">
                {hero.description}
              </p>
            ) : null}

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              {hero.primaryCtaText && hero.primaryCtaLink ? (
                <Button
                  to={hero.primaryCtaLink}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </Button>
              ) : null}

              {hero.secondaryCtaText && hero.secondaryCtaLink ? (
                <Button
                  to={hero.secondaryCtaLink}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>{hero.secondaryCtaText}</span>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="min-w-0 md:col-span-6 lg:col-span-7 xl:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-white shadow-sm">
              {hero.image && !imgError ? (
                <img
                  src={hero.image}
                  srcSet={
                    hero.image === '/images/banners/hero-organic.webp'
                      ? '/images/banners/hero-organic-mobile.webp 720w, /images/banners/hero-organic.webp 1200w'
                      : undefined
                  }
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 58vw, 720px"
                  alt={hero.imageAlt || hero.heading}
                  width="1200"
                  height="800"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="aspect-[3/2] w-full object-cover"
                />
              ) : (
                <div className="aspect-[3/2] w-full bg-[#F8F4E3]" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
