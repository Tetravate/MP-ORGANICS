# MP Organics

Business showcase website for **MP Organics** (Anaimalayanpatti, Theni, Tamil Nadu), built with React, Vite, Tailwind CSS, React Router DOM, and Pages CMS for GitHub-backed content management and Cloudflare Pages hosting.

---

## 1. Project Overview

MP Organics is a **100% data-driven** static business showcase website. All products, product photographs, company details, homepage sections, contact information, and YouTube playlist settings live in centralized JSON files (`src/data/*.json`) and `public/images/` — never hardcoded inside React components.

Clients can add, edit, reorder, feature, publish/unpublish, or delete products and replace photographs directly through **Pages CMS** without editing any JavaScript or React code.

---

## 2. Technology Stack

- **Frontend:** React 19 + Vite (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM v7
- **Icons:** `@phosphor-icons/react`
- **CMS:** Pages CMS (`.pages.yml`)
- **Content Storage:** JSON files in `src/data/`
- **Media Storage:** Static assets in `public/images/`
- **Enquiry Form:** External form-to-email endpoint via `VITE_ENQUIRY_ENDPOINT`
- **Hosting:** Cloudflare Pages

---

## 3. Folder Structure

```text
mp-organics/
├── public/
│   ├── _headers                    # Cloudflare Pages caching & security headers
│   ├── _redirects                  # Cloudflare Pages SPA fallback (/* /index.html 200)
│   ├── images/
│   │   ├── products/               # Product photographs (WebP/JPG/PNG)
│   │   ├── company/                # Company & facility photographs
│   │   └── banners/                # Hero & banner images
│   ├── logo/                       # Brand logo mark
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── AGENTS.md               # Scoped UI component rules
│   │   ├── common/                 # Button, Navbar, Footer, FormField, Loading, StateMessage, SeoHead, ErrorBoundary
│   │   ├── home/                   # Hero, FeaturedProducts, AboutPreview, WhyChooseUs, ContactCTA
│   │   ├── products/               # ProductCard, ProductGrid, ProductEnquiry
│   │   ├── contact/                # ContactForm, ContactInformation
│   │   └── videos/                 # VideoSection, VideoGallery, VideoCard, YouTubeEmbed
│   ├── config/
│   │   └── siteConfig.js           # Centralized non-secret application settings
│   ├── data/
│   │   ├── AGENTS.md               # Scoped CMS & JSON schema rules
│   │   ├── products.json           # Product catalogue (single source of truth)
│   │   ├── company.json            # Company background, mission, vision, values, images
│   │   ├── homepage.json           # Hero, intro, featured section, highlights, CTA
│   │   ├── contact.json            # Phone numbers, WhatsApp, address, maps URL, email
│   │   └── videos.json             # YouTube playlist ID & video section settings
│   ├── layouts/
│   │   └── MainLayout.jsx          # Shared Navbar + main + Footer layout
│   ├── pages/                      # Home, Products, ProductDetails, Videos, About, Contact, NotFound
│   ├── routes/
│   │   └── AppRoutes.jsx           # React Router DOM route definitions
│   ├── services/
│   │   ├── productService.js       # Product filtering, sorting, and slug lookup
│   │   ├── contentService.js       # Company, homepage, contact, and video content loaders
│   │   └── enquiryService.js       # External enquiry form submission
│   ├── styles/
│   │   └── global.css              # Tailwind v4 theme tokens and base styles
│   ├── utils/
│   │   ├── slugify.js              # URL slug normalization
│   │   ├── url.js                  # Safe URL sanitization
│   │   ├── validation.js           # Contact form validation
│   │   └── whatsapp.js             # tel: and wa.me link builders
│   ├── App.jsx
│   └── main.jsx
├── .github/workflows/ci.yml        # Automated validation, test & build workflow
├── scripts/validate-data.mjs       # Build-time JSON & image path validator
├── tests/core.test.js              # Automated unit & CMS data integrity tests
├── vercel.json                     # Vercel SPA rewrites, security & cache headers
├── .env.example                    # Example environment variables
├── .pages.yml                      # Pages CMS schema configuration
├── AGENTS.md                       # Permanent AI coding agent rules
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 4. Install Dependencies

```bash
npm install
```

---

## 5. Run Locally

1. (Optional) Copy `.env.example` to `.env` if testing enquiry form submissions locally:

   ```bash
   cp .env.example .env
   ```

2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## 6. Validate, Test & Build for Production

Validate all CMS JSON files, unique slugs, and image paths:

```bash
npm run validate
```

Run the automated test suite:

```bash
npm test
```

Build for production (automatically runs `npm run validate` first via `prebuild`):

```bash
npm run build
```

Production assets are output to `dist/`. You can preview the production bundle locally with:

```bash
npm run preview
```

---

## 7. How Product Data Is Structured

All products are stored in `src/data/products.json` as an array of objects and accessed exclusively through `src/services/productService.js`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Optional | Unique product ID (e.g. `product-001`) |
| `name` | `string` | Yes | Display name of the product |
| `slug` | `string` | Yes | Unique URL slug (e.g. `cold-pressed-groundnut-oil` -> `/products/cold-pressed-groundnut-oil`) |
| `category` | `string` | Yes | Category label used for filtering on `/products` |
| `shortDescription` | `string` | Yes | Summary shown on product cards and detail header |
| `description` | `string` | Yes | Full product overview shown on `/products/:slug` |
| `image` | `string` | Yes | Main image path (e.g. `/images/products/my-product.webp`) |
| `imageAlt` | `string` | Optional | Accessible alt text for the product image |
| `gallery` | `string[]` | Optional | Additional gallery image paths shown on the product detail page |
| `featured` | `boolean` | Optional | When `true` and `published` is `true`, appears on the homepage |
| `published` | `boolean` | Yes | Only `true` products are visible on the website; `false` hides drafts |
| `sortOrder` | `number` | Optional | Display order (lower numbers appear first; defaults to `999`) |
| `additionalInfo` | `Array<{ label, value }>` | Optional | Key-value specifications shown on the product detail page |

---

## 8. How Product Images Are Managed

- Store all product photographs in `public/images/products/`.
- Never place product images inside `src/components/`.
- Optimize images before uploading and prefer `.webp` format where practical (`.jpg`, `.jpeg`, and `.png` are also supported).
- Reference images in `src/data/products.json` using root-relative paths (e.g. `/images/products/sample-cold-pressed-oil.webp`).
- If an image is missing or fails to load, `ProductCard` and `ProductDetails` automatically render a clean fallback placeholder.

---

## 9. How Pages CMS Works

Pages CMS connects directly to this GitHub repository using `.pages.yml` as its schema. There is **no separate database** — every save in Pages CMS creates a commit directly to `src/data/*.json` and `public/images/*`, which triggers an automatic Cloudflare Pages rebuild.

### Client Workflow: Adding or Editing Products Without Touching Code

1. Sign in at [https://app.pagescms.org/](https://app.pagescms.org/) with your GitHub account.
2. Open the **MP Organics** repository.
3. Click **Products** in the sidebar.
4. **To add a product:** Click **Add an item**, upload the main product photograph (and optional gallery images), fill in Name, URL Slug, Category, Short Description, Full Description, Display Order, toggle **Published** on, and click **Save**.
5. **To edit or replace a photo:** Open the existing product, click the image field to upload a replacement, update any text or **Featured on Homepage** toggle, and click **Save**.
6. **To hide or delete a product:** Toggle **Published** off to hide it without deleting, or delete the entry and click **Save**.
7. Wait 1–2 minutes for Cloudflare Pages to finish building; the live website updates automatically.

---

## 10. Updating Company Information

Edit **Company Information** in Pages CMS (or `src/data/company.json`) to update:
- Company name, branch manager, and tagline
- Introduction and background text
- Mission, vision, and core values
- Company/facility photographs (`public/images/company/`)

Editable homepage sections (hero banner, intro section, featured heading, why choose us, contact CTA) are managed under **Homepage Content** (`src/data/homepage.json`).

---

## 11. Updating Contact Details

Edit **Contact Information** in Pages CMS (or `src/data/contact.json`) to update:
- Primary phone, office phone, and customer care numbers
- WhatsApp enabled toggle, WhatsApp number, and default prefilled message
- Office address and Google Maps URL
- Optional email address and business hours

---

## 12. Updating the YouTube Playlist

Videos are hosted on YouTube and embedded via the configured playlist (no video files are stored in GitHub):

1. Open the MP Organics channel in **YouTube Studio** and maintain up to **3 videos** in your dedicated playlist.
2. In Pages CMS, open **Video Settings** (`src/data/videos.json`):
   - Toggle **Show Video Section on Website** (`enabled`).
   - Paste the **YouTube Playlist ID** (or full playlist URL; the `list=` parameter is extracted automatically).
   - Customize the heading, description, and `maxVideos` (capped at `3`).
3. Once saved, playlist updates made in YouTube Studio appear on the homepage and `/videos` automatically without redeploying.

---

## 13. Deployment (Vercel & Cloudflare Pages)

### Vercel Deployment
`vercel.json` is configured with `npm run build` -> `dist`, SPA rewrites (`/(.*) -> /index.html`), HTTP security headers, and cache-control rules:
1. Import this GitHub repository in **Vercel** (`https://vercel.com/new`).
2. Keep the detected **Vite** settings (`npm run build`, output directory `dist`).
3. Add `VITE_ENQUIRY_ENDPOINT`, `VITE_ENQUIRY_ACCESS_KEY` (if applicable), and `VITE_SITE_URL` under **Settings > Environment Variables**.
4. Click **Deploy**. Commits to `main` (including Pages CMS saves) automatically trigger a new deployment.

### Cloudflare Pages Deployment

1. Connect this GitHub repository to **Cloudflare Pages**.
2. Set build configuration:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add environment variables under **Settings > Environment variables** (see Section 14).
4. `public/_redirects` includes `/* /index.html 200` so direct visits or browser refreshes on nested routes (e.g. `/products/cold-pressed-groundnut-oil`, `/about`, `/videos`) resolve cleanly without 404 errors.

> **Before Launch:** Replace all placeholder copy, placeholder products, and placeholder contact details in Pages CMS with verified MP Organics information, and update `public/robots.txt` and `public/sitemap.xml` with your live domain.

---

## 14. Environment Variables

Set these in `.env` for local testing and in **Cloudflare Pages > Settings > Environment variables** for production:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_ENQUIRY_ENDPOINT` | Yes (for form) | External form-to-email POST URL (e.g. Formspree `https://formspree.io/f/<id>` or Web3Forms `https://api.web3forms.com/submit`) |
| `VITE_ENQUIRY_ACCESS_KEY` | Optional | Public access key if required by your form provider (e.g. Web3Forms) |
| `VITE_SITE_URL` | Optional | Canonical production URL used for Open Graph `og:url` metadata |

> **Security:** Never store private API secrets or database credentials in `VITE_*` variables, as Vite bundles them into client-side JavaScript.

---

## 15. Security, Monitoring & Content Recovery

### Security & Access Protection
- **HTTP Security Headers:** Configured in `public/_headers` (HSTS, Content-Security-Policy, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`).
- **Account Security:** Enable Multi-Factor Authentication (MFA) on GitHub, Cloudflare, and Pages CMS accounts. Restrict GitHub repository write access and enable branch protection on `main`.
- **Enquiry Form:** Uses honeypot spam protection (`ContactForm.jsx`), input length bounds (`validation.js`), and a 15s `AbortController` timeout (`enquiryService.js`). Configure additional spam/rate-limiting rules in your form provider (Formspree / Web3Forms).

### Monitoring & Rollback
- **Deployment Failures:** Check **Cloudflare Pages > Deployments > View build log** and `.github/workflows/ci.yml` runs on GitHub.
- **Rolling Back a Faulty Deployment:** In **Cloudflare Pages > Deployments**, click the three-dot menu on the last healthy deployment and select **Rollback to this deployment** (or revert the commit in Git).
- **Enquiry Form Failures:** Verify `VITE_ENQUIRY_ENDPOINT` (and `VITE_ENQUIRY_ACCESS_KEY` if required) in Cloudflare Pages environment variables, and check your form provider's dashboard logs.
- **Dependency Vulnerabilities:** Run `npm audit` periodically and review updates carefully before upgrading.

### Restoring Content & Deleted Images from Git History
1. Find the commit before the accidental change:
   ```bash
   git log --oneline -n 10 -- src/data/ public/images/
   ```
2. Restore a specific JSON file or deleted image from that commit:
   ```bash
   git checkout <commit-hash> -- src/data/products.json
   git checkout <commit-hash> -- public/images/products/<filename>.webp
   ```
3. Run `npm run validate && npm test && npm run build` before committing the restore.

## 16. Common Troubleshooting

- **New product not showing on the website:**
  - Check that `published` is set to `true` in Pages CMS / `src/data/products.json`.
  - Check that `slug` is unique and contains only lowercase letters, numbers, and hyphens.
  - Confirm the Cloudflare Pages deployment triggered by the Pages CMS commit has finished.
- **Product image shows a leaf placeholder instead of the photo:**
  - Verify the image file exists in `public/images/products/` and the path in `products.json` starts with `/images/products/...` (case-sensitive on Linux/Cloudflare).
- **YouTube section shows "Videos Coming Soon" or an error:**
  - Ensure `playlistId` in `src/data/videos.json` is not `ADD_YOUTUBE_PLAYLIST_ID` and is a valid YouTube playlist ID (at least 10 characters).
- **Enquiry form shows "endpoint is not configured yet":**
  - Set `VITE_ENQUIRY_ENDPOINT` in `.env` (local) or Cloudflare Pages environment variables and trigger a rebuild.
- **Refreshing `/products/<slug>` or `/about` returns 404:**
  - Ensure `public/_redirects` is present in `dist/_redirects` after `npm run build`.
