---
name: nextjs-architecture
description: >-
  Use this skill when adding or refactoring routes, layouts, API Route
  Handlers, rendering strategies (SSG/SSR/ISR), revalidation, caching, Metadata
  API, security boundaries, or TypeScript/Zod modules in Crivo Certo's root-level
  Next.js App Router codebase. Triggers: nova rota, refatorar, Server Component,
  Client Component, API route, cache, revalidação, proxy.ts, metadata.
---

# Next.js Architecture — Crivo Certo

Preserve a clean, fast, Vercel-compatible App Router architecture without unnecessary refactors or regressions.

**Related skills**: consult `project-context` to verify exact versions in `package.json`; hand off release checks to `quality-assurance` and deployment concerns to `vercel-operations`.

## 1. Objective

Guide structural changes inside Crivo Certo's Next.js App Router repository (no `src/` directory) while honoring installed framework conventions, strict TypeScript/Zod rules, Server-first rendering, and fail-closed security.

## 2. When to Use

- Creating a new page route, dynamic segment, layout, or API Route Handler.
- Choosing between Server Components and Client Components (`"use client"`).
- Configuring static generation (`generateStaticParams`), dynamic rendering, or `revalidatePath`.
- Working with `Metadata`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.tsx`, or `proxy.ts`.
- Refactoring shared modules under `lib/` or schemas under `lib/validators/`.

## 3. Operating Procedure

1. **Check local framework docs first**: before modifying Next.js conventions (`proxy.ts`, `generateMetadata`, `sitemap.ts`, `robots.ts`, Route Handlers, `next/image`, `next/script`, icons/manifest), read the matching guide in `node_modules/next/dist/docs/01-app/` for the version listed in `package.json`.
2. **Choose the right rendering mode**:
   - **SSG (`generateStaticParams`)**: category hubs (`app/[categoria]/page.tsx`), rankings (`app/[categoria]/[slug]/page.tsx`), guides (`app/guias/[slug]/page.tsx`), comparisons (`app/comparativos/[slug]/page.tsx`), and institutional pages.
   - **Dynamic on-demand**: `app/admin/page.tsx` (`force-dynamic`), `app/buscar/page.tsx` (`searchParams`), `app/rankings/page.tsx` (`searchParams`), and `app/api/**` Route Handlers.
   - Return `notFound()` for invalid or unpublished slugs so Next.js emits a real HTTP 404.
3. **Keep Server Components as default**:
   - Current `"use client"` boundary is intentionally tiny: `components/admin/AdminDashboard.tsx`, `components/admin/AdminLoginForm.tsx`, `components/ads/AdSlot.tsx`, `components/affiliates/AffiliateButton.tsx`, `components/layout/SiteHeader.tsx`, `components/privacy/CookieConsentManager.tsx`, `components/privacy/CookiePreferencesButton.tsx`.
   - Every new `"use client"` directive requires explicit justification (React state, DOM event handlers, or browser-only APIs).
4. **Mutations and revalidation**:
   - Admin mutations use authenticated Route Handlers under `app/api/admin/`. **Do not introduce Server Actions (`"use server"`)** without recording an ADR in `DECISIONS.md` explaining the benefit over existing Route Handlers.
   - On-demand cache invalidation goes through `app/api/admin/revalidate/route.ts` with path allowlist validation.
5. **Async route APIs and `proxy.ts`**:
   - Always `await params` and `await searchParams` in pages, layouts, and `generateMetadata`.
   - Use `proxy.ts` at repository root (never `middleware.ts`) to set `X-Robots-Tag: noindex, nofollow` on `/admin` and `/api`.
6. **Respect module boundaries**:
   - Keep pure crypto/session helpers in `lib/auth/session.ts` so Node tests never import `next/headers` (which lives only in `lib/auth/admin.ts`).
   - Use `@/*` imports inside `app/`, `components/`, `lib/`, and `data/`. Use relative imports inside `tests/*.test.ts` (for `node --test` + `tests/register-alias.mjs`).
   - Validate external inputs and catalog records with Zod v4 (`z.record(z.string(), z.string())`—always two arguments).
   - Never use `fs.writeFile` for persistent production data on Vercel.
7. **Before any refactor, answer this decision checklist**:
   - Does it fix a verified bug or unblock a current task?
   - Can it be done without breaking public URLs or exports?
   - Does it avoid adding new runtime dependencies?
   - Will `tsc`, `eslint`, and `node --test` cover the changed boundary?

## 4. Relevant Files

- `package.json`, `next.config.ts`, `proxy.ts`, `tsconfig.json`, `eslint.config.mjs`
- `app/layout.tsx`, `app/not-found.tsx`, `app/error.tsx`, `app/admin/page.tsx`
- `app/api/admin/revalidate/route.ts`, `app/api/cron/check-catalog/route.ts`, `app/api/health/route.ts`, `app/api/produtos/buscar/route.ts`
- `lib/auth/session.ts`, `lib/auth/admin.ts`, `lib/catalogo.ts`, `lib/validators/catalogo.ts`, `lib/seo/site.ts`
- `data/paginas.ts`, `lib/validators/produto.ts`, `lib/normalizers/produto.ts`, `lib/services/mercadolivre.ts` (legacy compatibility)
- `node_modules/next/dist/docs/`

## 5. Rules & Constraints

- **Preserve legacy routes and exports** listed in `AGENTS.md`: `/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`, and exports from `data/paginas.ts`, `lib/validators/produto.ts`, `lib/normalizers/produto.ts`, `lib/services/mercadolivre.ts`, and `lib/affiliates.ts`.
- **Avoid route collisions**: any new top-level static route folder under `app/` must not collide with an active category slug in `data/categorias.ts` (because `app/[categoria]/page.tsx` sits at root).
- **Secret isolation**: never prefix server secrets (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `CRON_SECRET`, API secrets) with `NEXT_PUBLIC_`, and never pass them into Client Components.
- **No speculative dependencies or major upgrades**: justify every new package and record architectural shifts in `DECISIONS.md`.

## 6. Validation Criteria

- Next.js API usage matches `node_modules/next/dist/docs/` for the installed version.
- No unnecessary `"use client"` or unapproved `"use server"` directives introduced.
- Invalid/draft slugs return real HTTP 404 via `notFound()`.
- `npx tsc --noEmit`, `npm run lint`, and `npm test` pass with zero errors.

## 7. Usage Example

> "Adicione um endpoint autenticado para validar lotes de slugs antes da publicação."

Agent checks `node_modules/next/dist/docs/01-app/` for Route Handler conventions, creates `app/api/admin/<action>/route.ts` guarded by `isAdminAuthenticated()` from `lib/auth/admin.ts`, validates payload with Zod v4, leaves `proxy.ts` covering `/api/*` with `noindex`, and adds unit tests against pure helper logic.

## 8. Expected Output Format

Report:
1. **Rendering / API choice** (SSG, dynamic, or Route Handler) and why.
2. **Client boundary impact** (any new `"use client"` with justification, or "none").
3. **Compatibility check** (legacy routes/exports, `[categoria]` collision check).
4. **Validation output** (`tsc`, `lint`, `test` results).
5. **ADR link** if an architectural convention changed (`DECISIONS.md`).
