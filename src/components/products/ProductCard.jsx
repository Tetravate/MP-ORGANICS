import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from '@phosphor-icons/react';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';

export default function ProductCard({ product }) {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#224229]/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6F61]/55 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-[#224229]/8 bg-[#F8F4E3]"
      >
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.name}
            loading="lazy"
            decoding="async"
            width="600"
            height="450"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F8F4E3] text-[#224229]/60">
            <Leaf size={32} className="text-[#FF6F61]" aria-hidden="true" />
            <span className="text-xs font-medium">Product Image</span>
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-6">
        {product.category ? (
          <span className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full bg-[#F8F4E3] px-3 py-1 text-xs font-semibold text-[#224229]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
            <span>{product.category}</span>
          </span>
        ) : null}

        <h3 className="mt-2 break-words font-display text-xl font-semibold tracking-tight text-[#224229]">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex min-h-[44px] items-center py-0.5 hover:underline"
          >
            {product.name}
          </Link>
        </h3>

        {product.shortDescription ? (
          <p className="mt-1.5 flex-1 break-words text-sm leading-relaxed text-[#252A24]/80 sm:text-[15px]">
            {product.shortDescription}
          </p>
        ) : null}

        <div className="mt-4 border-t border-[#224229]/10 pt-4">
          <Button
            to={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
            className="w-full justify-between"
          >
            <span>{t('cta.viewDetails')}</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
