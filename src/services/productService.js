import rawProducts from '../data/products.json' with { type: 'json' };
import siteConfig from '../config/siteConfig.js';
import { slugify } from '../utils/slugify.js';

function asString(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback;
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function asSortOrder(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : siteConfig.products.defaultSortOrder;
}

function normalizeGallery(gallery, mainImage) {
  const seen = new Set(mainImage ? [mainImage] : []);
  const normalized = [];

  for (const entry of asArray(gallery)) {
    const src =
      typeof entry === 'string'
        ? asString(entry)
        : entry && typeof entry === 'object'
          ? asString(entry.src || entry.image)
          : '';
    if (src && !seen.has(src)) {
      seen.add(src);
      normalized.push(src);
    }
  }

  return normalized;
}

function normalizeProduct(item, index) {
  if (!item || typeof item !== 'object') return null;

  const name = asString(item.name);
  const slug = slugify(asString(item.slug) || name);
  if (!name || !slug) return null;

  const image = asString(item.image);
  const gallery = normalizeGallery(item.gallery, image);

  const additionalInfo = asArray(item.additionalInfo)
    .filter((entry) => entry && typeof entry === 'object' && asString(entry.label) && asString(entry.value))
    .map((entry) => ({
      label: asString(entry.label),
      value: asString(entry.value),
    }));

  return {
    id: asString(item.id) || `product-${String(index + 1).padStart(3, '0')}`,
    name,
    slug,
    category: asString(item.category, siteConfig.products.defaultCategory),
    shortDescription: asString(item.shortDescription),
    description: asString(item.description),
    image,
    imageAlt: asString(item.imageAlt, name),
    gallery,
    featured: Boolean(item.featured),
    published: item.published === true,
    sortOrder: asSortOrder(item.sortOrder),
    additionalInfo,
  };
}

function getNormalizedProducts() {
  const source = Array.isArray(rawProducts)
    ? rawProducts
    : Array.isArray(rawProducts?.products)
      ? rawProducts.products
      : Array.isArray(rawProducts?.items)
        ? rawProducts.items
        : [];

  return source.map(normalizeProduct).filter(Boolean);
}

/**
 * Retrieve all published products sorted by display order (`sortOrder`).
 */
export function getAllPublishedProducts() {
  return getNormalizedProducts()
    .filter((product) => product.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * Retrieve published products marked as featured, sorted by display order.
 */
export function getFeaturedProducts() {
  return getAllPublishedProducts().filter((product) => product.featured);
}

/**
 * Retrieve distinct categories from published products.
 */
export function getProductCategories() {
  const categories = new Set(
    getAllPublishedProducts()
      .map((product) => product.category)
      .filter(Boolean)
  );
  return Array.from(categories);
}

/**
 * Retrieve published products matching a given category.
 * @param {string} category
 */
export function getProductsByCategory(category) {
  const target = asString(category);
  if (!target || target === 'All') return getAllPublishedProducts();
  return getAllPublishedProducts().filter((product) => product.category === target);
}

/**
 * Retrieve a single published product by its URL slug.
 * Returns null if not found or unpublished.
 * @param {string} slug
 */
export function getProductBySlug(slug) {
  const normalized = slugify(slug);
  if (!normalized) return null;
  return getAllPublishedProducts().find((product) => product.slug === normalized) || null;
}
