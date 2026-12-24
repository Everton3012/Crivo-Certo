---
name: premium-product-design
description: >-
  Use this skill before any visual redesign, rebrand refinement, or new
  flagship editorial layout in Crivo Certo to lead art direction, critique
  existing UI honestly, explore distinct visual directions before writing code,
  and eliminate generic AI-template aesthetics. Triggers: redesign premium,
  direção de arte, identidade visual, melhorar visual, menos genérico, novo layout.
---

# Premium Product Design — Crivo Certo

Produce authentic, memorable, publication-grade art direction for Crivo Certo—never generic SaaS or AI-generated card templates.

**Important baseline**: The previous visual redesign did **not** achieve the desired premium quality. You are **not** required to preserve the current palette, font pairing, card geometry, or page composition. Treat them as replaceable drafts until a chosen direction is recorded in `DECISIONS.md`.

**Delegates to / Related skills**:
- `ui-ux-audit` → honest current-state inspection before proposing directions.
- `design-system` → translating the chosen direction into CSS tokens and primitives.
- `frontend-design` → implementing pages and components in Next.js/Tailwind v4.
- `responsive-design` → viewport ergonomics across breakpoints.
- `conversion-design` → affiliate CTA trust and AdSense separation.
- `quality-assurance` → final visual and technical release gates.

## 1. Objective

Guide a disciplined art-direction workflow that explores multiple distinct visual concepts, secures user selection, and only then hands off implementation—ensuring editorial authority, restraint, and genuine craft.

## 2. When to Use

- Planning a full or major visual redesign (Home, Rankings, Guides, Comparisons, Header, Footer).
- Refreshing brand expression, typography, color hierarchy, or visual rhythm.
- Critiquing a page that feels cluttered, repetitive, or "template-like".
- Designing the visual system for new content formats introduced by `content-experiences`.

## 3. Operating Procedure

1. **Honest current-state audit**: inspect rendered pages via `ui-ux-audit` (live browser when available; explicit static fallback when Chrome debugging is unavailable). Name exact visual flaws—never praise work just because it builds.
2. **Write the creative brief**: anchor on real constraints:
   - Independent Brazilian editorial publication (not an online store checkout).
   - No licensed product photographs available by default → define an **honest, intentional visual strategy** (editorial typography, structured diagrams, authentic material/spec framing—never fake product photography).
   - Dual monetization: multi-store affiliate links + Google AdSense slots must coexist calmly without visual warfare.
3. **Propose 3 genuinely distinct visual directions BEFORE editing app code**:
   For each direction, specify:
   - **Concept & name** (mood and editorial voice).
   - **Publication archetype references** (types of magazines, reference guides, or design systems—never copy brands).
   - **Typography pairing & scale** (display, body, numeric/spec treatment).
   - **Color system** (canvas, ink, single primary accent, restrained signal color) with target WCAG AA contrast.
   - **Layout & grid grammar** (editorial asymmetry, rules, whitespace ratio, how sections transition without box stacking).
   - **Signature element** (one memorable recurring motif—e.g., index masthead, spec ledger, comparison rail).
   - **No-photo product treatment** (how products look distinctive and honest without stock photos).
   - **AdSense & multi-store CTA harmony** (calm coexistence with zero accidental-click confusion).
   - **Trade-offs & risks**.
4. **Prototype safely (optional)**: create static HTML/preview mockups **only** inside the conversation artifact/scratch directory—never add throwaway routes inside `app/` without explicit approval.
5. **Get user selection & record ADR**: wait for the user to choose (or blend) a direction and record it in `DECISIONS.md` before changing `app/globals.css`, `app/layout.tsx`, or components.
6. **Execute in layers**: tokens (`design-system`) → core templates (`frontend-design`) → mobile/tablet geometry (`responsive-design`) → buyer clarity & ad separation (`conversion-design`).
7. **Verify visually**: run `quality-assurance` and inspect real viewports before declaring the redesign successful.

### Anti-"AI Template" Checklist (Concrete Detectors)
Flag and eliminate any of these smells:
- **Nested rounded bordered boxes** (`rounded-* border` cards inside another `rounded-* border` container).
- **More than 1 decorative gradient** per page (prefer solid ink, paper, hairline rules, and tonal bands).
- **Resting drop shadows** heavier than `shadow-xs` on static cards.
- **More than 2 badges/pills** competing on a single card.
- **Generic hero formula** (centered/split headline + search bar + 3 icon-and-caption trust blurbs).
- **Decorative Lucide icon clutter** (an icon beside every heading and bullet).
- **Monotonous centered symmetry** where every section repeats the same 3-column grid.
- **Marketplace color hijacking** (loud yellow/orange/blue buttons dominating the reading experience).

### Craft Quality Criteria
- **Editorial rhythm**: vary section density, column counts, and surface tone deliberately.
- **Typographic hierarchy**: decisive contrast in size, weight, tracking, and measure (`~60–72ch` prose).
- **Whitespace**: generous vertical breathing room separating reading blocks, CTAs, and ads.
- **Useful density**: scannable specs and verdict cues earn their pixels—zero filler banners.

## 4. Relevant Files

- `BRAND_IDENTITY.md`, `COMPETITOR_RESEARCH.md`, `DESIGN_SYSTEM.md`, `REDESIGN_REPORT.md`
- `app/globals.css`, `app/layout.tsx`, `app/page.tsx`
- `components/brand/BrandLogo.tsx`, `components/products/ProductVisual.tsx`, `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`
- `DECISIONS.md` (records approved visual direction)

## 5. Rules & Constraints

- **Never start a full redesign by jumping straight into CSS edits**—present 3 directions first unless the user already approved one in `DECISIONS.md`.
- **Never copy** layouts, copywriting, imagery, or proprietary design assets from competitors.
- **Zero fabrication**: no fake product photos, prices, ratings, lab tests, or stock badges.
- **Protect monetization ethics**: keep AdSense clearly labeled and separated from affiliate buttons; preserve `rel="noopener noreferrer nofollow sponsored"`.
- **Build pass ≠ aesthetic pass**: never claim visual excellence without real browser inspection.

## 6. Validation Criteria

- Three distinct directions presented with concrete specs (fonts, colors, grid, no-photo strategy, risks).
- Anti-"AI template" detectors checked explicitly against the proposed direction and final DOM.
- Selected direction logged in `DECISIONS.md` prior to implementation.
- Contrast targets verified (WCAG AA: ≥ 4.5:1 body, ≥ 3:1 large text/UI).

## 7. Usage Example

> "O visual atual ainda parece template genérico. Proponha direções realmente editoriais para o redesign do Crivo Certo."

Agent runs honest critique via `ui-ux-audit`, writes a concise brief, delivers 3 sharply different directions (e.g., *Jornal Técnico de Bancada*, *Revista de Design Industrial*, *Índice Minimalista Suíço*) with typography, palette, grid grammar, and no-photo strategy, and pauses for user selection before touching `app/` or `components/`.

## 8. Expected Output Format

Before implementation:
1. **Honest visual critique** (specific AI-template smells found with file references).
2. **Design brief** (audience, tone, constraints, no-photo strategy).
3. **Three distinct directions** (complete spec matrix + trade-offs).
4. **Recommendation & decision prompt** for the user to choose before coding.
