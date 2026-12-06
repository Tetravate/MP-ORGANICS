# AGENTS.md — MP Organics Repository Rules

Permanent instructions for all AI coding agents working on the **MP Organics** repository.

---

## 1. Project Identity

- **Project Name:** MP Organics
- **Purpose:** Professional business showcase website for MP Organics (Anaimalayanpatti, Theni, Tamil Nadu) featuring a data-driven product catalogue, company profile, YouTube playlist integration, and customer enquiry channels.
- **Technology Stack:** React 19, Vite, JavaScript (ES Modules), Tailwind CSS v4 (`@tailwindcss/vite`), React Router DOM v7, Phosphor Icons.
- **Hosting Platform:** Cloudflare Pages (with GitHub integration).
- **CMS Platform:** Pages CMS (`.pages.yml` at repository root).
- **Content Management Approach:** 100% data-driven via centralized JSON files in `src/data/` and static media in `public/images/`, edited through Pages CMS without modifying React components.

---

## 2. Architecture Rules

- Follow the established folder structure:
  - `public/images/{products,company,banners}/` and `public/logo/` for static media.
  - `src/config/siteConfig.js` for centralized non-secret application settings.
  - `src/data/` for CMS-managed JSON content (`products.json`, `company.json`, `homepage.json`, `contact.json`, `videos.json`).
  - `src/services/` for content access (`productService.js`, `contentService.js`) and external submissions (`enquiryService.js`).
  - `src/components/{common,home,products,contact,videos}/` for modular, reusable UI components.
  - `src/layouts/MainLayout.jsx` for the shared page shell (Navbar, main outlet, Footer).
  - `src/pages/` for route-level page components.
  - `src/routes/AppRoutes.jsx` for React Router DOM route definitions.
  - `src/utils/` for pure helper functions (`slugify.js`, `validation.js`, `whatsapp.js`).
  - `src/styles/global.css` for Tailwind CSS v4 theme tokens and base styles.
- Keep components reusable and single-purpose.
- Separate UI, business logic, data, and configuration.
- Avoid duplicate implementations (never duplicate product filtering/lookup or validation logic across components).
- Use clear, consistent naming (`PascalCase` for React components/pages, `camelCase` for services/utils/JSON keys).
- Do not introduce unnecessary dependencies.
- Do not introduce a backend server or database unless explicitly approved by the user.

---

## 3. Content Management Rules

- **All products must be data-driven** from `src/data/products.json` via `src/services/productService.js`.
- **Never hardcode product information** (names, descriptions, categories, images, prices, or slugs) inside React components.
- **Never store product images inside `src/` component directories.** Store all product photographs in `public/images/products/` (prefer WebP) and reference them via `/images/products/...` in `src/data/products.json`.
- **Company information** must come from `src/data/company.json` via `contentService.getCompanyInfo()`.
- **Contact details** (phones, WhatsApp, address, maps URL, email, hours) must come from `src/data/contact.json` via `contentService.getContactInfo()`.
- **Homepage editable content** (hero, featured section, intro, why choose us, contact CTA) must come from `src/data/homepage.json` via `contentService.getHomepageContent()`.
- **Video settings** (playlist ID, enabled toggle, heading, description, `maxVideos` capped at 3) must come from `src/data/videos.json` via `contentService.getVideoSettings()`.
- **Single Source of Truth:** `.pages.yml` and `src/data/*.json` schemas must remain strictly synchronized. Never create a second product list or duplicate content source.
- **No invented business data:** Never publish fabricated product claims, certifications, testimonials, or unverified contact details.

---

## 4. Development Rules

- Always inspect the existing implementation before modifying any file.
- Preserve existing working functionality; do not silently remove features or leave placeholder buttons/dead links.
- Do not create duplicate components.
- Do not use permanent mock data inside components.
- Preserve the approved MP Organics colour palette:
  - Forest Green: `#234B2C`
  - Leaf Green: `#78933C`
  - Natural Beige: `#E8DFA5`
  - Cream: `#FAF8F0`
  - White: `#FFFFFF`
  - Dark Text: `#252A24`
- Follow responsive design practices (mobile-first Tailwind breakpoints `sm:`, `md:`, `lg:`).
- Always handle loading, empty, and error states (use `Loading`, `EmptyState`, `ErrorState`, and image `onError` fallbacks).
- Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`) and accessible controls (`aria-label`, `aria-expanded`, `aria-pressed`, `alt` text, `:focus-visible`).

---

## 5. Routing Rules

- Use `react-router-dom` (`BrowserRouter` + `Routes` in `src/routes/AppRoutes.jsx`).
- Every page must have a valid route:
  - `/` -> `Home`
  - `/products` -> `Products`
  - `/products/:slug` -> `ProductDetails`
  - `/videos` -> `Videos`
  - `/about` -> `About`
  - `/contact` -> `Contact`
  - `*` -> `NotFound`
- Product detail pages must resolve dynamically by unique `slug` (only `published: true` products are accessible).
- Nested routes must work on direct load and browser refresh (via `public/_redirects`: `/* /index.html 200`).
- Invalid routes or unpublished/missing product slugs must display a clean Not Found state.

---

## 6. Testing & Verification Rules

- After making changes:
  - Run `npm run build` and verify it completes with zero errors.
  - Verify all affected routes (`/`, `/products`, `/products/:slug`, `/videos`, `/about`, `/contact`, and invalid 404 routes).
  - Verify product data flows (published vs unpublished filtering, featured products, category filtering, `sortOrder`, `gallery` images, missing image fallback).
  - Verify contact form validation and submission error/success handling.
  - Verify YouTube playlist integration (enabled/disabled toggle, unconfigured state, invalid ID state, valid playlist embed).
  - Check for console errors and broken links.
- Never report an untested feature or build as completed.

---

## 7. Git Rules

- Never commit `.env` files, API secrets, or private credentials.
- Never commit `node_modules/`, `dist/`, or OS/editor temp files (keep `.gitignore` updated).
- Do not overwrite unrelated changes in the working tree.
- Use clear, meaningful commit messages when asked to commit.

---

## 8. Deployment Rules

- Keep the application 100% compatible with **Cloudflare Pages** static hosting:
  - Build command: `npm run build`
  - Output directory: `dist`
- Maintain `public/_redirects` (`/* /index.html 200`) for SPA routing fallback.
- Never expose private credentials in `VITE_*` environment variables (anything prefixed with `VITE_` is bundled into client JS).
- Avoid deployment-specific dependencies that are not required.
