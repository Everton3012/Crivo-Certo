---
name: adsense-monetization
description: >-
  Use this skill when adding, moving, auditing, or configuring Google AdSense
  ad slots, ads.txt, Consent Mode v2 integration, CLS reservation, or separation
  between display advertising and affiliate buttons in Crivo Certo. Triggers:
  AdSense, anúncio, publicidade, slot, ads.txt, ca-pub, CLS, Consent Mode,
  monetização por exibição.
---

# AdSense Monetization — Crivo Certo

Safely prepare and maintain Google AdSense display monetization with strict policy compliance, strong Core Web Vitals protection, and zero confusion with affiliate purchase links.

**Note**: Crivo Certo uses **Google AdSense** (showing third-party ads *inside* the site)—never implement paid Google Ads campaigns, ad budgets, or bidding features.

**Related skills**: consult `conversion-design` for visual separation from affiliate CTAs, `responsive-design` for per-viewport sizing, and `quality-assurance` for runtime checks.

## 1. Objective

Keep ad infrastructure clean, fail-closed without real approved IDs, CLS-safe, LGPD-aware, and strictly absent from restricted pages.

## 2. When to Use

- Adding or relocating an AdSense slot (`AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`, `AdSlot`).
- Auditing `lib/ads/config.ts`, `app/ads.txt/route.ts`, or `components/ads/AdSenseScript.tsx`.
- Reviewing ad-to-affiliate spacing and labeling during redesigns.
- Preparing or checking `NEXT_PUBLIC_ADSENSE_*` configuration steps.

## 3. Operating Procedure

### How to Add a New Ad Slot
1. Add the slot key to the `AdSlotKey` union, `getAdSenseConfig().slots`, and `AD_SLOT_LABELS` in `lib/ads/config.ts`.
2. Add the matching `NEXT_PUBLIC_ADSENSE_SLOT_<KEY>` variable (6–20 digits) to `.env.example` and `ENV_SETUP_GUIDE.md`.
3. Update `envStatus.adsenseSlotsConfigured` in `app/admin/page.tsx` (`Record<AdSlotKey, boolean>`—TypeScript enforces completeness).
4. Render the slot via a wrapper (`AdBanner`, `AdInFeed`, `AdInArticle`, or `AdSidebar`) with a unique `id="ad-container-<slotKey>"` and explicit responsive `min-h` reserving height to protect CLS ≤ 0.1.
5. Update `MONETIZATION.md` (slot table) and add/update validation in `tests/adsense.test.ts`.

### Placement & Policy Hygiene
- **Hybrid strategy (post-approval)**: keep manual responsive slots inside content; **keep In-Page Auto Ads disabled** so Google does not inject ads beside affiliate buttons or tables. Anchor/Vignette ads are optional post-approval settings in the AdSense dashboard.
- **Labeling & spacing**: every rendered ad displays `"Publicidade"` in muted neutral framing, visually distinct from affiliate CTAs, with generous vertical buffer (at least `my-8`) between CTA strips and ad units.
- **Restricted pages (zero ads allowed)**: all institutional/legal pages (`INSTITUTIONAL_PATHS` in `lib/seo/site.ts`), `/admin`, `/buscar`, `app/not-found.tsx`, and `app/error.tsx`.
- **Fail-closed gating**: `AdSenseScript` loads `adsbygoogle.js` and `AdSlot` renders real ads **only** when `NEXT_PUBLIC_ADSENSE_ENABLED === "true"` AND `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` matches `/^ca-pub-\d{16}$/` AND the slot ID matches `/^\d{6,20}$/`. Without valid config, `AdSlot` returns `null` in production.
- **Dev preview**: wireframe placeholders render **only** when `NODE_ENV !== "production"` and `NEXT_PUBLIC_ADSENSE_DEV_PREVIEW === "true"`.
- **Consent Mode v2**: `components/analytics/GoogleAnalytics.tsx` defaults analytics/ad storage to `denied` until updated by `components/privacy/CookieConsentManager.tsx`.
- **`ads.txt`**: `app/ads.txt/route.ts` uses `gerarConteudoAdsTxt()` and publishes a `google.com, pub-...` record only when a valid publisher ID is configured.

### Verification Steps
1. Search restricted routes for any ad imports (`Select-String -Path app\sobre\page.tsx,app\contato\page.tsx,app\politica-*\page.tsx,app\termos-de-uso\page.tsx,app\divulgacao-de-afiliados\page.tsx,app\admin\page.tsx,app\buscar\page.tsx,app\not-found.tsx,app\error.tsx -Pattern "components/ads|AdSlot|AdBanner|AdInFeed|AdInArticle|AdSidebar"`).
2. Confirm `/ads.txt` emits no active fake `google.com,` line when unconfigured.
3. Confirm unconfigured live HTML contains no `pagead2.googlesyndication.com` or `adsbygoogle` on `/` or restricted pages.
4. Run `npm test` (`tests/adsense.test.ts`).

## 4. Relevant Files

- `lib/ads/config.ts`, `app/ads.txt/route.ts`
- `components/ads/AdSenseScript.tsx`, `components/ads/AdSlot.tsx`, `components/ads/AdBanner.tsx`, `components/ads/AdInFeed.tsx`, `components/ads/AdInArticle.tsx`, `components/ads/AdSidebar.tsx`
- `components/analytics/GoogleAnalytics.tsx`, `components/privacy/CookieConsentManager.tsx`
- `app/admin/page.tsx`, `.env.example`, `MONETIZATION.md`, `ADSENSE_READINESS.md`, `ENV_SETUP_GUIDE.md`
- `tests/adsense.test.ts`

## 5. Rules & Constraints

- **Never** invent Publisher IDs, Slot IDs, or active `ads.txt` entries.
- **Never** render mock/placeholder ads in production.
- **Never** incentivize clicks, disguise ads as purchase buttons, or generate artificial traffic.
- **Never** place ads on institutional pages, `/admin`, `/buscar`, `404`, or `error`.
- **Never** declare Google AdSense approval—approval depends exclusively on Google.

## 6. Validation Criteria

- `tests/adsense.test.ts` passes (`npm test`).
- Zero ad component imports found in restricted pages.
- Every ad container uses `#ad-container-*`, `"Publicidade"` label, reserved `min-h`, and safe buffer from affiliate buttons.
- Smoke check confirms no `adsbygoogle` / `pagead2` script leaks when disabled.

## 7. Usage Example

> "Durante o redesign dos rankings, adicione um espaço discreto antes da conclusão sem encostar nos botões de afiliados."

Agent reuses `ranking_bottom` (or proposes a new `AdSlotKey` if needed), verifies `my-8` separation and neutral framing away from `AffiliateButton` groups, checks restricted pages remain ad-free, and runs `tests/adsense.test.ts`.

## 8. Expected Output Format

1. **Slots added/changed** (`slotKey`, placement, wrapper ID, reserved `min-h`).
2. **Policy & separation check** (label, spacing vs. CTAs, restricted pages verified clean).
3. **Config & env impact** (`.env.example` / `app/admin/page.tsx` updated, zero fake IDs).
4. **Validation evidence** (`tests/adsense.test.ts`, grep, smoke check).
5. **External approval reminder** (state clearly if awaiting Google approval/IDs).
