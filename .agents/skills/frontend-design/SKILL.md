---
name: frontend-design
description: >-
  Use this skill when designing, creating, or refactoring pages, layouts, and
  reusable UI components in Crivo Certo (Next.js App Router, React,
  Tailwind CSS v4, shadcn/ui radix-nova), including editorial Home sections,
  Category Hubs, Top 10 Rankings, Comparisons, Buying Guides, and Product Cards.
---

# Frontend Design — Crivo Certo

Design distinctive, trustworthy **editorial commerce** interfaces (product-recommendation publication, never a generic SaaS dashboard or online store checkout).

## Scope & Delegation

- **Owns**: Page composition, editorial visual rhythm, component structure, typography pairing, imagery framing, and Next.js/React/Tailwind v4 implementation quality.
- **Delegates** (do not duplicate rules): art direction / exploring visual directions before a redesign → `premium-product-design`; tokens and component states → `design-system`; breakpoints/touch/tables/AdSense sizing → `responsive-design`; buyer journey & affiliate CTA rules → `conversion-design`; browser verification → `ui-ux-audit`; release gates → `quality-assurance`.

## Architecture Rules

1. Root structure has **no `src/`**: edit inside `app/` and `components/` using `@/*` imports.
2. Keep pages and static layouts as **Server Components** by default; add `"use client"` only for real interactivity (menu drawer, active pathname highlight, cookie modal, GA4 click events, AdSense push).
3. Use `next/link` for internal routes and `next/image` with explicit aspect ratio + `sizes` whenever an authorized `produto.imagem` URL exists.
4. Preserve Next.js 16 async route APIs (`await params`, `await searchParams`).
5. Never invent product photos, prices, star ratings, user reviews, or lab test badges.

## Editorial Visual Direction

1. **Avoid generic boilerplate**: replace repetitive `bg-white border-slate-200 rounded-2xl` boxes stacked inside grey backgrounds with alternating tonal bands (clean paper surface, soft slate tint, hairline borders, and high-contrast ink anchor sections).
2. **Intentional typography**: pair a legible display/editorial face for headings with a crisp sans-serif body (`next/font/google`), keeping `tabular-nums` for ranks, capacities, watts, specs, and dates.
3. **Category-aware `ProductVisual`**: when no licensed product photo exists, differentiate categories subtly (iconography, accent tint, structured mini-spec layout) so air fryers, smartphones, laptops, and gaming peripherals do not look like identical clones.
4. **Motion discipline**: keep transitions subtle and CSS-only (`transition-colors`, `transition-transform`); avoid heavy JS animation libraries to protect INP ≤ 200 ms.

## Standard Page Templates

- **Home (`app/page.tsx`)**: Editorial split hero with search + quick picks, featured rankings grid, category recommendations, buying guides vs. comparisons, recent updates strip, and transparency anchor.
- **Category Hub (`app/[categoria]/page.tsx`)**: Breadcrumbs, category identity header, rankings grid, `category_mid` ad buffer, related guides/comparisons.
- **Top 10 Ranking (`app/[categoria]/[slug]/page.tsx`)**: Header + disclosure, Top 3 Spotlight, jump nav, intro & criteria + methodology, Spec Comparison Matrix, detailed `ProductRankingCard` list with `AdInFeed` breaks, embedded buying-guide checklist, FAQ, conclusion, cluster links.
- **Buying Guide (`app/guias/[slug]/page.tsx`)**: Reading-width prose column (`max-w-prose`), sticky TOC & related rankings sidebar on `lg+`, `AdInArticle` between sections, checklist, FAQ.
- **Comparison (`app/comparativos/[slug]/page.tsx`)**: Side-by-side matrix, balanced A vs. B advantage cards, practical verdict, FAQ, related rankings.

## Validation Checklist

1. Run `npx tsc --noEmit` and `npm run lint` (0 errors, 0 warnings).
2. Confirm no new `"use client"` directives were added unnecessarily to static editorial sections.
3. Hand off rendered pages to `ui-ux-audit` and `responsive-design` before concluding visual changes.
