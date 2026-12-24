---
name: seo-editorial
description: >-
  Use this skill when creating, auditing, or optimizing indexable pages,
  metadata, canonical URLs, sitemap.xml, robots.txt, JSON-LD Schema.org markup,
  breadcrumbs, internal cluster linking, search-intent alignment, or editorial
  freshness in Crivo Certo. Triggers: SEO, metadados, canonical, sitemap,
  robots, schema, JSON-LD, palavra-chave, cluster, canibalização, indexação.
---

# SEO Editorial & Technical — Crivo Certo

Drive sustainable organic Google traffic in Brazil (`pt-BR`) through honest, helpful, technically clean editorial content—never thin pages or fabricated structured data.

**Related skills**: consult `content-experiences` when choosing content formats, `nextjs-architecture` for metadata/sitemap conventions, and `quality-assurance` for post-edit checks.

## 1. Objective

Ensure every indexable page in Crivo Certo has unique metadata, valid XSS-safe Schema.org markup, clear search intent, bidirectional internal linking, and zero cannibalization or fabricated signals.

## 2. When to Use

- Creating or updating metadata for any ranking, guide, comparison, category hub, or listing page.
- Auditing `app/sitemap.ts`, `app/robots.ts`, canonicals, Open Graph, or `lib/seo/jsonld.ts`.
- Planning a new topic cluster or checking for keyword cannibalization before drafting a page.
- Updating `atualizadoEm` dates or reviewing internal cross-links.

## 3. Operating Procedure

### Per-Page Technical SEO Checklist
1. **Unique `title` and `metaDescription`**: `metaDescription` obeys Zod length limits in `lib/validators/catalogo.ts` (max 170 chars) and accurately summarizes real page content.
2. **Canonical URL**: set `alternates.canonical` relative to `metadataBase` (`getSiteUrl()` in `lib/seo/site.ts`); never hardcode `localhost` in canonical logic.
3. **Open Graph & Twitter**: keep `locale: "pt_BR"`, accurate type (`website` or `article`), and valid `publishedTime`/`modifiedTime` on editorial content.
4. **Heading hierarchy**: exactly one `<h1>` per page; sequential `<h2>` / `<h3>` order.
5. **Breadcrumbs + JSON-LD**: render `components/seo/Breadcrumbs.tsx` alongside `buildBreadcrumbJsonLd()` and serialize **every** JSON-LD block via `serializeJsonLd()` in `lib/seo/jsonld.ts` (escapes `<` as `\u003c`).
6. **Appropriate Schema.org builders**:
   - Home: `buildOrganizationJsonLd`, `buildWebSiteJsonLd`.
   - Rankings: `buildArticleJsonLd`, `buildRankingItemListJsonLd` (no `offers.price`, `review`, or `aggregateRating`), `buildFaqJsonLd`.
   - Guides & Comparisons: `buildArticleJsonLd`, `buildFaqJsonLd`.

### Indexing & Crawl Hygiene
- `app/sitemap.ts` includes **only** records with `status: "publicado"` and active non-empty categories; excludes `rascunho`, `em_revisao`, `arquivado`, `/admin`, `/api`, and `/buscar`.
- `app/robots.ts` allows `/` and disallows `/admin`, `/admin/`, `/api/`, and `/buscar`.
- `/buscar` sets `robots: { index: false, follow: true }`.
- `proxy.ts` sets `X-Robots-Tag: noindex, nofollow` on `/admin` and `/api`.
- Invalid or unpublished slugs call `notFound()` (real HTTP 404).

### Clusters, Cannibalization & Freshness
1. **Prevent cannibalization before drafting**: search `data/` (`Select-String -Path data\*.ts -Pattern "palavraChavePrincipal|tituloSeo|slug"`) to confirm no published page already targets the same intent.
2. **Bidirectional cluster links**: wire `guiasRelacionados`, `comparativosRelacionados`, and `rankingsRelacionados` both ways; verify integrity with `validarIntegridadeCatalogo()` (`npm test`).
3. **Keyword data honesty**: label any keyword/volume assumption as a *hypothesis* unless sourced from real Google Search Console data.
4. **Freshness integrity**: update `atualizadoEm` only when content or specifications materially change—never bump dates artificially.
5. **No mass-generated thin pages**: prioritize original, verifiable Brazilian Portuguese content over page count.

## 4. Relevant Files

- `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `lib/catalogo.ts`, `lib/validators/catalogo.ts`
- `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `proxy.ts`
- `components/seo/Breadcrumbs.tsx`, `components/seo/JsonLd.tsx`, `components/seo/FaqAccordion.tsx`
- `data/categorias.ts`, `data/rankings.ts`, `data/guias.ts`, `data/comparativos.ts`
- `SEO_STRATEGY.md`, `tests/seo.test.ts`, `tests/catalogo.test.ts`

## 5. Rules & Constraints

- **Never** add fake `aggregateRating`, `ratingValue`, `review`, `offers.price`, or availability to JSON-LD.
- **Never** skip `serializeJsonLd()` when injecting `<script type="application/ld+json">`.
- **Never** publish empty categories or draft entries in `app/sitemap.ts`.
- **Never** invent search-volume statistics, click metrics, or ranking positions.
- Do not change existing indexed legacy URLs without an explicit redirect plan.

## 6. Validation Criteria

- `tests/seo.test.ts` and `tests/catalogo.test.ts` pass (`npm test`).
- Built/live `/sitemap.xml` excludes drafts, `/admin`, `/api`, `/buscar`; `/robots.txt` points to the sitemap.
- No duplicate `tituloSeo` or colliding `palavraChavePrincipal` across published entries.
- Post-deploy manual check queued: Google Search Console sitemap submission + Rich Results Test.

## 7. Usage Example

> "Revise o SEO do novo guia e confirme se ele não canibaliza o ranking existente da mesma categoria."

Agent searches `data/` for overlapping terms and slugs, verifies unique `tituloSeo`/`metaDescription`/canonical, checks bidirectional cluster links and `buildFaqJsonLd`/`buildArticleJsonLd`, runs `npm test`, and notes post-deploy Rich Results Test as external verification.

## 8. Expected Output Format

1. **Search intent & cannibalization check** (conflicts found or confirmed clear).
2. **Metadata & JSON-LD audit** (title, description length, canonical, schemas, XSS-safe serialization).
3. **Internal cluster links** (incoming + outgoing slugs verified).
4. **Validation evidence** (`tests/seo.test.ts`, `tests/catalogo.test.ts`, sitemap/robots checks).
5. **Post-deploy external checks** (GSC / Rich Results Test).
