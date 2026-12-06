import rawProducts from '../data/products.json';
import rawCompany from '../data/company.json';
import rawHomepage from '../data/homepage.json';
import rawContact from '../data/contact.json';
import rawVideos from '../data/videos.json';
import { slugify } from '../utils/slugify';

const MAX_VIDEOS_LIMIT = 3;
const PLACEHOLDER_PLAYLIST_ID = 'ADD_YOUTUBE_PLAYLIST_ID';

function asString(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback;
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

/**
 * Extract a valid YouTube playlist ID from either a raw ID or a YouTube URL.
 */
function extractPlaylistId(rawValue) {
  const trimmed = asString(rawValue);
  if (!trimmed || trimmed === PLACEHOLDER_PLAYLIST_ID) return '';

  if (trimmed.includes('youtube.com') || trimmed.includes('youtu.be')) {
    try {
      const parsed = new URL(trimmed);
      const listParam = asString(parsed.searchParams.get('list'));
      return listParam;
    } catch {
      return '';
    }
  }

  return trimmed;
}

function isValidPlaylistId(playlistId) {
  if (!playlistId || playlistId === PLACEHOLDER_PLAYLIST_ID) return false;
  return /^[A-Za-z0-9_-]{10,}$/.test(playlistId);
}

function normalizeProduct(item) {
  if (!item || typeof item !== 'object') return null;

  const name = asString(item.name);
  const slug = slugify(asString(item.slug) || name);
  if (!name || !slug) return null;

  const additionalInfo = asArray(item.additionalInfo)
    .filter((entry) => entry && typeof entry === 'object' && asString(entry.label) && asString(entry.value))
    .map((entry) => ({
      label: asString(entry.label),
      value: asString(entry.value),
    }));

  return {
    name,
    slug,
    category: asString(item.category, 'General'),
    shortDescription: asString(item.shortDescription),
    description: asString(item.description),
    image: asString(item.image),
    imageAlt: asString(item.imageAlt, name),
    featured: Boolean(item.featured),
    published: item.published === true,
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
 * Retrieve all published products.
 */
export function getAllPublishedProducts() {
  return getNormalizedProducts().filter((product) => product.published);
}

/**
 * Retrieve published products marked as featured.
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
 * Retrieve a single published product by its URL slug.
 * Returns null if not found or unpublished.
 * @param {string} slug
 */
export function getProductBySlug(slug) {
  const normalized = slugify(slug);
  if (!normalized) return null;
  return getAllPublishedProducts().find((product) => product.slug === normalized) || null;
}

/**
 * Retrieve sanitized company information.
 */
export function getCompanyInfo() {
  const data = rawCompany && typeof rawCompany === 'object' ? rawCompany : {};

  const values = asArray(data.values)
    .filter((item) => item && typeof item === 'object' && asString(item.title))
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
    }));

  const images = asArray(data.images)
    .filter((item) => item && typeof item === 'object' && asString(item.src))
    .map((item) => ({
      src: asString(item.src),
      alt: asString(item.alt, 'MP ORGANICS'),
      caption: asString(item.caption),
    }));

  return {
    companyName: asString(data.companyName, 'MP ORGANICS'),
    branchManager: asString(data.branchManager),
    tagline: asString(data.tagline),
    introduction: asString(data.introduction),
    aboutContent: asString(data.aboutContent),
    mission: asString(data.mission),
    vision: asString(data.vision),
    values,
    images,
  };
}

/**
 * Retrieve sanitized homepage content.
 */
export function getHomepageContent() {
  const data = rawHomepage && typeof rawHomepage === 'object' ? rawHomepage : {};
  const hero = data.hero && typeof data.hero === 'object' ? data.hero : {};
  const featuredSection =
    data.featuredSection && typeof data.featuredSection === 'object' ? data.featuredSection : {};
  const introSection = data.introSection && typeof data.introSection === 'object' ? data.introSection : {};
  const whyChooseUs = data.whyChooseUs && typeof data.whyChooseUs === 'object' ? data.whyChooseUs : {};
  const contactCta = data.contactCta && typeof data.contactCta === 'object' ? data.contactCta : {};

  return {
    hero: {
      eyebrow: asString(hero.eyebrow),
      heading: asString(hero.heading, 'MP ORGANICS'),
      description: asString(hero.description),
      image: asString(hero.image),
      imageAlt: asString(hero.imageAlt, 'MP ORGANICS natural products'),
      primaryCtaText: asString(hero.primaryCtaText, 'Explore Products'),
      primaryCtaLink: asString(hero.primaryCtaLink, '/products'),
      secondaryCtaText: asString(hero.secondaryCtaText, 'Contact Us'),
      secondaryCtaLink: asString(hero.secondaryCtaLink, '/contact'),
    },
    featuredSection: {
      heading: asString(featuredSection.heading, 'Featured Products'),
      description: asString(featuredSection.description),
      ctaText: asString(featuredSection.ctaText, 'View All Products'),
      ctaLink: asString(featuredSection.ctaLink, '/products'),
    },
    introSection: {
      heading: asString(introSection.heading, 'About MP ORGANICS'),
      body: asString(introSection.body),
      ctaText: asString(introSection.ctaText, 'Learn About Us'),
      ctaLink: asString(introSection.ctaLink, '/about'),
      image: asString(introSection.image),
      imageAlt: asString(introSection.imageAlt, 'MP ORGANICS'),
    },
    whyChooseUs: {
      heading: asString(whyChooseUs.heading, 'Why Choose Us'),
      description: asString(whyChooseUs.description),
      items: asArray(whyChooseUs.items)
        .filter((item) => item && typeof item === 'object' && asString(item.title))
        .map((item) => ({
          title: asString(item.title),
          description: asString(item.description),
        })),
    },
    contactCta: {
      heading: asString(contactCta.heading, 'Get in touch with us'),
      description: asString(contactCta.description),
      primaryCtaText: asString(contactCta.primaryCtaText, 'Contact Us'),
      primaryCtaLink: asString(contactCta.primaryCtaLink, '/contact'),
    },
  };
}

/**
 * Retrieve sanitized contact details.
 */
export function getContactInfo() {
  const data = rawContact && typeof rawContact === 'object' ? rawContact : {};
  const whatsappEnabled = data.whatsappEnabled !== false;
  const rawWhatsapp = asString(data.whatsappNumber) || asString(data.primaryPhone);

  return {
    companyName: asString(data.companyName, 'MP ORGANICS'),
    branchManager: asString(data.branchManager),
    introduction: asString(data.introduction),
    primaryPhone: asString(data.primaryPhone),
    officePhone: asString(data.officePhone),
    customerCare: asString(data.customerCare),
    whatsappEnabled,
    whatsappNumber: whatsappEnabled ? rawWhatsapp : '',
    whatsappDefaultMessage: asString(
      data.whatsappDefaultMessage,
      'Hello MP ORGANICS, I would like to enquire about your products.'
    ),
    address: asString(data.address) || asString(data.officeAddress),
    email: asString(data.email),
    googleMapsUrl: asString(data.googleMapsUrl),
    businessHours: asString(data.businessHours),
  };
}

/**
 * Retrieve sanitized YouTube Video Module settings (strictly capped at 3 videos).
 */
export function getVideoSettings() {
  const data = rawVideos && typeof rawVideos === 'object' ? rawVideos : {};
  const rawPlaylistId = asString(data.playlistId);
  const extractedPlaylistId = extractPlaylistId(rawPlaylistId);
  const hasValidPlaylist = isValidPlaylistId(extractedPlaylistId);
  const hasInvalidNonPlaceholder =
    Boolean(rawPlaylistId) && rawPlaylistId !== PLACEHOLDER_PLAYLIST_ID && !hasValidPlaylist;

  const parsedLimit = Number(data.maxVideos);
  const maxVideos = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(Math.floor(parsedLimit), 1), MAX_VIDEOS_LIMIT)
    : MAX_VIDEOS_LIMIT;

  return {
    enabled: data.enabled !== false,
    playlistId: hasValidPlaylist ? extractedPlaylistId : '',
    isConfigured: hasValidPlaylist,
    hasInvalidPlaylistId: hasInvalidNonPlaceholder,
    heading: asString(data.heading, 'Our Videos'),
    description: asString(data.description, 'Explore videos from MP ORGANICS.'),
    maxVideos,
  };
}
