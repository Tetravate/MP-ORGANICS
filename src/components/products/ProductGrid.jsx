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

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
