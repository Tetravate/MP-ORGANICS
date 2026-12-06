# MP Organics

Business showcase website for **MP Organics**, built with React, Vite, Tailwind CSS, React Router DOM, and Pages CMS for GitHub-backed content management and Cloudflare Pages hosting.

## Tech Stack

- **Frontend:** React + Vite (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM
- **CMS:** Pages CMS (`.pages.yml`)
- **Content Storage:** JSON files in `src/data/`
- **Image Storage:** Static assets in `public/images/`
- **Enquiry Form:** External form-to-email endpoint via `VITE_ENQUIRY_ENDPOINT`
- **Hosting:** Cloudflare Pages

## Project Structure

```text
├── .pages.yml                  # Pages CMS configuration
├── public/
│   ├── _redirects              # Cloudflare Pages SPA fallback
│   ├── images/                 # Product, company, and banner images
│   ├── logo/                   # Brand logo mark
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # Reusable UI, home, product, and contact components
│   ├── data/                   # CMS-managed JSON files (products, company, homepage, contact, videos)
│   ├── layouts/                # Shared page layout
│   ├── pages/                  # Route pages (Home, Products, ProductDetails, Videos, About, Contact, NotFound)
│   ├── routes/                 # React Router configuration
│   ├── services/               # Content loader and external enquiry submission service
│   ├── styles/                 # Global styles and theme tokens
│   └── utils/                  # Slug, validation, and WhatsApp helpers
└── package.json
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` if testing form submission locally:

   ```bash
   cp .env.example .env
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

   Output is written to `dist/`.

## Enquiry Form Configuration

The enquiry form submits directly to an external form-to-email provider (such as Formspree or Web3Forms) without storing submissions in a database or exposing secrets in source code.

Set the following environment variables in `.env` (for local testing) and in your **Cloudflare Pages** project settings (for production and preview deployments):

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_ENQUIRY_ENDPOINT` | Yes | Form provider POST URL (e.g. `https://formspree.io/f/your_form_id` or `https://api.web3forms.com/submit`) |
| `VITE_ENQUIRY_ACCESS_KEY` | Optional | Public form access key if required by your form provider (e.g. Web3Forms) |
| `VITE_SITE_URL` | Optional | Canonical production URL used for Open Graph metadata |

## Managing Content with Pages CMS

1. Sign in at [https://app.pagescms.org/](https://app.pagescms.org/) with GitHub.
2. Select this repository. Pages CMS reads `.pages.yml` automatically.
3. Edit any of the five configured sections:
   - **Products** (`src/data/products.json`) — Add, edit, delete, feature, or publish/unpublish products and upload product images to `public/images/products`.
   - **Company Information** (`src/data/company.json`) — Update company name, branch manager, introduction, background, mission, vision, values, and company photographs.
   - **Homepage Content** (`src/data/homepage.json`) — Update hero text, hero image, CTAs, section headings, and homepage highlights.
   - **Contact Information** (`src/data/contact.json`) — Update primary, office, and customer care numbers, WhatsApp settings, office address, Google Maps link, and optional email.
   - **Video Settings** (`src/data/videos.json`) — Configure the YouTube playlist ID, section heading/description, visibility toggle, and maximum display limit (up to 3 videos).

### Managing YouTube Videos

Videos are hosted on YouTube and embedded via the configured YouTube playlist (no video files are stored in GitHub):

1. Open the MP ORGANICS YouTube channel in **YouTube Studio**.
2. Upload a video and add it to the dedicated MP ORGANICS playlist.
3. Keep at most **3 videos** in that playlist by removing older entries from the playlist when adding a new one (removing from a playlist does not delete the video from your channel).
4. Changes to the playlist appear on the website automatically without redeploying.

> **Before Launch:** Replace all placeholder copy, placeholder products, and placeholder contact details in Pages CMS with verified MP Organics information, and update `public/robots.txt` and `public/sitemap.xml` with your live domain.

## Cloudflare Pages Deployment

1. Connect the GitHub repository to **Cloudflare Pages**.
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add the environment variables (`VITE_ENQUIRY_ENDPOINT`, etc.) in **Settings > Environment variables**.
4. Deploy. Every commit to the connected GitHub branch (including edits saved in Pages CMS) automatically triggers a new Cloudflare Pages build.
5. Attach your custom domain under **Custom domains** in Cloudflare Pages; HTTPS is provisioned automatically.
6. `public/_redirects` configures `/* /index.html 200` so direct visits or refreshes on nested routes (such as `/products/cold-pressed-groundnut-oil` or `/about`) resolve cleanly without 404 errors.
