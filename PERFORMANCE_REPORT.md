# PERFORMANCE_REPORT.md — Performance, Core Web Vitals e Segurança (Master 9.0)

> **Data**: 2026-12-26  
> **Nota de honestidade**: **não** declaramos pontuações numéricas de Lighthouse ou Core Web Vitals em campo sem medição real em URL pública/navegador não-sandboxed.

---

## 1. Otimizações Técnicas Implementadas e Verificadas

- **SSG agressivo**: **`305 / 305` páginas pré-renderizadas** em `15,4s` no `npm run build` (Next.js `16.5.3` / Turbopack), entregando HTML estático imediato e TTFB mínimo na CDN da Vercel.
- **Zero JS de anúncios sem consentimento/configuração**: auditoria real nos `283` HTMLs gerados confirmou **`0` scripts** `adsbygoogle`, `highperformanceformat` ou `effectivegatecpm` antes de consentimento explícito (`LGPD`) e configuração válida.
- **Proteção de CLS (meta ≤ 0,1)**: todo `AdSlot` reserva `minHeightClass` (`min-h-[100px] sm:min-h-[120px]` horizontal, `min-h-[250px]` sidebar) e `AdsterraUnit` aplica dimensões explícitas quando em formato Display.
- **Fontes e imagens**: `next/font/google` (`Space Grotesk`, `DM Sans`, `JetBrains Mono`) com self-hosting automático; `next.config.ts` habilita `avif`/`webp`.
- **Segurança (`next.config.ts` + `proxy.ts`)**:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-DNS-Prefetch-Control: on` *(novo)*
  - `Cross-Origin-Opener-Policy: same-origin-allow-popups` *(novo)*
  - `poweredByHeader: false`
  - `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api` via `proxy.ts`
  - `npm audit --omit=dev`: **`found 0 vulnerabilities`** (verificado em `2026-12-26`).

---

## 2. Como Medir em Produção (Após Deploy na Vercel)

1. Rodar **PageSpeed Insights / Lighthouse** (mobile e desktop) em:
   - `/`
   - `/casa-e-cozinha/melhores-air-fryers`
   - `/guias/como-escolher-air-fryer`
2. Metas de referência (percentil 75): **LCP ≤ 2,5s**, **INP ≤ 200ms**, **CLS ≤ 0,1**.
3. Repetir medição **após** ativar Adsterra (`NEXT_PUBLIC_ADSTERRA_ENABLED=true`) ou AdSense para garantir que nenhum script terceiro degrade LCP/CLS.
