import SeoHead from '../components/common/SeoHead';
import SectionHeading from '../components/common/SectionHeading';
import ContactCTA from '../components/home/ContactCTA';
import { getCompanyInfo, getHomepageContent } from '../services/contentService';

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

      <section className="page-header-padding border-b border-[#234B2C]/10 bg-[#FAF8F0]">
        <div className="site-container">
          <div className="max-w-3xl min-w-0">
            <h1 className="heading-page font-bold text-[#234B2C]">
              About {company.companyName}
            </h1>
            {company.tagline ? (
              <p className="mt-3 text-lg font-medium text-[#78933C]">{company.tagline}</p>
            ) : null}
            {company.branchManager ? (
              <p className="mt-2 text-sm font-semibold text-[#234B2C] sm:text-base">
                Branch Manager: <span className="font-medium text-[#252A24]">{company.branchManager}</span>
              </p>
            ) : null}
            {company.introduction ? (
              <p className="text-lead mt-5 text-[#252A24]/85">
                {company.introduction}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {company.aboutContent || company.images.length > 0 ? (
        <section className="section-padding">
          <div className="site-container">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {company.aboutContent ? (
                <div className={company.images.length > 0 ? 'min-w-0 lg:col-span-6' : 'min-w-0 lg:col-span-9'}>
                  <SectionHeading title="Our Background" />
                  <p className="text-lead mt-5 max-w-[65ch] whitespace-pre-line text-[#252A24]/85">
                    {company.aboutContent}
                  </p>
                </div>
              ) : null}

              {company.images.length > 0 ? (
                <div
                  className={
                    company.aboutContent
                      ? 'grid min-w-0 grid-cols-1 gap-6 lg:col-span-6'
                      : 'grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-12'
                  }
                >
                  {company.images.map((img, index) => (
                    <figure
                      key={`${img.src}-${index}`}
                      className="overflow-hidden rounded-2xl border border-[#234B2C]/12 bg-white shadow-sm"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        width="1200"
                        height="896"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      {img.caption ? (
                        <figcaption className="border-t border-[#234B2C]/10 px-5 py-3 text-xs text-[#252A24]/75 sm:text-sm">
                          {img.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-padding border-y border-[#234B2C]/10 bg-[#E8DFA5]/25">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:gap-8">
            {company.mission ? (
              <div className="min-w-0 rounded-2xl border border-[#234B2C]/12 bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#234B2C]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                  {company.mission}
                </p>
              </div>
            ) : null}

            {company.vision ? (
              <div className="min-w-0 rounded-2xl border border-[#234B2C]/12 bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#234B2C]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#252A24]/85 sm:text-lg">
                  {company.vision}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {company.values.length > 0 ? (
        <section className="section-padding">
          <div className="site-container">
            <SectionHeading title="Our Values" />

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 xl:gap-7">
              {company.values.map((value, index) => (
                <div
                  key={`${value.title}-${index}`}
                  className="min-w-0 rounded-2xl border border-[#234B2C]/12 bg-white p-6 xl:p-7"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#78933C]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#234B2C]">
                    {value.title}
                  </h3>
                  {value.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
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
