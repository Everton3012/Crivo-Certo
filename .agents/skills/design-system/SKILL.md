---
name: design-system
description: >-
  Use this skill when defining, standardizing, or auditing Crivo Certo design
  tokens, color palette, typography scale, spacing, radii, shadows, shared UI
  primitives (buttons, cards, accordions, badges, forms), interactive states,
  and WCAG AA accessibility contrast across the repository.
---

# Design System — Crivo Certo

Maintain one coherent, accessible visual language across every route in Crivo Certo.

**Delegates to / Related skills**: art direction / exploring visual directions before a redesign → `premium-product-design`; release gates → `quality-assurance`.

## Source of Truth

- Runtime tokens: `app/globals.css` (Tailwind CSS v4 `@theme inline` + CSS custom properties).
- Human reference: `DESIGN_SYSTEM.md`.
- Base UI primitives: `components/ui/*` (shadcn/ui `radix-nova`, `radix-ui`).

## Token & Theme Discipline

1. **No dead or contradictory themes**: keep `.dark` variables aligned with real usage—either apply semantic tokens (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`) consistently across components or explicitly scope the portal to light mode until dark mode is implemented end-to-end.
2. **Color contrast (WCAG AA)**:
   - Normal text (`< 18px` or `< 14px` bold): minimum **4.5:1**.
   - Large text (`>= 18px` or `>= 14px` bold) and meaningful UI icons/borders: minimum **3:1**.
   - Avoid `text-slate-400` on white for readable placeholders, captions, or icons—prefer `text-slate-500` or `text-slate-600`.
3. **Typography & Measure**:
   - Body copy: `15px–16px`, `leading-7`, comfortable line length (`max-w-prose` / ~65–75ch in guides and institutional articles).
   - Data alignment: always apply `tabular-nums` to ranking numbers, specifications, percentages, dates, and counters.
4. **Spacing, Radius & Elevation Scale**:
   - Containers: `max-w-6xl` (wide directories/Home/Admin) and `max-w-5xl` (rankings/search), `px-4 sm:px-6`.
   - Radii: `rounded-2xl` (primary sections/cards), `rounded-xl` (nested callouts/search), `rounded-lg` (inputs/badges/buttons), `rounded-full` (status pills).
   - Elevation: `shadow-2xs`/`shadow-xs` resting; `hover:shadow-md` only on interactive cards.

## Unified Reusable Primitives (Prevent Drift)

- **Buttons**: base variants in `components/ui/button.tsx`; store CTAs defined centrally in `data/lojas.ts` and rendered via `AffiliateButton` (`min-h` consistent across sizes).
- **FAQ Accordions**: extract/reuse a single styled accordion primitive across Rankings, Buying Guides, and Comparisons (do not mix custom `+` toggles with unstyled native browser `<details>` triangles).
- **Section Headers / Badges / Callouts**: standardize editorial badges (`bg-accent text-accent-foreground`) separately from store badges and neutral ad labels.
- **Forms & Inputs**: uniform height, `border-input`, `focus-visible:ring-2 focus-visible:ring-ring`, explicit `<label>` or `aria-label`, and inline error text in `text-destructive`.
- **AdSense Containers**: every ad wrapper uses consistent `#ad-container-*` ID, neutral surface, uppercase `"Publicidade"` caption, and reserved `min-h`.

## Required Interactive State Matrix

Every interactive element must define visible styles for:
- `default` · `hover` · `focus-visible` (keyboard ring, never `outline-none` without replacement) · `active` · `disabled` (reduced opacity + `pointer-events-none`) · active route (`aria-current="page"`) / expanded (`aria-expanded` / `open`).

## Drift-Prevention Check

Before merging UI changes:
1. Verify any new token is added to both `app/globals.css` and `DESIGN_SYSTEM.md`.
2. Grep for duplicate ad-hoc styles (e.g., inconsistent `<details>`, mismatched `rounded-*`, low-contrast `text-slate-400`).
3. Confirm `npx tsc --noEmit` and `npm run lint` pass with 0 errors/warnings.
