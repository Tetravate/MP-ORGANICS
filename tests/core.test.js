import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  getAllPublishedProducts,
  getFeaturedProducts,
  getProductBySlug,
  getProductCategories,
  getProductsByCategory,
} from '../src/services/productService.js';
import {
  getCompanyInfo,
  getContactInfo,
  getHomepageContent,
  getVideoSettings,
} from '../src/services/contentService.js';
import { validateEnquiryForm } from '../src/utils/validation.js';
import {
  buildProductWhatsAppMessage,
  formatTelHref,
  formatWhatsAppHref,
} from '../src/utils/whatsapp.js';
import { slugify } from '../src/utils/slugify.js';
import { sanitizeUrl } from '../src/utils/url.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

test('productService returns only published products sorted by sortOrder', () => {
  const published = getAllPublishedProducts();
  assert.ok(published.length > 0, 'Expected at least one published product');
  assert.ok(
    published.every((p) => p.published === true),
    'Unpublished products must be filtered out'
  );

  for (let i = 1; i < published.length; i += 1) {
    assert.ok(
      published[i - 1].sortOrder <= published[i].sortOrder,
      'Products must be sorted by ascending sortOrder'
    );
  }
});

test('productService featured, category, and slug lookups work and hide unpublished items', () => {
  const featured = getFeaturedProducts();
  assert.ok(featured.every((p) => p.featured && p.published));

  const categories = getProductCategories();
  assert.ok(categories.length > 0);
  const firstCategory = categories[0];
  const byCategory = getProductsByCategory(firstCategory);
  assert.ok(byCategory.length > 0);
  assert.ok(byCategory.every((p) => p.category === firstCategory));

  const firstProduct = getAllPublishedProducts()[0];
  const resolved = getProductBySlug(firstProduct.slug);
  assert.equal(resolved?.slug, firstProduct.slug);

  assert.equal(getProductBySlug('draft-seasonal-product'), null);
  assert.equal(getProductBySlug('non-existent-slug-xyz'), null);
});

test('all published product images and company/banner images exist in public/', () => {
  const published = getAllPublishedProducts();
  for (const product of published) {
    if (product.image) {
      const imgPath = path.join(rootDir, 'public', product.image.replace(/^\//, ''));
      assert.ok(fs.existsSync(imgPath), `Missing product image: ${product.image}`);
    }
  }

  const company = getCompanyInfo();
  for (const img of company.images) {
    const imgPath = path.join(rootDir, 'public', img.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(imgPath), `Missing company image: ${img.src}`);
  }

  const homepage = getHomepageContent();
  if (homepage.hero.image) {
    const heroPath = path.join(rootDir, 'public', homepage.hero.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(heroPath), `Missing hero image: ${homepage.hero.image}`);
  }
});

test('contentService returns sanitized company, homepage, contact, and video settings', () => {
  const company = getCompanyInfo();
  assert.ok(company.companyName.length > 0);

  const contact = getContactInfo();
  assert.ok(contact.primaryPhone.length > 0);
  assert.ok(contact.address.length > 0);

  const videos = getVideoSettings();
  assert.equal(typeof videos.enabled, 'boolean');
  assert.ok(videos.maxVideos >= 1 && videos.maxVideos <= 3);
  assert.equal(videos.isConfigured, Boolean(videos.playlistId));
});

test('validateEnquiryForm validates required fields and formats', () => {
  const invalid = validateEnquiryForm({
    name: 'A',
    phone: '123',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm({
    name: 'Ponraj',
    phone: '99449 93059',
    email: 'buyer@example.com',
    subject: 'Bulk Enquiry',
    message: 'Requesting wholesale details for cold-pressed oil.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('whatsapp, slugify, and url utilities behave safely', () => {
  assert.equal(formatTelHref('99449 93059'), 'tel:9944993059');
  assert.equal(formatTelHref('+91 99449 93059'), 'tel:+919944993059');
  assert.equal(
    formatWhatsAppHref('9944993059', 'Hello'),
    'https://wa.me/919944993059?text=Hello'
  );
  assert.ok(buildProductWhatsAppMessage('Raw Honey').includes('Raw Honey'));

  assert.equal(slugify(' Cold-Pressed Oil! '), 'cold-pressed-oil');
  assert.equal(sanitizeUrl('https://maps.google.com/?q=theni'), 'https://maps.google.com/?q=theni');
  assert.equal(sanitizeUrl('/products/oil'), '/products/oil');
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>'), '');
});
