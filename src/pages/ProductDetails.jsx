import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Leaf } from '@phosphor-icons/react';
import SeoHead from '../components/common/SeoHead';
import ProductEnquiry from '../components/products/ProductEnquiry';
import { ErrorState } from '../components/common/StateMessage';
import { getProductBySlug } from '../services/productService';
import { useLanguage } from '../context/LanguageContext';
import { localizeProduct } from '../i18n/localize';

export default function ProductDetails() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const rawProduct = getProductBySlug(slug);
  const product = localizeProduct(rawProduct, lang);
  const [selectedImage, setSelectedImage] = useState(product?.image || '');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedImage(product?.image || '');
    setImgError(false);
  }, [product?.slug, product?.image]);

  if (!product) {
    return (
      <>
        <SeoHead
          title="Product Not Found"
          description="The requested product could not be found or is no longer available."
          noindex
        />
        <section className="section-padding">
          <div className="site-container max-w-3xl">
            <ErrorState
              title="Product Not Found"
              description="This product may have been unpublished, removed, or the link may be incorrect."
              actionLabel="Back to Products"
              actionTo="/products"
            />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={product.name}
        description={product.shortDescription || product.description}
        image={product.image}
      />

      <section className="section-padding">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#224229] transition-colors hover:text-[#FF6F61]"
            >
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              <span>{t('cta.backToProducts')}</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-white shadow-sm">
                {selectedImage && !imgError ? (
                  <img
                    src={selectedImage}
                    alt={product.imageAlt || product.name}
                    width="1200"
                    height="896"
                    onError={() => setImgError(true)}
                    className="aspect-[4/3] w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#F8F4E3] text-[#224229]/60">
                    <Leaf size={40} className="text-[#FF6F61]" aria-hidden="true" />
                    <span className="text-sm font-medium">Product Image</span>
                  </div>
                )}
              </div>

              {Array.isArray(product.gallery) && product.gallery.length > 0 ? (
                <div
                  className="mt-4 grid grid-cols-4 gap-3"
                  role="group"
                  aria-label="Product gallery"
                >
                  {[product.image, ...product.gallery].filter(Boolean).map((imgSrc, index) => {
                    const isActive = selectedImage === imgSrc && !imgError;
                    return (
                      <button
                        key={`${imgSrc}-${index}`}
                        type="button"
                        onClick={() => {
                          setSelectedImage(imgSrc);
                          setImgError(false);
                        }}
                        aria-label={`View image ${index + 1} of ${product.name}`}
                        aria-pressed={isActive}
                        className={`min-h-[44px] overflow-hidden rounded-xl border bg-white p-1 transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#224229] ring-2 ring-[#224229]/25'
                            : 'border-[#224229]/15 hover:border-[#FF6F61]/60'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt={`${product.name} view ${index + 1}`}
                          loading="lazy"
                          width="200"
                          height="150"
                          className="aspect-[4/3] w-full rounded-lg object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
              <div>
                {product.category ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#224229]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#224229]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
                    <span>{product.category}</span>
                  </span>
                ) : null}

                <h1 className="heading-page mt-3 break-words font-bold text-[#224229]">
                  {product.name}
                </h1>

                {product.shortDescription ? (
                  <p className="text-lead mt-3 break-words font-medium text-[#252A24]/90">
                    {product.shortDescription}
                  </p>
                ) : null}
              </div>

              {product.description ? (
                <div className="border-t border-[#224229]/12 pt-5">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#224229]/75">
                    {t('products.overview')}
                  </h2>
                  <p className="mt-2 max-w-[65ch] whitespace-pre-line break-words text-base leading-relaxed text-[#252A24]/85">
                    {product.description}
                  </p>
                </div>
              ) : null}

              {Array.isArray(product.additionalInfo) && product.additionalInfo.length > 0 ? (
                <div className="border-t border-[#224229]/12 pt-5">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#224229]/75">
                    {t('products.additionalInfo')}
                  </h2>
                  <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.additionalInfo.map((info, index) => (
                      <div
                        key={`${info.label}-${index}`}
                        className="min-w-0 rounded-xl border border-[#224229]/12 bg-white px-4 py-3"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[#224229]">
                          {info.label}
                        </dt>
                        <dd className="mt-1 break-words text-sm font-medium text-[#252A24]">
                          {info.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <ProductEnquiry productName={product.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
