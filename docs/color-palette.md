# MP Organics — Color Palette & 60:30:10 Design Tokens

The MP Organics website uses an earthy, nature-inspired colour palette with a strict **60:30:10** visual distribution, defined in [src/styles/global.css](file:///c:/TETRAVATE/MP-Organics/src/styles/global.css) (Tailwind CSS v4 `@theme` tokens) and mirrored in [src/config/siteConfig.js](file:///c:/TETRAVATE/MP-Organics/src/config/siteConfig.js).

---

## Core Brand Palette (60:30:10)

| Share | Name | Hex | CSS Token (`global.css`) | `siteConfig.palette` Key | Usage |
| --- | --- | --- | --- | --- | --- |
| **60%** | **Cream** | `#F8F4E3` | `--color-cream` | `cream` | Main page backgrounds (`html`, `body`, `MainLayout`), sticky navbar backdrop (`#F8F4E3/95`), page headers, spacious section surfaces, image placeholder backgrounds |
| **30%** | **Forest Green** | `#224229` | `--color-forest` | `forestGreen` | Primary headings (`h1`–`h4`), brand wordmark, primary buttons, footer & Contact CTA backgrounds, active filter pills, borders (`#224229/10`–`/30`), focus outlines, `<meta name="theme-color">` |
| **≤ 10%** | **Coral** | `#FF6F61` | `--color-coral` | `coral` | Small CTA highlights, selected icons, small decorative dots/accents, required form asterisk (`*`), hover accents (`hover:text-[#FF6F61]`, `hover:border-[#FF6F61]/55`) |
| Neutral | **White** | `#FFFFFF` | `--color-white` | `white` | Product cards, form containers, mission/vision/value cards, secondary buttons, text on Forest Green |
| Neutral | **Dark Text** | `#252A24` | `--color-ink` | `darkText` | Default body copy, paragraph text (`#252A24/80`–`/90`), form labels and helper text |

---

## Interactive & Hover Variants

Defined in [src/components/common/Button.jsx](file:///c:/TETRAVATE/MP-Organics/src/components/common/Button.jsx) and [src/styles/global.css](file:///c:/TETRAVATE/MP-Organics/src/styles/global.css):

| Variant / State | Hex | CSS Token | Usage |
| --- | --- | --- | --- |
| **Forest Green Dark** | `#19321F` | `--color-forest-dark` | Primary button hover background (`hover:bg-[#19321F]`) |

> **System Feedback:** Validation and error alerts in `ContactForm.jsx` use Tailwind's standard `red-50`, `red-200`, `red-700`, and `red-800` utilities for clear error contrast.

---

## Typography Tokens

Self-hosted via `@fontsource/outfit` and `@fontsource/plus-jakarta-sans` in [src/styles/global.css](file:///c:/TETRAVATE/MP-Organics/src/styles/global.css):

| Token | Font Stack | Usage |
| --- | --- | --- |
| `--font-display` | `"Outfit", system-ui, -apple-system, sans-serif` | Headings (`h1`–`h4`) and brand wordmark |
| `--font-sans` | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` | Body copy, navigation, buttons, forms |

---

## 60:30:10 & Accessibility Rules

1. **Keep Coral strictly ≤ 10%** — Coral (`#FF6F61`) must never be used as a dominant section background, navbar background, footer background, or excessive button fill.
2. **Maintain contrast** — Pair Forest Green (`#224229`) and Dark Text (`#252A24`) against Cream (`#F8F4E3`) or White (`#FFFFFF`); use Coral (`#FF6F61`) for icons, small decorative accents, borders, and hover highlights rather than small body text on light backgrounds.
3. **Focus visibility** — All interactive elements inherit `:focus-visible { outline: 2px solid #224229; outline-offset: 2px; }`.
