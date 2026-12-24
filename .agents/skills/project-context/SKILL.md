---
name: project-context
description: >-
  Use this skill at the start of a task or when onboarding to Crivo Certo
  (formerly Afiliados ML) to progressively map business goals, verified stack,
  root-level Next.js App Router architecture, routes, catalog schemas,
  affiliate/AdSense monetization, integrations, conventions, and official
  commands—without trusting stale documentation or reading the whole repo.
  Triggers: entender projeto, contexto, arquitetura, onde fica, onboarding.
---

# Project Context — Crivo Certo

Build an accurate, evidence-backed mental model of the Crivo Certo repository with minimal context cost.

**Related skills**: pair with `project-continuity` to load session state and pending work; delegate deep framework rules to `nextjs-architecture`.

## 1. Objective

Orient any AI agent quickly to what Crivo Certo does, how the codebase is organized, where the source of truth lives for each domain, and how to verify claims directly against code before editing.

## 2. When to Use

- First turn of a new session or after switching agents/models.
- Before planning a multi-file change, refactor, or new feature.
- When locating an existing module, route, schema, env variable, or script so you never duplicate working code.
- When a doc statement disagrees with code or test behavior.

## 3. Operating Procedure

Follow progressive reading—stop at the lowest tier that answers your task.

### Tier 0 — Baseline Orientation
Read only these four sources:
1. `AGENTS.md` (business model, monetization constraint, directory rules, conventions).
2. `PROJECT_STATE.md` (current status, known issues, latest verification evidence).
3. `package.json` (confirm exact framework/library versions and npm scripts—never assume from memory).
4. `NEXT_STEPS.md` (only the top recommended task and its dependencies).

### Tier 1 — Domain Lookup (Read Only the Row You Need)

| Domain | Supporting Doc | Code Source of Truth | Quick Check |
| :--- | :--- | :--- | :--- |
| Brand & logo | `BRAND_IDENTITY.md` | `lib/brand.ts`, `components/brand/BrandLogo.tsx` | Inspect `NEXT_PUBLIC_SITE_NAME` usage |
| Routes & APIs | `README.md` | `app/` (no `src/` dir) | List `app/` for `page.tsx` and `route.ts` |
| Catalog & schemas | `PRODUCT_STRATEGY.md` | `data/`, `lib/validators/catalogo.ts`, `lib/catalogo.ts` | `npm test` |
| Affiliates | `AFFILIATE_AUTOMATION.md` | `lib/affiliates.ts`, `lib/affiliates/providers/`, `lib/affiliates/link-manager.ts`, `lib/affiliates/csv-importer.ts` | `tests/affiliates.test.ts`, `tests/providers.test.ts` |
| External APIs | `API_INTEGRATIONS.md` | `lib/integrations/registry.ts`, `lib/integrations/types.ts` | `tests/integrations.test.ts` |
| AdSense | `MONETIZATION.md`, `ADSENSE_READINESS.md` | `lib/ads/config.ts`, `components/ads/AdSlot.tsx`, `app/ads.txt/route.ts` | `tests/adsense.test.ts` |
| SEO & JSON-LD | `SEO_STRATEGY.md` | `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/robots.ts` | `tests/seo.test.ts` |
| Auth & `/admin` | `AGENTS.md` | `lib/auth/session.ts`, `lib/auth/admin.ts`, `app/admin/page.tsx`, `components/admin/AdminDashboard.tsx` | `tests/auth.test.ts` |
| Analytics & LGPD | `MONETIZATION.md` | `lib/analytics/config.ts`, `lib/analytics/events.ts`, `components/privacy/CookieConsentManager.tsx` | Inspect Consent Mode v2 default |
| Cron & Vercel | `VERCEL_DEPLOYMENT.md` | `vercel.json`, `app/api/cron/check-catalog/route.ts` | Check `CRON_SECRET` fail-closed path |
| Future persistence | `PRODUCT_STRATEGY.md` | `lib/storage/types.ts`, `db/schema.sql` (no active DB in MVP) | Confirm no runtime DB client in `package.json` |
| Security & headers | `AGENTS.md` | `next.config.ts`, `proxy.ts` | Inspect `X-Robots-Tag` and CSP/headers |
| Design tokens & UI | `DESIGN_SYSTEM.md` | `app/globals.css`, `app/layout.tsx`, `components/` | Check `app/globals.css` and `components/ui/button.tsx` |
| Skills ecosystem | `SKILLS_CATALOG.md` | `.agents/skills/` | List directories under `.agents/skills/` |

### Tier 2 — Deep File Inspection
Open only the exact source files, schemas, and tests involved in the current task. Read `node_modules/next/dist/docs/` before changing Next.js special files or framework APIs.

### Official Commands & Windows PowerShell Notes
- Commands: `npm run dev`, `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, `npm run start`.
- Shell rules on Windows PowerShell 5.1: use `;` and inspect `$LASTEXITCODE` (never `&&`, `||`, or POSIX flags like `head`/`grep`/`rm -rf`).
- Local preview port: if port `3000` is occupied on the host, run `next start` on an alternate port (e.g., `3015`).
- Networked commands: `npm ci` and `npm run build` (Google Fonts fetch) need network access; `tsc`, `lint`, and `npm test` run offline.

## 4. Relevant Files

- `AGENTS.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, `DECISIONS.md`, `SKILLS_CATALOG.md`
- `package.json`, `next.config.ts`, `proxy.ts`, `vercel.json`, `.env.example`
- `app/`, `components/`, `data/`, `lib/`, `db/schema.sql`, `tests/`

## 5. Rules & Constraints

- **Docs ≠ truth**: verify counts, statuses, versions, and exports directly from code (`package.json`, `lib/catalogo.ts`, `npm test`, directory listings) before acting or reporting.
- **No paid Google Ads**: revenue comes solely from affiliate programs and Google AdSense.
- **No wholesale repo dumps**: load only the Tier 1 rows needed for the task.
- **Do not duplicate `AGENTS.md`**: treat it as the policy anchor and refer to it instead of copying its rules into notes or prompts.

## 6. Validation Criteria

- Stack versions cited directly from `package.json`.
- Target routes, components, and helpers confirmed to exist on disk.
- Relevant existing skills identified via `SKILLS_CATALOG.md`.
- Any doc-vs-code mismatch noted explicitly before making changes.

## 7. Usage Example

> "Antes de adicionar uma nova rota de comparativo múltiplo, faça o onboarding com `project-context` e me diga o que já existe em `app/`, `data/` e `lib/validators/catalogo.ts`."

Agent executes Tier 0, opens only the `Routes & APIs` and `Catalog & schemas` rows from Tier 1, lists active routes and schema types, checks `DECISIONS.md`, and returns a concise Context Brief before proposing edits.

## 8. Expected Output Format

Return a compact **Context Brief**:
1. **Task goal** (1–2 lines).
2. **Confirmed stack** (versions read from `package.json`).
3. **Domains & source files involved** (clickable paths).
4. **Doc-vs-code discrepancies** (or "none found").
5. **Key constraints & risks** (legacy routes, fail-closed auth, no-DB MVP, Windows PS quirks).
6. **Skills to load next** (2–4 relevant skill names).
