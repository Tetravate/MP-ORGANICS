import { useEffect, useRef, useState } from 'react';
import { Package, Scales, Drop } from '@phosphor-icons/react';
import SectionHeading from '../common/SectionHeading';
import { useLanguage } from '../../context/LanguageContext';

const ICONS = [Package, Scales, Drop];

function CountUpValue({ value, unit }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || animatedRef.current) return undefined;

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    let frameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        const duration = 900;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        setDisplay(0);
        frameId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold tracking-tight text-[#224229] sm:text-5xl">
      {display.toLocaleString('en-IN')}
      {unit ? <span className="ml-1.5 text-2xl font-semibold text-[#224229]/80 sm:text-3xl">{unit}</span> : null}
    </span>
  );
}

export default function Achievements({ data }) {
  const { lang } = useLanguage();
  if (!data || !data.enabled || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding border-y border-[#224229]/12 bg-[#F8F4E3]">
      <div className="site-container">
        <SectionHeading
          eyebrow={data.eyebrow || (lang === 'ta' ? 'ஆவணப்படுத்தப்பட்ட விவரங்கள்' : 'Documented Reach')}
          title={data.heading}
          description={data.description}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 xl:gap-6">
          {data.items.map((item, index) => {
            const IconComponent = ICONS[index % ICONS.length];
            return (
              <article
                key={`${item.label}-${index}`}
                className="flex min-w-0 flex-col rounded-2xl border border-[#224229]/12 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6F61]/55 hover:shadow-md xl:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F4E3] text-[#FF6F61]">
                  <IconComponent size={22} weight="regular" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <CountUpValue value={item.value} unit={item.unit} />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#224229]">
                  {item.label}
                </h3>
                {item.detail ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-[#252A24]/75">
                    {item.detail}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>

        {data.attributionNote ? (
          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-[#252A24]/70">
            {data.attributionNote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
