import { ArrowLeft } from '@phosphor-icons/react';
import Button from '../components/common/Button';
import SeoHead from '../components/common/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on MP Organics."
        noindex
      />
      <section className="section-padding">
        <div className="site-container max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#224229]">
            <span className="h-2 w-2 rounded-full bg-[#FF6F61]" aria-hidden="true" />
            <span>404</span>
          </p>
          <h1 className="heading-page mt-2 font-bold text-[#224229]">
            Page Not Found
          </h1>
          <p className="text-lead mt-4 text-[#252A24]/80">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/" variant="primary" size="md" className="w-full sm:w-auto">
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              <span>Return Home</span>
            </Button>
            <Button to="/products" variant="secondary" size="md" className="w-full sm:w-auto">
              <span>Explore Products</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
