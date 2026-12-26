import { useMemo, useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import SeoHead from '../components/common/SeoHead';
import ProductGrid from '../components/products/ProductGrid';
import ContactCTA from '../components/home/ContactCTA';
import { getHomepageContent } from '../services/contentService';
import {
  getAllPublishedProducts,
  getProductCategories,
  getProductsByCategory,
} from '../services/productService';
import { useLanguage } from '../context/LanguageContext';
import { localizeCategory, localizeHomepage, localizeProducts } from '../i18n/localize';

export default function Products() {
  const { lang, t } = useLanguage();
  const allProducts = getAllPublishedProducts();
  const categories = getProductCategories();
  const homepage = localizeHomepage(getHomepageContent(), lang);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    const base = selectedCategory === 'All' ? allProducts : getProductsByCategory(selectedCategory);
    return localizeProducts(base, lang);
  }, [allProducts, selectedCategory, lang]);

  const filterOptions = ['All', ...categories];

  return (
    <>
      <SeoHead
        title="Products"
        description="Browse published natural and organic products from MP Organics. View product details and send direct enquiries."
      />

      <section className="border-b border-[#224229]/12 bg-[#F8F4E3] pt-6 pb-5 sm:pt-10 sm:pb-7 lg:pt-12 lg:pb-8">
        <div className="site-container">
          <h1 className="heading-page font-bold text-[#224229]">
            {t('products.title')}
          </h1>
          <p className="text-lead mt-2 max-w-2xl text-[#252A24]/80">
            {lang === 'ta'
              ? 'எங்களிடம் உள்ள வேளாண் பொருட்களைப் பாருங்கள். முழு விவரங்களைப் பெற அல்லது எங்கள் குழுவிடம் நேரடியாக விசாரிக்க எந்தப் பொருளையும் தேர்வு செய்யுங்கள்.'
              : 'Explore our available products. Select any item to view full details or enquire directly with our team.'}
          </p>

          {categories.length > 1 ? (
            <>
              {/* Compact select control on mobile so long category names never slice or wrap awkwardly */}
              <div className="mt-4 sm:hidden">
                <label htmlFor="mobile-category-filter" className="sr-only">
                  Filter products by category
                </label>
                <div className="relative">
                  <select
                    id="mobile-category-filter"
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    className="min-h-[44px] w-full appearance-none rounded-xl border border-[#224229]/25 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-[#224229] focus:border-[#224229] focus:outline-none focus:ring-2 focus:ring-[#224229]/20"
                  >
                    {filterOptions.map((category) => (
                      <option key={category} value={category}>
                        {category === 'All' ? t('products.allCategories') : localizeCategory(category, lang)}
                      </option>
                    ))}
                  </select>
                  <CaretDown
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#224229]"
                  />
                </div>
              </div>

              {/* Pill buttons on tablet and desktop */}
              <div
                className="mt-6 hidden flex-wrap items-center gap-2.5 sm:flex"
                role="group"
                aria-label="Filter products by category"
              >
                {filterOptions.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`min-h-[44px] whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#224229] text-white'
                          : 'border border-[#224229]/20 bg-white text-[#224229] hover:border-[#FF6F61]/60 hover:bg-[#F8F4E3]'
                      }`}
                    >
                      {category === 'All' ? t('products.all') : localizeCategory(category, lang)}
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}
        </div>
      </section>

      <section className="pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="site-container">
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
