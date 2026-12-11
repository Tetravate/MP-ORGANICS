import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import ProductGrid from '../products/ProductGrid';

export default function FeaturedProducts({ section, products = [] }) {
  if (!section) return null;

  return (
    <section className="section-padding">
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={section.heading} description={section.description} />
          {section.ctaText && section.ctaLink ? (
            <div className="shrink-0">
              <Button to={section.ctaLink} variant="secondary" size="md" className="w-full sm:w-auto">
                <span>{section.ctaText}</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>

        <div className="mt-8 sm:mt-10">
          <ProductGrid
            products={products}
            emptyTitle="No featured products yet"
            emptyDescription="Mark published products as featured in Pages CMS to showcase them here."
            emptyActionLabel="Browse Catalogue"
            emptyActionTo="/products"
          />
        </div>
      </div>
    </section>
  );
}
