import { Leaf, CheckCircle, Package, ChatCircleDots } from '@phosphor-icons/react';
import SectionHeading from '../common/SectionHeading';

const ICONS = [Leaf, CheckCircle, Package, ChatCircleDots];

export default function WhyChooseUs({ data }) {
  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={data.heading} description={data.description} />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => {
            const IconComponent = ICONS[index % ICONS.length];
            return (
              <div
                key={`${item.title}-${index}`}
                className="flex flex-col rounded-2xl border border-[#234B2C]/12 bg-white p-6 transition-colors hover:border-[#78933C]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8DFA5]/55 text-[#234B2C]">
                  <IconComponent size={22} weight="regular" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#234B2C]">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#252A24]/80">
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
