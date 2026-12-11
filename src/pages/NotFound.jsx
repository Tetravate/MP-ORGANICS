import { ArrowLeft } from '@phosphor-icons/react';
import Button from '../components/common/Button';
import SeoHead from '../components/common/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on MP Organics."
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#224229]">
            <span className="h-2 w-2 rounded-full bg-[#FF6F61]" aria-hidden="true" />
            <span>404</span>
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#224229] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#252A24]/80 sm:text-lg">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="primary" size="md">
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              <span>Return Home</span>
            </Button>
            <Button to="/products" variant="secondary" size="md">
              <span>Explore Products</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
