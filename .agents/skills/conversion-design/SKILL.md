---
name: conversion-design
description: >-
  Use this skill when designing or optimizing affiliate product cards, Top 10
  rankings, comparison tables, multi-store purchase CTAs, trust disclosures,
  and Google AdSense separation in Afiliados ML to improve buyer decision clarity
  and legitimate affiliate click quality without deceptive patterns.
---

# Conversion Design — Afiliados ML

Increase **decision clarity and qualified affiliate clicks** (Mercado Livre, Shopee, Amazon, Magalu) while protecting reader trust and Google AdSense policy compliance. **Never optimize for accidental clicks or fake urgency.**

## Scope & Delegation

- **Owns**: Decision hierarchy, Top 3 Spotlight, Pros/Cons framing, multi-store CTA hierarchy, affiliate trust disclosures, pre-click buyer reminders, and ad-vs-affiliate separation.
- **Consult**: `frontend-design` for card layout, `responsive-design` for mobile tap targets, and `AGENTS.md` Sections 6–8 for hard editorial/policy rules.

## High-Trust Buyer Journey

1. **Instant Answer Above the Fold**: Top 3 Spotlight (`#1`, `#2`, `#3`) gives immediate guidance with profile seal, 2 concrete spec highlights, clear store options (or direct link to full multi-store offer strip), and anchor jump to full analysis.
2. **Side-by-Side Comparison Before Long Scroll**: keep `ComparisonTable` high on ranking pages so comparison-minded shoppers validate capacity/power/specs quickly.
3. **Scannable Product Cards (`ProductRankingCard`)**:
   - Clear position (`#1`) + verified profile badge (e.g., *"Melhor cesto amplo de 5 L"*).
   - Dedicated *"Perfil recomendado"* callout so buyers immediately self-select.
   - Balanced, factual Pros (emerald) and Cons / *"Pontos de atenção"* (amber) sourced from manufacturer specs.
   - Practical *"O que conferir antes de comprar"* micro-tips (e.g., `127V vs 220V`, `5G vs 4G`, `ABNT2 vs ANSI`, `SKU`).

## Multi-Store CTA Hierarchy (Brazil)

1. **Avoid the "traffic light" effect**: when 3+ store buttons sit together (yellow ML + orange Shopee + black Amazon), ensure clean typography, consistent height (`min-h-[44px]` on mobile), restrained saturation/borders, and explicit labels (*"Ver no Mercado Livre"*, *"Ver na Shopee"*, *"Ver na Amazon"*).
2. **Signal multi-store availability**: never let Top 3 Spotlight silently favor a single store without mentioning other available stores (*"Ver análise e outras lojas"*).
3. **Mandatory link hygiene**: every external store button uses `target="_blank"`, `rel="noopener noreferrer nofollow sponsored"`, accessible `aria-label`, and fires GA4 `affiliate_click` without blocking navigation.
4. **Honest fallback transparency**: when a direct `urlAfiliado` is pending (`busca_oficial`), never disguise the link as a guaranteed lowest price or promo deal; label the area *"Conferir preço e disponibilidade nas lojas"*.

## Commercial Ethics & AdSense Separation

- **Strictly forbidden**: fake countdowns, invented discounts, fake prices, fake `aggregateRating`/stars, claiming physical lab tests that did not occur, or incentivizing ad clicks.
- **Keep disclosure visible**: render `AffiliateDisclosureBanner` near the top of rankings and keep `/divulgacao-de-afiliados` linked in the footer.
- **Buffer zones around ads**: keep generous spacing (`>= 32px` / `my-8` plus clear border separation) between any `ProductRankingCard` CTA strip and `AdInFeed` / `AdBanner` units so readers never mistake an ad for a store button.
- **Neutral ad framing**: always label AdSense units `"Publicidade"` with muted slate styling—never amber/orange/teal button styling.
- **Zero ads on restricted pages**: institutional pages, `/admin`, `/buscar`, `404`, and `error`.
- **Hybrid AdSense rule**: manual responsive slots inside content (`min-h` reserved); never enable In-Page Auto Ads near affiliate CTA blocks.

## Validation Checklist

1. Confirm every CTA links via `resolverLinkOferta()` with `nofollow sponsored`.
2. Verify no fabricated price/rating/discount/urgency copy exists.
3. Verify clear visual gap and styling contrast between `"Publicidade"` containers and store CTAs on mobile and desktop.
