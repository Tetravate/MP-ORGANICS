import rawCompany from '../data/company.json' with { type: 'json' };
import rawHomepage from '../data/homepage.json' with { type: 'json' };
import rawContact from '../data/contact.json' with { type: 'json' };
import rawVideos from '../data/videos.json' with { type: 'json' };
import rawAchievements from '../data/achievements.json' with { type: 'json' };
import rawTestimonials from '../data/testimonials.json' with { type: 'json' };
import siteConfig from '../config/siteConfig.js';

export {
  getAllPublishedProducts,
  getFeaturedProducts,
  getProductCategories,
  getProductsByCategory,
  getProductBySlug,
} from './productService.js';

const MAX_VIDEOS_LIMIT = siteConfig.videos.maxDisplayed;
const PLACEHOLDER_PLAYLIST_ID = siteConfig.videos.placeholderPlaylistId;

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

/**
 * Extract an 11-character YouTube video ID from a raw ID or YouTube URL.
 */
function extractVideoId(rawValue) {
  const trimmed = asString(rawValue);
  if (!trimmed) return '';

  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
    }
    if (parsed.hostname.includes('youtube.com')) {
      const vParam = asString(parsed.searchParams.get('v'));
      if (/^[A-Za-z0-9_-]{11}$/.test(vParam)) return vParam;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.indexOf('embed');
      if (embedIdx !== -1 && /^[A-Za-z0-9_-]{11}$/.test(parts[embedIdx + 1] || '')) {
        return parts[embedIdx + 1];
      }
      const shortsIdx = parts.indexOf('shorts');
      if (shortsIdx !== -1 && /^[A-Za-z0-9_-]{11}$/.test(parts[shortsIdx + 1] || '')) {
        return parts[shortsIdx + 1];
      }
    }
  } catch {
    return '';
  }

  return '';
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
      image: asString(item.image),
      imageAlt: asString(item.imageAlt, asString(item.title)),
    }));

  const images = asArray(data.images)
    .filter((item) => item && typeof item === 'object' && asString(item.src))
    .map((item) => ({
      src: asString(item.src),
      alt: asString(item.alt, 'MP ORGANICS'),
      caption: asString(item.caption),
    }));

  const hero = data.hero && typeof data.hero === 'object' ? data.hero : {};
  const whatWeDo = data.whatWeDo && typeof data.whatWeDo === 'object' ? data.whatWeDo : {};
  const commitment = data.commitment && typeof data.commitment === 'object' ? data.commitment : {};
  const locationSection =
    data.locationSection && typeof data.locationSection === 'object' ? data.locationSection : {};

  return {
    companyName: asString(data.companyName, 'MP ORGANICS'),
    branchManager: asString(data.branchManager),
    tagline: asString(data.tagline),
    introduction: asString(data.introduction),
    aboutContent: asString(data.aboutContent),
    mission: asString(data.mission),
    vision: asString(data.vision),
    valuesHeading: asString(data.valuesHeading, 'What Guides Us'),
    values,
    images,
    hero: {
      eyebrow: asString(hero.eyebrow),
      heading: asString(hero.heading, 'Supporting Agriculture with the Right Products'),
      description: asString(hero.description) || asString(data.introduction),
      tagline: asString(hero.tagline) || asString(data.tagline),
      image: asString(hero.image),
      imageAlt: asString(hero.imageAlt, 'MP ORGANICS'),
      primaryCtaText: asString(hero.primaryCtaText, 'Explore Our Products'),
      primaryCtaLink: asString(hero.primaryCtaLink, '/products'),
      secondaryCtaText: asString(hero.secondaryCtaText, 'Contact Us'),
      secondaryCtaLink: asString(hero.secondaryCtaLink, '/contact'),
    },
    whatWeDo: {
      heading: asString(whatWeDo.heading, 'Products and Support for Agriculture'),
      description: asString(whatWeDo.description),
      items: asArray(whatWeDo.items)
        .filter((item) => item && typeof item === 'object' && asString(item.title))
        .map((item) => ({
          title: asString(item.title),
          description: asString(item.description),
          image: asString(item.image),
          imageAlt: asString(item.imageAlt, asString(item.title)),
        })),
    },
    commitment: {
      heading: asString(commitment.heading, 'Committed to Serving Agricultural Communities'),
      body: asString(commitment.body),
      image: asString(commitment.image),
      imageAlt: asString(commitment.imageAlt, 'Agricultural field landscape'),
      ctaText: asString(commitment.ctaText, 'Explore Our Products'),
      ctaLink: asString(commitment.ctaLink, '/products'),
    },
    locationSection: {
      heading: asString(locationSection.heading, 'Connect With MP ORGANICS'),
      description: asString(locationSection.description),
      locationLabel: asString(
        locationSection.locationLabel,
        'Annaimalayanpatti, Theni, Tamil Nadu, India'
      ),
    },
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
          image: asString(item.image),
          imageAlt: asString(item.imageAlt, asString(item.title)),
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

  const rawVideoUrl = asString(data.videoUrl);
  const extractedVideoId = extractVideoId(rawVideoUrl);

  const parsedLimit = Number(data.maxVideos);
  const maxVideos = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(Math.floor(parsedLimit), 1), MAX_VIDEOS_LIMIT)
    : MAX_VIDEOS_LIMIT;

  return {
    enabled: data.enabled !== false,
    playlistId: hasValidPlaylist ? extractedPlaylistId : '',
    videoUrl: rawVideoUrl,
    videoId: extractedVideoId,
    isConfigured: hasValidPlaylist || Boolean(extractedVideoId),
    hasInvalidPlaylistId: !extractedVideoId && hasInvalidNonPlaceholder,
    heading: asString(data.heading, 'Our Videos'),
    description: asString(data.description, 'Explore videos from MP ORGANICS.'),
    maxVideos,
  };
}

/**
 * Retrieve CMS-controlled documented sales achievements.
 * Disabled by default until legal attribution to MP Organics is verified.
 */
export function getAchievements() {
  const data = rawAchievements && typeof rawAchievements === 'object' ? rawAchievements : {};
  const items = asArray(data.items)
    .filter((item) => item && typeof item === 'object' && asString(item.label) && Number.isFinite(Number(item.value)))
    .map((item) => ({
      value: Number(item.value),
      unit: asString(item.unit),
      label: asString(item.label),
      detail: asString(item.detail),
    }));

  return {
    enabled: data.enabled === true && items.length > 0,
    heading: asString(data.heading, 'Growing Trust Through Agricultural Innovation'),
    description: asString(
      data.description,
      'Product experience and a commitment to supporting healthier agricultural practices.'
    ),
    attributionNote: asString(data.attributionNote),
    items,
  };
}

/**
 * Retrieve CMS-controlled customer testimonials.
 * Only published testimonials are returned; disabled by default while using sample placeholders.
 */
export function getTestimonials() {
  const data = rawTestimonials && typeof rawTestimonials === 'object' ? rawTestimonials : {};
  const items = asArray(data.items)
    .filter((item) => item && typeof item === 'object' && item.published === true && asString(item.quote))
    .map((item) => ({
      quote: asString(item.quote),
      name: asString(item.name),
      location: asString(item.location),
      label: asString(item.label),
      isSample: Boolean(item.isSample),
    }));

  return {
    enabled: data.enabled === true && items.length > 0,
    heading: asString(data.heading, 'What Farmers Say About Us'),
    description: asString(
      data.description,
      'Building lasting relationships through agricultural solutions and customer support.'
    ),
    items,
  };
}
