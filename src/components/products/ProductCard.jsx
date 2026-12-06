import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#234B2C]/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#234B2C]/25 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#FAF8F0]"
      >
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.name}
            loading="lazy"
            width="600"
            height="450"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E8DFA5]/30 text-[#234B2C]/60">
            <Leaf size={32} aria-hidden="true" />
            <span className="text-xs font-medium">Product Image</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {product.category ? (
          <span className="inline-flex w-fit items-center rounded-full bg-[#E8DFA5]/55 px-3 py-1 text-xs font-semibold text-[#234B2C]">
            {product.category}
          </span>
        ) : null}

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#234B2C]">
          <Link to={`/products/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        {product.shortDescription ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#252A24]/80">
            {product.shortDescription}
          </p>
        ) : null}

        <div className="mt-5 pt-4 border-t border-[#234B2C]/10">
          <Button
            to={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
            className="w-full justify-between"
          >
            <span>View Details</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
