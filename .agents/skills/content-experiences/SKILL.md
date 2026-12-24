---
name: content-experiences
description: >-
  Use this skill when designing, modeling, or building editorial product
  recommendation formats in Crivo Certo—including Top 5, Top 10, A vs B
  comparisons, multi-product comparisons, buying guides, picks by need, picks
  by budget tier, alternatives to popular products, individual technical
  analyses, and seasonal selections. Triggers: novo formato, Top 5, Top 10,
  comparativo múltiplo, alternativa, faixa de preço, análise individual, sazonal.
---

# Content Experiences — Crivo Certo

Give each buyer intent its own purpose-built editorial format instead of forcing every page into one repetitive ranking template.

**Related skills**: consult `seo-editorial` for intent/schema/cluster links, `nextjs-architecture` for new routes and schemas, `premium-product-design` for distinct layouts, and `conversion-design` for buyer clarity.

## 1. Objective

Define clear editorial structure, component mapping, Zod schema needs, routing safety, SEO rules, and publishing gates across all 10 product-recommendation formats.

## 2. When to Use

- Adding a new editorial content format beyond the existing `Ranking`, `GuiaCompra`, and `Comparativo` (A vs B) types.
- Planning a new article/page and choosing the format that best matches search intent.
- Designing differentiated UI components for comparisons, alternatives, budget tiers, or single-product analyses.
- Checking whether an idea can reuse an existing schema or requires an ADR + new schema/route.

## 3. Operating Procedure

1. **Match search intent to format** using the summary table below (open `.agents/skills/content-experiences/references/formats.md` for full editorial structures, component gaps, and publishing criteria per format).
2. **Check current modeling status**:
   - **Already modeled**: Top 5 / Top 10 (`Ranking` in `data/rankings.ts`), A vs B (`Comparativo` in `data/comparativos.ts`), Buying Guide (`GuiaCompra` in `data/guias.ts`).
   - **Require new modeling before building**: Multi-product comparison, Picks by need, Picks by budget tier, Alternatives to popular products, Individual technical analysis, Seasonal selections.
3. **Record an ADR before extending data models**:
   - Define schema extensions in `lib/validators/catalogo.ts` (Zod v4).
   - Add versioned data modules under `data/` and pure query helpers in `lib/catalogo.ts`.
   - Give new formats a dedicated URL prefix (e.g., `/analises/[slug]`, `/alternativas/[slug]`, `/selecoes/[slug]`) and verify no slug in `data/categorias.ts` collides with the new folder—because `app/[categoria]/page.tsx` sits at the root segment.
   - Register published records in `app/sitemap.ts` (excluding `rascunho`, `em_revisao`, `arquivado`) and add integrity assertions in `tests/catalogo.test.ts`.
4. **Differentiate layouts intentionally**: do not copy-paste `app/[categoria]/[slug]/page.tsx` verbatim for A vs B, single-product reviews, or seasonal curations. Reuse atomic building blocks (`ProductVisual`, `AffiliateButton`, `FaqAccordion`, `Breadcrumbs`, `JsonLd`) inside format-specific page rhythms.
5. **Enforce editorial honesty by format**:
   - **Budget tier ("faixa de preço")**: never invent live prices—segment by market tier (*entrada*, *intermediário*, *premium*) or cite a price band only with verifiable source and date.
   - **Individual analysis**: label explicitly as technical analysis based on official manufacturer specifications—never claim hands-on lab testing.
   - **Seasonal selections**: include an expiration review date and move to `status: "arquivado"` once the season ends.
6. **Validate integrity & publish gate**: start new entries in `status: "rascunho"`; promote to `"publicado"` only after verifying all format criteria, cluster links, and zero fabricated claims.

### Format Summary Matrix

| Format | Current Support | Schema / Route | Primary Schema.org |
| :--- | :--- | :--- | :--- |
| Top 5 | Supported | `Ranking` (`/[categoria]/[slug]`) | `ItemList`, `Article`, `FAQPage` |
| Top 10 | Supported | `Ranking` (`/[categoria]/[slug]`) | `ItemList`, `Article`, `FAQPage` |
| A vs B Comparison | Supported | `Comparativo` (`/comparativos/[slug]`) | `Article`, `FAQPage` |
| Buying Guide | Supported | `GuiaCompra` (`/guias/[slug]`) | `Article`, `FAQPage` |
| Multi-Product Comparison | Needs extension | New ADR required | `ItemList`, `Article`, `FAQPage` |
| Picks by Need | Needs extension | New ADR required | `ItemList`, `Article`, `FAQPage` |
| Picks by Budget Tier | Needs extension | New ADR required | `ItemList`, `Article`, `FAQPage` |
| Alternatives to Popular Product | Needs extension | New ADR required | `ItemList`, `Article`, `FAQPage` |
| Individual Technical Analysis | Needs extension | New ADR required | `Article`, `Product` (no fake offers/rating) |
| Seasonal Selection | Needs extension | New ADR required | `ItemList`, `Article` |

See `.agents/skills/content-experiences/references/formats.md` for full specs of all 10 formats.

## 4. Relevant Files

- `.agents/skills/content-experiences/references/formats.md`
- `lib/validators/catalogo.ts`, `lib/catalogo.ts`, `lib/seo/jsonld.ts`
- `data/rankings.ts`, `data/guias.ts`, `data/comparativos.ts`, `data/produtos.ts`, `data/categorias.ts`
- `app/[categoria]/[slug]/page.tsx`, `app/guias/[slug]/page.tsx`, `app/comparativos/[slug]/page.tsx`, `app/sitemap.ts`
- `components/rankings/`, `components/products/ProductVisual.tsx`, `components/seo/FaqAccordion.tsx`
- `tests/catalogo.test.ts`

## 5. Rules & Constraints

- **No identical templates across formats**: each format must serve its reader's decision flow distinctly.
- **Zero fabricated data**: no invented prices, discounts, stock status, `aggregateRating`, reviews, or hands-on lab claims.
- **Status lifecycle**: obey `StatusConteudoSchema` (`rascunho`, `em_revisao`, `publicado`, `arquivado`).
- **Root-segment collision guard**: never place static route folders that match category slugs.
- **Cluster integrity**: every cross-link slug must resolve in `lib/catalogo.ts`.

## 6. Validation Criteria

- Format choice matches search intent and avoids duplicating an existing page.
- New format schemas pass Zod v4 validation and `validarIntegridadeCatalogo()`.
- Published URLs appear in `app/sitemap.ts`; drafts return HTTP 404.
- Mobile-first tables/cards pass `responsive-design` checks across viewports.

## 7. Usage Example

> "Quero lançar páginas de alternativas para modelos populares, ex.: alternativas a um fone topo de linha."

Agent opens `references/formats.md` → **Alternatives to Popular Products**, checks current schema gaps, drafts an ADR in `DECISIONS.md` proposing schema/route prefix `/alternativas/[slug]` and collision check, designs a distinct "Reference model → Side-by-side tradeoffs → Top alternatives by scenario" layout, and waits for sign-off before editing app code.

## 8. Expected Output Format

1. **Selected format** + intent rationale.
2. **Existing vs. new architecture** (schema, `data/`, route prefix, collision check).
3. **Distinct layout outline** (sections and reusable vs. new components).
4. **Honesty & SEO checklist** (schema markup, zero-fabrication guards, cluster links).
5. **ADR draft** if introducing a new content type.
