# AGENTS.md — `src/components/` UI Component Rules

- Never import JSON files from `src/data/` directly inside components. Always read content through `src/services/productService.js` or `src/services/contentService.js`.
- Never hardcode product details, phone numbers, addresses, or YouTube playlist IDs in JSX.
- Reuse existing primitives in `src/components/common/` (`Button`, `FormField`, `SectionHeading`, `Loading`, `StateMessage`, `SeoHead`) instead of creating duplicates.
- Use the approved MP Organics 60:30:10 palette (Cream `#F8F4E3` 60%, Forest Green `#224229` 30%, Coral `#FF6F61` <=10% accent, plus White `#FFFFFF` and Dark Text `#252A24`).
- Every `<img>` must include meaningful `alt` text, `width`/`height` attributes where appropriate, and an `onError` fallback for CMS-managed images.
