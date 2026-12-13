import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver reveal wrapper that respects `prefers-reduced-motion`.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (visible) return undefined;
    const node = ref.current;
    if (!node) {
      setVisible(true);
      return undefined;
    }

    const revealIfPastOrVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfPastOrVisible()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );

    const onScrollFallback = () => {
      if (revealIfPastOrVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollFallback);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
