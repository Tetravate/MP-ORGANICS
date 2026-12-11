import { useState } from 'react';
import { Leaf } from '@phosphor-icons/react';
import SeoHead from '../components/common/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import ContactCTA from '../components/home/ContactCTA';
import { getCompanyInfo, getHomepageContent } from '../services/contentService';

function CompanyFigure({ img }) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-white shadow-sm">
      {!imgError ? (
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          width="1200"
          height="896"
          onError={() => setImgError(true)}
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#F8F4E3] text-[#224229]/60">
          <Leaf size={36} className="text-[#FF6F61]" aria-hidden="true" />
          <span className="text-sm font-medium">Company Image</span>
        </div>
      )}
      {img.caption ? (
        <figcaption className="border-t border-[#224229]/10 px-5 py-3 text-xs text-[#252A24]/75">
          {img.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function About() {
  const company = getCompanyInfo();
  const homepage = getHomepageContent();

  return (
    <>
      <SeoHead
        title="About Us"
        description={
          company.introduction ||
          `Learn about ${company.companyName}, our mission, vision, and values.`
        }
        image={company.images[0]?.src}
      />

      <section className="border-b border-[#224229]/12 bg-[#F8F4E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#224229] sm:text-5xl">
              About {company.companyName}
            </h1>
            {company.tagline ? (
              <p className="mt-3 text-lg font-medium text-[#224229]/85">{company.tagline}</p>
            ) : null}
            {company.branchManager ? (
              <p className="mt-2 text-sm font-semibold text-[#224229]">
                Branch Manager: <span className="font-medium text-[#252A24]">{company.branchManager}</span>
              </p>
            ) : null}
            {company.introduction ? (
              <p className="mt-5 text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                {company.introduction}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {company.aboutContent || company.images.length > 0 ? (
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {company.aboutContent ? (
                <div className={company.images.length > 0 ? 'lg:col-span-6' : 'lg:col-span-9'}>
                  <SectionHeading title="Our Background" />
                  <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                    {company.aboutContent}
                  </p>
                </div>
              ) : null}

              {company.images.length > 0 ? (
                <div
                  className={
                    company.aboutContent
                      ? 'grid grid-cols-1 gap-6 lg:col-span-6'
                      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-12'
                  }
                >
                  {company.images.map((img, index) => (
                    <CompanyFigure key={`${img.src}-${index}`} img={img} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-[#224229]/12 bg-white/70 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {company.mission ? (
              <div className="rounded-2xl border border-[#224229]/12 bg-white p-7 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#224229]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#252A24]/85">
                  {company.mission}
                </p>
              </div>
            ) : null}

            {company.vision ? (
              <div className="rounded-2xl border border-[#224229]/12 bg-white p-7 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#224229]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#252A24]/85">
                  {company.vision}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {company.values.length > 0 ? (
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Our Values" />

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {company.values.map((value, index) => (
                <div
                  key={`${value.title}-${index}`}
                  className="rounded-2xl border border-[#224229]/12 bg-white p-6 transition-colors hover:border-[#FF6F61]/55"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#224229]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#224229]">
                    {value.title}
                  </h3>
                  {value.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-[#252A24]/80">
                      {value.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCTA data={homepage.contactCta} />
    </>
  );
}
