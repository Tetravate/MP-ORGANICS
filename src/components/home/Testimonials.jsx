import { Quotes } from '@phosphor-icons/react';
import SectionHeading from '../common/SectionHeading';
import { useLanguage } from '../../context/LanguageContext';

export default function Testimonials({ data }) {
  const { lang } = useLanguage();
  if (!data || !data.enabled || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding border-t border-[#224229]/12 bg-[#F8F4E3]">
      <div className="site-container">
        <SectionHeading
          eyebrow={data.eyebrow || (lang === 'ta' ? 'வாடிக்கையாளர் கருத்துக்கள்' : 'Customer Feedback')}
          title={data.heading}
          description={data.description}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 xl:gap-6">
          {data.items.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-[#224229]/12 bg-white p-6 shadow-sm xl:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <Quotes size={26} weight="fill" className="text-[#FF6F61]" aria-hidden="true" />
                {item.isSample || item.label ? (
                  <span className="inline-flex items-center rounded-full border border-[#224229]/15 bg-[#F8F4E3] px-2.5 py-0.5 text-[11px] font-semibold text-[#224229]">
                    {item.label || 'Sample testimonial'}
                  </span>
                ) : null}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#252A24]/85 sm:text-[15px]">
                “{item.quote}”
              </blockquote>

              <footer className="mt-5 border-t border-[#224229]/10 pt-4">
                <p className="font-display text-base font-semibold text-[#224229]">
                  {item.name}
                </p>
                {item.location ? (
                  <p className="mt-0.5 text-xs text-[#252A24]/70">{item.location}</p>
                ) : null}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
