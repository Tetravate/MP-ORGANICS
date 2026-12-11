# AGENTS.md — MP Organics Repository Rules

Permanent instructions for all AI coding agents working on the **MP Organics** repository.

---

## 1. Project Identity & Architecture

- **Project Name:** MP Organics
- **Purpose:** Professional business showcase website for MP Organics (Anaimalayanpatti, Theni, Tamil Nadu) featuring a data-driven product catalogue, company profile, YouTube playlist integration, and customer enquiry channels.
- **Technology Stack:** React 19, Vite, JavaScript (ES Modules), Tailwind CSS v4 (`@tailwindcss/vite`), React Router DOM v7, Phosphor Icons.
- **Hosting Platform:** Cloudflare Pages (with GitHub integration).
- **CMS Platform:** Pages CMS (`.pages.yml` at repository root).
- **Content Management Approach:** 100% data-driven via centralized JSON files in `src/data/` and static media in `public/images/`, edited through Pages CMS without modifying React components.
- Separate UI, business logic, data, and configuration cleanly.
- Do not introduce unnecessary dependencies or backend infrastructure/databases unless explicitly approved.

---

## 2. Folder Structure

- `public/images/{products,company,banners}/` and `public/logo/` — static media.
- `public/_redirects` & `public/_headers` — Cloudflare Pages SPA fallback and caching/security headers.
- `src/config/siteConfig.js` — centralized non-secret application settings.
- `src/data/` — CMS-managed JSON content (`products.json`, `company.json`, `homepage.json`, `contact.json`, `videos.json`).
- `src/services/` — content access (`productService.js`, `contentService.js`) and external submissions (`enquiryService.js`).
- `src/components/{common,home,products,contact,videos}/` — modular, reusable UI components.
- `src/layouts/MainLayout.jsx` — shared page shell (skip link, Navbar, main outlet, Footer).
- `src/pages/` — route-level page components.
- `src/routes/AppRoutes.jsx` — React Router DOM route definitions with route-level code splitting.
- `src/utils/` — pure helper functions (`slugify.js`, `validation.js`, `whatsapp.js`, `url.js`).
- `src/styles/global.css` — Tailwind CSS v4 theme tokens and base styles.
- `tests/` — automated Node test suite (`npm test`).

---

## 3. Component Development

- Always inspect the existing implementation before modifying any file.
- Keep components reusable, single-purpose, and modular; never create duplicate components or duplicate logic.
- Preserve existing working functionality; never leave placeholder/non-functional buttons or dead links.
- Preserve the approved MP Organics colour palette with a strict **60:30:10** distribution:
  - **60% Cream:** `#F8F4E3` (main page backgrounds, large content sections, spacious surfaces)
  - **30% Forest Green:** `#224229` (primary headings, navigation/footer, primary buttons, borders; hover `#19321F`)
  - **10% max Coral:** `#FF6F61` (small CTA highlights, selected icons, small decorative accents, hover accents; never a dominant background)
  - **Functional Neutrals:** White `#FFFFFF` (cards, forms) and Dark Text `#252A24` (body copy)
- Never use permanent mock data inside components.

---

## 4. Content Management

- **Single Source of Truth:** `.pages.yml` and `src/data/*.json` schemas must remain strictly synchronized. Never duplicate content sources.
- **Company information** must come from `src/data/company.json` via `contentService.getCompanyInfo()`.
- **Contact details** must come from `src/data/contact.json` via `contentService.getContactInfo()`.
- **Homepage editable content** must come from `src/data/homepage.json` via `contentService.getHomepageContent()`.
- **Video settings** (`playlistId`, `enabled`, `heading`, `description`, `maxVideos` capped at 3) must come from `src/data/videos.json` via `contentService.getVideoSettings()`.
- **No invented business data:** Never publish fabricated product claims, certifications, ratings, reviews, or unverified contact details.

---

## 5. Product Management

- **All products must be data-driven** from `src/data/products.json` via `src/services/productService.js`.
- **Never hardcode product information** (names, descriptions, categories, images, prices, or slugs) inside React components.
- Every product supports: `id`, `name`, `slug` (unique), `category`, `shortDescription`, `description`, `image`, `imageAlt`, `gallery`, `featured`, `published`, `sortOrder`, and `additionalInfo`.
- Only `published: true` products are shown on the website or resolvable at `/products/:slug`.

---

## 6. Image Management

- **Never store product images inside `src/` component directories.** Store all product photographs in `public/images/products/` (prefer compressed `.webp` or `.avif`) and reference them via `/images/products/...`.
- Use explicit `width`/`height` or `aspect-*` classes to prevent Cumulative Layout Shift (CLS).
- Use `loading="eager"` with `fetchPriority="high"` for above-the-fold hero images and `loading="lazy"` for below-the-fold images.
- Every CMS-managed `<img>` must include descriptive `alt` text and an `onError` fallback.

---

## 7. Performance Optimization

- Use route-based code splitting (`React.lazy` + `Suspense`) for non-critical pages with a skeleton `Loading` fallback so navigation never shows a blank screen.
- Avoid unnecessary `useState`, `useEffect`, or repeated network fetches for local JSON data.
- Self-host fonts (`@fontsource/outfit`, `@fontsource/plus-jakarta-sans`) with `font-display: swap` and system fallbacks.
- Enforce request timeouts (`AbortController`) on external network requests (`enquiryService.js`).

---

## 8. Responsive Design

- Follow mobile-first Tailwind breakpoints (`sm:`, `md:`, `lg:`).
- Ensure zero horizontal overflow, touch-friendly controls, readable typography, and responsive grids/embeds across small phones, tablets, laptops, and desktops.

---

## 9. Error Handling

- Wrap the application in a React `ErrorBoundary` with a user-friendly recovery UI.
- Always handle loading, empty, and error states (`Loading`, `EmptyState`, `ErrorState`).
- Prevent unhandled promise rejections, undefined property access, and duplicate form submissions.
- Never silently swallow errors or ignore console errors.

---

## 10. Accessibility

- Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`, skip-to-content link).
- Provide accessible labels (`aria-label`, `aria-expanded`, `aria-pressed`, `role="alert"`, `role="status"`), proper heading hierarchy, and visible `:focus-visible` outlines.

---

## 11. SEO

- Every route must set a unique `<title>`, meta `description`, canonical `<link rel="canonical">`, and Open Graph tags via `SeoHead`.
- Maintain `public/robots.txt` and `public/sitemap.xml`.
- Product detail pages must resolve dynamically by unique `slug` and display a clean Not Found state for invalid/unpublished slugs.

---

## 12. Security

- Never commit `.env` files, API secrets, or private credentials.
- Never expose private credentials in `VITE_*` environment variables (anything prefixed with `VITE_` is bundled into client JS).
- Validate/sanitize external URLs (`sanitizeUrl`) before rendering `href` attributes from CMS data.
- Never use `dangerouslySetInnerHTML` for unvalidated content.
- Include lightweight spam protection (honeypot) on public forms.

---

## 13. Testing

- After making changes:
  - Run `npm test` and verify all automated tests pass.
  - Run `npm run build` and verify zero build errors.
  - Verify all routes (`/`, `/products`, `/products/:slug`, `/videos`, `/about`, `/contact`, and `*` 404), nested-route refresh, contact form validation/submission, and YouTube playlist states.
- Never claim testing passed without running tests.
- Update `README.md` whenever architecture, configuration, or workflows change.

---

## 14. Git Workflow

- Never commit `node_modules/`, `dist/`, `.env`, or OS/editor temp files (keep `.gitignore` updated).
- Do not overwrite unrelated changes in the working tree.
- Use clear, meaningful commit messages when asked to commit.
- Keep `.github/workflows/ci.yml` passing on pushes and pull requests.

---

## 15. Cloudflare Deployment

- Build command: `npm run build` | Output directory: `dist`.
- Maintain `public/_redirects` (`/* /index.html 200`) for SPA routing fallback on nested routes.
- Maintain `public/_headers` so hashed `/assets/*` are cached long-term, `/images/*` use short-lived cache with `stale-while-revalidate`, and `index.html` is revalidated (`max-age=0, must-revalidate`) so CMS updates appear immediately after deployment.
