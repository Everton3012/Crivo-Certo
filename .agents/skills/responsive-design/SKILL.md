---
name: responsive-design
description: >-
  Use this skill when building, reviewing, or fixing mobile-first layouts,
  Tailwind CSS breakpoints, navigation bars, comparison tables, search forms,
  images, sticky headers, touch targets, and AdSense containers across 320px,
  390px, 768px, and 1440px viewports in Afiliados ML.
---

# Responsive Design — Afiliados ML

Guarantee zero horizontal page overflow, comfortable touch ergonomics, and balanced reading density from `320px` small phones up to `1440px` desktop monitors.

## Scope & Delegation

- **Owns**: Breakpoint geometry, responsive grids, mobile/tablet navigation gaps, table scroll behavior, touch targets, anchor offsets, responsive images, and per-viewport AdSense box sizing.
- **Consult**: `design-system` for spacing/radius tokens and `ui-ux-audit` for browser verification.

## Mandatory Viewport Matrix

| Viewport | Class / Range | What Must Be Verified |
| :--- | :--- | :--- |
| **320px** | Small Mobile (`< sm`) | Zero document overflow; stacked/full-width search & CTA buttons; readable table sticky column (`max-w-[140px]`); compact cookie banner (does not swallow >25% height). |
| **390px** | Mobile (`< sm`) | Header hamburger + search icon accessible; 1-column cards; horizontal scroll confined to category strip, jump bar, and table wrapper. |
| **768px** | Tablet (`md`, `768–1023px`) | **Zero visibility gaps** between `md:` and `lg:` utilities (never pair `md:hidden` with `hidden lg:block` on essential controls like Search); clean 2-column card grids. |
| **1440px** | Desktop (`lg`/`xl`) | Crisp `max-w-6xl`/`max-w-5xl` centering; 3–4 column grids; inline search bar; `AdSidebar` sticky on guides/comparisons without crowding prose. |

## Non-Negotiable Responsive Rules

1. **Sticky Header vs. Anchor Offsets**: measure the exact height of the 2-tier sticky `SiteHeader` (e.g., `64px` top bar + `~40px` category strip = `~104px`). Every anchor target (`id="..."`) on rankings, guides, and comparisons must use `scroll-mt-28` or `scroll-mt-32` (`>= 112px`) so headings never hide under the header.
2. **Comparison Tables (`components/rankings/ComparisonTable.tsx`)**:
   - Wrap `<table>` in `w-full overflow-x-auto`.
   - Constrain sticky first column width on small screens (`max-w-[145px] sm:max-w-none`) so remaining spec columns stay visible at `320px` and `390px`.
   - Provide a clear horizontal-scroll hint and subtle right-edge fade affordance.
3. **Touch Targets**: primary interactive controls on mobile (`AffiliateButton`, search submit, menu toggle, cookie actions, nav pills) should hit `min-h-[44px]` or comfortable vertical padding (`py-2.5` + `min-h-11` where feasible) with `>= 8px` gap between adjacent buttons.
4. **Search & Forms**: at `320px`, stack `size="lg"` search input and submit button vertically (`flex-col sm:flex-row`) so the input keeps full width and readable placeholder text.
5. **Images & AdSense CLS Protection**:
   - Give `next/image` an explicit `aspect-*` parent and accurate `sizes` (e.g., `"(max-width: 768px) 100vw, 248px"`).
   - Wrap every AdSense slot (`AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`) in an `#ad-container-*` element with explicit responsive `min-h` reserving space before scripts load.
   - Keep `AdSidebar` hidden below `lg` (`hidden lg:block`).

## Validation

Confirm at `320px`, `390px`, `768px`, and `1440px` that:
- `scrollWidth <= innerWidth` on every route.
- Tablet `768px–1023px` preserves full access to Search, Navigation, and Categories.
- No heading overlaps the sticky header on `#anchor` navigation.
- Adjacent affiliate buttons wrap cleanly without truncation.
