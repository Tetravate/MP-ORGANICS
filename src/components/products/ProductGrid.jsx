import ProductCard from './ProductCard';
import { EmptyState } from '../common/StateMessage';

export default function ProductGrid({
  products = [],
  emptyTitle = 'No products available',
  emptyDescription = 'Published products will appear here once added in Pages CMS.',
  emptyActionLabel,
  emptyActionTo,
  onEmptyAction,
}) {
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        actionTo={emptyActionTo}
        onAction={onEmptyAction}
      />
    );
  }

  const gridColumns =
    products.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
      : products.length > 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid gap-6 xl:gap-7 ${gridColumns}`}>
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
