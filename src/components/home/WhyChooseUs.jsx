import { useState } from 'react';
import { Plant, Package, ClipboardText, ChatCircleDots } from '@phosphor-icons/react';
import SectionHeading from '../common/SectionHeading';

const FALLBACK_ICONS = [Plant, Package, ClipboardText, ChatCircleDots];

export default function WhyChooseUs({ data }) {
  const [failedImages, setFailedImages] = useState({});

  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding">
      <div className="site-container">
        <SectionHeading
          title={data.heading}
          description={data.description}
          titleClassName="text-[#1E3D2B]"
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {data.items.map((item, index) => {
            const FallbackIcon = FALLBACK_ICONS[index % FALLBACK_ICONS.length];
            const showImage = Boolean(item.image) && !failedImages[index];

            return (
              <article
                key={`${item.title}-${index}`}
                className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#224229]/12 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6F61]/60 hover:shadow-md xl:p-7"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#224229]/12 bg-[#F8F4E3] ring-2 ring-[#F8F4E3] transition-colors duration-200 group-hover:ring-[#FF6F61]/45">
                  {showImage ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      width="96"
                      height="96"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [index]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#FF6F61]">
                      <FallbackIcon size={28} weight="regular" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <h3 className="mt-5 break-words font-display text-lg font-semibold tracking-tight text-[#224229] transition-colors duration-200 group-hover:text-[#224229] xl:text-xl">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2.5 break-words text-sm leading-relaxed text-[#252A24]/80 sm:text-[15px]">
                    {item.description}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
