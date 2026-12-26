import { contentTa } from './contentTa';

export function localizeHomepage(homepage, lang) {
  if (lang !== 'ta' || !homepage) return homepage;
  const ta = contentTa.homepage;

  return {
    ...homepage,
    hero: { ...homepage.hero, ...ta.hero },
    featuredSection: { ...homepage.featuredSection, ...ta.featuredSection },
    introSection: { ...homepage.introSection, ...ta.introSection },
    whyChooseUs: {
      ...homepage.whyChooseUs,
      heading: ta.whyChooseUs.heading,
      description: ta.whyChooseUs.description,
      items: homepage.whyChooseUs.items.map((item, idx) => ({
        ...item,
        ...(ta.whyChooseUs.items[idx] || {}),
      })),
    },
    contactCta: { ...homepage.contactCta, ...ta.contactCta },
  };
}

export function localizeCompany(company, lang) {
  if (lang !== 'ta' || !company) return company;
  const ta = contentTa.company;

  return {
    ...company,
    tagline: ta.tagline,
    introduction: ta.introduction,
    aboutContent: ta.aboutContent,
    mission: ta.mission,
    vision: ta.vision,
    valuesHeading: ta.valuesHeading,
    hero: { ...company.hero, ...ta.hero },
    whatWeDo: {
      ...company.whatWeDo,
      heading: ta.whatWeDo.heading,
      description: ta.whatWeDo.description,
      items: company.whatWeDo.items.map((item, idx) => ({
        ...item,
        ...(ta.whatWeDo.items[idx] || {}),
      })),
    },
    values: company.values.map((item, idx) => ({
      ...item,
      ...(ta.values[idx] || {}),
    })),
    commitment: { ...company.commitment, ...ta.commitment },
    locationSection: { ...company.locationSection, ...ta.locationSection },
  };
}

export function localizeContact(contact, lang) {
  if (lang !== 'ta' || !contact) return contact;
  return {
    ...contact,
    ...contentTa.contact,
  };
}

export function localizeVideos(videos, lang) {
  if (lang !== 'ta' || !videos) return videos;
  return {
    ...videos,
    ...contentTa.videos,
  };
}

export function localizeProduct(product, lang) {
  if (lang !== 'ta' || !product) return product;
  const ta = contentTa.products[product.slug];
  if (!ta) return product;

  return {
    ...product,
    name: ta.name || product.name,
    category: ta.category || product.category,
    shortDescription: ta.shortDescription || product.shortDescription,
    description: ta.description || product.description,
    additionalInfo: Array.isArray(product.additionalInfo)
      ? product.additionalInfo.map((info) => {
          const translated = ta.additionalInfo?.[info.label];
          return translated ? { label: translated.label, value: translated.value } : info;
        })
      : product.additionalInfo,
  };
}

export function localizeProducts(products, lang) {
  if (lang !== 'ta' || !Array.isArray(products)) return products;
  return products.map((product) => localizeProduct(product, lang));
}

export function localizeCategory(category, lang) {
  if (lang !== 'ta') return category;
  return contentTa.categories[category] || category;
}

export function localizeAchievements(achievements, lang) {
  if (lang !== 'ta' || !achievements) return achievements;
  const ta = contentTa.achievements;

  return {
    ...achievements,
    eyebrow: ta.eyebrow,
    heading: ta.heading,
    description: ta.description,
    attributionNote: ta.attributionNote,
    items: achievements.items.map((item, idx) => ({
      ...item,
      ...(ta.items[idx] || {}),
    })),
  };
}

export function localizeTestimonials(testimonials, lang) {
  if (lang !== 'ta' || !testimonials) return testimonials;
  const ta = contentTa.testimonials;

  return {
    ...testimonials,
    eyebrow: ta.eyebrow,
    heading: ta.heading,
    description: ta.description,
    items: testimonials.items.map((item, idx) => ({
      ...item,
      ...(ta.items[idx] || {}),
    })),
  };
}
