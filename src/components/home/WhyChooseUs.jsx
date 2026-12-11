import { Leaf, CheckCircle, Package, ChatCircleDots } from '@phosphor-icons/react';
import SectionHeading from '../common/SectionHeading';

const ICONS = [Leaf, CheckCircle, Package, ChatCircleDots];

export default function WhyChooseUs({ data }) {
  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding">
      <div className="site-container">
        <SectionHeading title={data.heading} description={data.description} />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {data.items.map((item, index) => {
            const IconComponent = ICONS[index % ICONS.length];
            return (
              <div
                key={`${item.title}-${index}`}
                className="flex min-w-0 flex-col rounded-2xl border border-[#234B2C]/12 bg-white p-6 transition-colors hover:border-[#78933C]/50 xl:p-7"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8DFA5]/55 text-[#234B2C]">
                  <IconComponent size={22} weight="regular" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#234B2C] xl:text-xl">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
                    {item.description}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
