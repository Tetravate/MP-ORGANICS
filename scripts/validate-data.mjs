import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function readJson(filePath, errors) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    errors.push(`Cannot read ${filePath}: ${error.message}`);
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    errors.push(`Invalid JSON in ${path.basename(filePath)}: ${error.message}`);
    return null;
  }
}

function assertLocalImageExists(publicDir, imagePath, context, errors) {
  if (typeof imagePath !== 'string' || !imagePath.trim()) return;
  const trimmed = imagePath.trim();
  if (!trimmed.startsWith('/')) {
    errors.push(`${context}: image path "${trimmed}" must start with "/"`);
    return;
  }
  const diskPath = path.join(publicDir, trimmed.slice(1));
  if (!fs.existsSync(diskPath)) {
    errors.push(`${context}: missing image file at public${trimmed}`);
  }
}

export function validateContentData(rootDir) {
  const dataDir = path.join(rootDir, 'src', 'data');
  const publicDir = path.join(rootDir, 'public');
  const errors = [];

  // 1. Validate products.json
  const products = readJson(path.join(dataDir, 'products.json'), errors);
  if (Array.isArray(products)) {
    const slugs = new Set();
    products.forEach((product, idx) => {
      const label = `products[${idx}] (${product?.name || product?.id || 'unnamed'})`;
      if (!product || typeof product !== 'object') {
        errors.push(`${label}: must be an object`);
        return;
      }
      if (typeof product.name !== 'string' || !product.name.trim()) {
        errors.push(`${label}: missing required "name"`);
      }
      if (typeof product.slug !== 'string' || !SLUG_REGEX.test(product.slug.trim())) {
        errors.push(`${label}: invalid or missing "slug" (lowercase letters, numbers, hyphens only)`);
      } else {
        const normalizedSlug = product.slug.trim();
        if (slugs.has(normalizedSlug)) {
          errors.push(`${label}: duplicate slug "${normalizedSlug}"`);
        }
        slugs.add(normalizedSlug);
      }
      if (typeof product.category !== 'string' || !product.category.trim()) {
        errors.push(`${label}: missing required "category"`);
      }
      if (typeof product.shortDescription !== 'string' || !product.shortDescription.trim()) {
        errors.push(`${label}: missing required "shortDescription"`);
      }
      if (typeof product.description !== 'string' || !product.description.trim()) {
        errors.push(`${label}: missing required "description"`);
      }
      if (typeof product.published !== 'boolean') {
        errors.push(`${label}: "published" must be a boolean`);
      }
      if (product.featured !== undefined && typeof product.featured !== 'boolean') {
        errors.push(`${label}: "featured" must be a boolean`);
      }
      if (product.sortOrder !== undefined && typeof product.sortOrder !== 'number') {
        errors.push(`${label}: "sortOrder" must be a number`);
      }
      if (typeof product.image !== 'string' || !product.image.trim()) {
        errors.push(`${label}: missing required "image"`);
      } else {
        assertLocalImageExists(publicDir, product.image, label, errors);
      }
      if (Array.isArray(product.gallery)) {
        product.gallery.forEach((imgPath, gIdx) => {
          assertLocalImageExists(publicDir, imgPath, `${label}.gallery[${gIdx}]`, errors);
        });
      }
    });
  } else if (products !== null) {
    errors.push('products.json: root value must be an array');
  }

  // 2. Validate company.json
  const company = readJson(path.join(dataDir, 'company.json'), errors);
  if (company && typeof company === 'object') {
    for (const field of ['companyName', 'introduction', 'aboutContent', 'mission', 'vision']) {
      if (typeof company[field] !== 'string' || !company[field].trim()) {
        errors.push(`company.json: missing required "${field}"`);
      }
    }
    if (Array.isArray(company.images)) {
      company.images.forEach((img, idx) => {
        assertLocalImageExists(publicDir, img?.src, `company.images[${idx}]`, errors);
      });
    }
    if (company.hero?.image) {
      assertLocalImageExists(publicDir, company.hero.image, 'company.hero.image', errors);
    }
    if (Array.isArray(company.whatWeDo?.items)) {
      company.whatWeDo.items.forEach((item, idx) => {
        if (item?.image) {
          assertLocalImageExists(publicDir, item.image, `company.whatWeDo.items[${idx}].image`, errors);
        }
      });
    }
    if (Array.isArray(company.values)) {
      company.values.forEach((item, idx) => {
        if (item?.image) {
          assertLocalImageExists(publicDir, item.image, `company.values[${idx}].image`, errors);
        }
      });
    }
    if (company.commitment?.image) {
      assertLocalImageExists(publicDir, company.commitment.image, 'company.commitment.image', errors);
    }
  }

  // 3. Validate homepage.json
  const homepage = readJson(path.join(dataDir, 'homepage.json'), errors);
  if (homepage && typeof homepage === 'object') {
    if (!homepage.hero?.heading) errors.push('homepage.json: missing hero.heading');
    if (!homepage.hero?.description) errors.push('homepage.json: missing hero.description');
    if (homepage.hero?.image) {
      assertLocalImageExists(publicDir, homepage.hero.image, 'homepage.hero.image', errors);
    }
    if (homepage.introSection?.image) {
      assertLocalImageExists(publicDir, homepage.introSection.image, 'homepage.introSection.image', errors);
    }
    if (Array.isArray(homepage.whyChooseUs?.items)) {
      homepage.whyChooseUs.items.forEach((item, idx) => {
        if (item?.image) {
          assertLocalImageExists(publicDir, item.image, `homepage.whyChooseUs.items[${idx}].image`, errors);
        }
      });
    }
  }

  // 4. Validate contact.json
  const contact = readJson(path.join(dataDir, 'contact.json'), errors);
  if (contact && typeof contact === 'object') {
    for (const field of ['companyName', 'primaryPhone', 'address']) {
      if (typeof contact[field] !== 'string' || !contact[field].trim()) {
        errors.push(`contact.json: missing required "${field}"`);
      }
    }
  }

  // 5. Validate videos.json
  const videos = readJson(path.join(dataDir, 'videos.json'), errors);
  if (videos && typeof videos === 'object') {
    if (typeof videos.enabled !== 'boolean') {
      errors.push('videos.json: "enabled" must be a boolean');
    }
    if (typeof videos.heading !== 'string' || !videos.heading.trim()) {
      errors.push('videos.json: missing required "heading"');
    }
    if (videos.maxVideos !== undefined && (typeof videos.maxVideos !== 'number' || videos.maxVideos < 1 || videos.maxVideos > 3)) {
      errors.push('videos.json: "maxVideos" must be a number between 1 and 3');
    }
  }

  return errors;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const rootDir = path.resolve(__dirname, '..');
  const errors = validateContentData(rootDir);

  if (errors.length > 0) {
    console.error('Content validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log('Content validation passed: all JSON files, slugs, and image paths are valid.');
}
