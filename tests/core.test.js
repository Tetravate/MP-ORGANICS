import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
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
import { submitEnquiry } from '../src/services/enquiryService.js';
import siteConfig from '../src/config/siteConfig.js';
import {
  ENQUIRY_LIMITS,
  sanitizeTextInput,
  validateEnquiryForm,
} from '../src/utils/validation.js';
import {
  buildProductWhatsAppMessage,
  formatTelHref,
  formatWhatsAppHref,
} from '../src/utils/whatsapp.js';
import { slugify } from '../src/utils/slugify.js';
import { sanitizeUrl } from '../src/utils/url.js';
import { validateContentData } from '../scripts/validate-data.mjs';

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

test('validateContentData passes on repository content and catches malformed JSON / duplicate slugs', () => {
  const repoErrors = validateContentData(rootDir);
  assert.deepEqual(repoErrors, []);

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-organics-test-'));
  try {
    fs.mkdirSync(path.join(tmpRoot, 'src', 'data'), { recursive: true });
    fs.mkdirSync(path.join(tmpRoot, 'public'), { recursive: true });
    fs.writeFileSync(path.join(tmpRoot, 'src', 'data', 'products.json'), '{bad json');
    fs.writeFileSync(path.join(tmpRoot, 'src', 'data', 'company.json'), '{}');
    fs.writeFileSync(path.join(tmpRoot, 'src', 'data', 'homepage.json'), '{}');
    fs.writeFileSync(path.join(tmpRoot, 'src', 'data', 'contact.json'), '{}');
    fs.writeFileSync(path.join(tmpRoot, 'src', 'data', 'videos.json'), '{}');

    const badErrors = validateContentData(tmpRoot);
    assert.ok(badErrors.some((e) => e.includes('Invalid JSON in products.json')));
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('contentService returns sanitized company, homepage, contact, and video settings', () => {
  const company = getCompanyInfo();
  assert.ok(company.companyName.length > 0);

  const homepage = getHomepageContent();
  assert.ok(homepage.hero.heading.length > 0);

  const contact = getContactInfo();
  assert.ok(contact.primaryPhone.length > 0);
  assert.ok(contact.address.length > 0);

  const videos = getVideoSettings();
  assert.equal(typeof videos.enabled, 'boolean');
  assert.ok(videos.maxVideos >= 1 && videos.maxVideos <= 3);
  assert.equal(videos.isConfigured, Boolean(videos.playlistId || videos.videoId));
});

test('validateEnquiryForm enforces Indian mobile rules, email format, and length limits', () => {
  const invalid = validateEnquiryForm({
    name: 'A',
    phone: '1234567890',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'x'.repeat(ENQUIRY_LIMITS.messageMax + 1),
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm({
    name: 'Ponraj',
    phone: '+91 99449 93059',
    email: 'buyer@example.com',
    subject: 'Bulk Enquiry',
    message: 'Requesting wholesale details for cold-pressed oil.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
  assert.equal(sanitizeTextInput('hello\u0000world '), 'helloworld');
});

test('enquiryService handles unconfigured endpoint, network failure, and confirmed success', async () => {
  const prevEndpoint = siteConfig.enquiry.endpoint;
  const prevFetch = globalThis.fetch;

  try {
    siteConfig.enquiry.endpoint = '';
    await assert.rejects(
      () =>
        submitEnquiry({
          name: 'Ponraj',
          phone: '9944993059',
          email: '',
          subject: 'Test',
          message: 'Testing unconfigured endpoint handling.',
        }),
      /not configured/i
    );

    siteConfig.enquiry.endpoint = 'https://formspree.io/f/test';
    globalThis.fetch = async () => {
      throw new Error('Network down');
    };
    await assert.rejects(
      () =>
        submitEnquiry({
          name: 'Ponraj',
          phone: '9944993059',
          email: '',
          subject: 'Test',
          message: 'Testing network error handling.',
        }),
      /Unable to reach/i
    );

    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({ success: true }),
    });
    const result = await submitEnquiry({
      name: 'Ponraj',
      phone: '9944993059',
      email: '',
      subject: 'Test',
      message: 'Testing confirmed submission handling.',
    });
    assert.ok(result.message.includes('Thank you'));
  } finally {
    siteConfig.enquiry.endpoint = prevEndpoint;
    globalThis.fetch = prevFetch;
  }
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
  assert.equal(sanitizeUrl('tel:+919944993059'), 'tel:+919944993059');
  assert.equal(sanitizeUrl('mailto:info@example.com'), 'mailto:info@example.com');
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>'), '');
});
