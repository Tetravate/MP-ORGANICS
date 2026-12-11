import { useMemo, useState } from 'react';
import SeoHead from '../components/common/SeoHead';
import ProductGrid from '../components/products/ProductGrid';
import ContactCTA from '../components/home/ContactCTA';
import { getHomepageContent } from '../services/contentService';
import {
  getAllPublishedProducts,
  getProductCategories,
  getProductsByCategory,
} from '../services/productService';

export default function Products() {
  const allProducts = getAllPublishedProducts();
  const categories = getProductCategories();
  const homepage = getHomepageContent();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return allProducts;
    return getProductsByCategory(selectedCategory);
  }, [allProducts, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Products"
        description="Browse published natural and organic products from MP Organics. View product details and send direct enquiries."
      />

      <section className="border-b border-[#224229]/12 bg-[#F8F4E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#224229] sm:text-5xl">
            Product Catalogue
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#252A24]/80 sm:text-lg">
            Explore our available products. Select any item to view full details or enquire
            directly with our team.
          </p>

          {categories.length > 1 ? (
            <div
              className="mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter products by category"
            >
              {['All', ...categories].map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#224229] text-white'
                        : 'border border-[#224229]/20 bg-white text-[#224229] hover:border-[#FF6F61]/60 hover:bg-[#F8F4E3]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductGrid
            products={filteredProducts}
            emptyTitle={
              selectedCategory === 'All'
                ? 'No products available yet'
                : `No products found in ${selectedCategory}`
            }
            emptyDescription={
              selectedCategory === 'All'
                ? 'Products added and published through Pages CMS will appear here.'
                : 'Try selecting another category or view the full catalogue.'
            }
            emptyActionLabel={selectedCategory === 'All' ? 'Contact Us' : 'View All Products'}
            emptyActionTo={selectedCategory === 'All' ? '/contact' : undefined}
            onEmptyAction={selectedCategory === 'All' ? undefined : () => setSelectedCategory('All')}
          />
        </div>
      </section>

      <ContactCTA data={homepage.contactCta} />
    </>
  );
}
