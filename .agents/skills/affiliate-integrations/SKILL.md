---
name: affiliate-integrations
description: >-
  Use this skill when adding or maintaining affiliate store providers
  (Mercado Livre, Shopee, Amazon, Magalu), configuring official APIs or env
  variables, managing product offers, importing affiliate links via CSV,
  validating external HTTPS allowlists, or troubleshooting link resolution in
  Crivo Certo. Triggers: afiliado, provedor, link de afiliado, Mercado Livre,
  Shopee, Amazon, Magalu, CSV, allowlist.
---

# Affiliate Integrations — Crivo Certo

Safely manage multi-store affiliate links and official API adapters without scraping, cloaking, or fabricated tracking parameters.

**Related skills**: consult `conversion-design` for CTA presentation, `nextjs-architecture` for admin API routes, and `vercel-operations` for server-only env setup.

## 1. Objective

Keep store integrations, URL allowlists, CSV imports, and transparent search fallbacks reliable, auditable, and strictly compliant with each official partner program's capabilities.

## 2. When to Use

- Adding a new authorized affiliate store/program.
- Registering or auditing `urlAfiliado` entries in `data/produtos.ts`.
- Updating provider adapters (`lib/affiliates/providers/`) or `lib/integrations/registry.ts`.
- Importing offers in bulk through CSV (`lib/affiliates/csv-importer.ts` or `/admin`).
- Diagnosing rejected domains, API credential states, or `busca_oficial` fallbacks.

## 3. Operating Procedure

### Known Official Capabilities (Brazil)
- **Mercado Livre** (`mercadolivre.ts`): no public official affiliate-link generation API; convert links manually in the official portal (`meli.la` / `/sec/`). Commercial API OAuth (`lib/services/mercadolivre.ts`) is optional and separate from affiliate links.
- **Shopee Brasil** (`shopee.ts`): official GraphQL Open API with SHA-256 signature (`SHOPEE_APP_ID`, `SHOPEE_APP_SECRET`) supporting product lookup and short-link generation when credentials are approved.
- **Amazon Brasil** (`amazon.ts`): Associate tag (`?tag=`) + ASIN extraction work immediately when tag is set (`amzn.to` preserved). Catalog API (Creators API, replacing PA-API) requires program eligibility and approved keys.
- **Magazine Luiza** (`magalu.ts`): stand-by (`ativo: false` in `data/lojas.ts`) until partner credentials and approval exist.

### How to Add a New Store Provider
1. Add the store ID to `LojaIdSchema` in `lib/validators/catalogo.ts`.
2. Add the store metadata and strict HTTPS `dominiosPermitidos` in `data/lojas.ts` (keep `ativo: false` until approved).
3. Implement `lib/affiliates/providers/<id>.ts` conforming to `AffiliateProvider` (`lib/affiliates/providers/types.ts`).
4. Register the adapter in `lib/affiliates/providers/registry.ts`.
5. Add the store dot entry to `STORE_DOT_COLOR` (`Record<LojaId, string>`) in `components/affiliates/AffiliateButton.tsx`—TypeScript will fail if omitted.
6. Map the provider metadata in `lib/integrations/registry.ts`.
7. Document required/optional env vars in `.env.example` and `ENV_SETUP_GUIDE.md` (server-only for secrets).
8. Add unit tests in `tests/providers.test.ts` covering allowlist, `pending_credentials`, and safe URL handling.

### How to Register, Import, and Validate Product Offers
1. Add or edit offers inside `data/produtos.ts` using `StatusLinkOfertaSchema`: `afiliado_configurado`, `busca_oficial_pendente`, or `inativo`.
2. For bulk updates, use `lib/affiliates/csv-importer.ts` (accepts `,` or `;`, detects `(produtoId, lojaId)` duplicates, validates domains, never auto-publishes).
3. Audit coverage via `lib/affiliates/link-manager.ts` (`auditarLinksAfiliados`) or the `/admin` link manager tab.
4. Resolve runtime links exclusively through `resolverLinkOferta()` in `lib/affiliates.ts` so valid affiliate URLs keep tracking params and pending offers fall back transparently to `construirUrlBuscaOficial()`.
5. Wrap every external call with `fetchJsonWithTimeout()` (`lib/integrations/types.ts`), handle `pending_credentials` gracefully, and never let an external failure break a public page.

## 4. Relevant Files

- `lib/affiliates.ts` (backwards-compatible facade)
- `lib/affiliates/providers/types.ts`, `lib/affiliates/providers/registry.ts`, `lib/affiliates/providers/mercadolivre.ts`, `lib/affiliates/providers/shopee.ts`, `lib/affiliates/providers/amazon.ts`, `lib/affiliates/providers/magalu.ts`
- `lib/affiliates/link-manager.ts`, `lib/affiliates/csv-importer.ts`
- `lib/integrations/types.ts`, `lib/integrations/registry.ts`
- `lib/services/mercadolivre.ts`, `lib/normalizers/produto.ts`, `lib/validators/catalogo.ts`
- `data/lojas.ts`, `data/produtos.ts`, `components/affiliates/AffiliateButton.tsx`
- `.env.example`, `AFFILIATE_AUTOMATION.md`, `API_INTEGRATIONS.md`, `ENV_SETUP_GUIDE.md`
- `tests/affiliates.test.ts`, `tests/providers.test.ts`, `tests/automation.test.ts`, `tests/integrations.test.ts`

## 5. Rules & Constraints

- **Never** invent affiliate shortlinks, undocumented tracking parameters, or credentials.
- **Never** use private APIs, unauthorized endpoints, or prohibited scraping.
- **Never** modify or strip tracking params from existing valid `urlAfiliado` links without explicit request.
- **Never** store individual product affiliate URLs in `.env`—they belong in `data/produtos.ts` (or future DB).
- **Never** prefix API secrets/tokens with `NEXT_PUBLIC_`.
- Always render external store links with `target="_blank"` and `rel="noopener noreferrer nofollow sponsored"`.
- Maintain strict separation between affiliate clicks and confirmed sales/revenue.

## 6. Validation Criteria

- Every `urlAfiliado` passes `validarUrlLoja()` (HTTPS only, no embedded credentials, host in allowlist).
- Zero duplicate `(produtoId, lojaId)` pairs inside a product or CSV batch.
- Unconfigured APIs report `pending_credentials` / `manual_only` without throwing.
- `npx tsc --noEmit`, `npm run lint`, and `npm test` (including `tests/affiliates.test.ts`, `tests/providers.test.ts`, `tests/automation.test.ts`) pass.

## 7. Usage Example

> "Adicione suporte ao programa fictício ExemploStore em modo stand-by, sem inventar API."

Agent adds the enum in `LojaIdSchema`, registers `data/lojas.ts` with `ativo: false` and HTTPS allowlist, creates a manual-portal `AffiliateProvider`, updates `registry.ts`, `STORE_DOT_COLOR`, `lib/integrations/registry.ts`, `.env.example`, and `tests/providers.test.ts`, then runs `tsc`, `lint`, and `npm test`.

## 8. Expected Output Format

1. **Provider / offer changes** (files touched + capabilities truthfully flagged as official API vs. manual portal).
2. **Env variables added/changed** (name, scope server-only vs. public, never printing secret values).
3. **Allowlist & fallback verification** (tests executed and coverage impact).
4. **External pendencies** (credentials, approvals, or manual portal links still needed).
