# AGENTS.md — `src/data/` Content & CMS Rules

- All files in `src/data/` are managed via **Pages CMS** (`.pages.yml`).
- Any field added, renamed, or removed in `src/data/*.json` **must** be updated in `.pages.yml` and in the corresponding normalizer in `src/services/productService.js` or `src/services/contentService.js`.
- `products.json` must remain an array of product objects supporting: `id`, `name`, `slug`, `category`, `shortDescription`, `description`, `image`, `imageAlt`, `gallery`, `featured`, `published`, `sortOrder`, and `additionalInfo`.
- Never store raw video files or large binary data here.
- Never delete `published: false` draft entries unless instructed; the frontend filters them automatically.
