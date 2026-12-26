# PRE_LAUNCH_AUDIT.md — Auditoria Pré-Lançamento (Master 9.0)

> **Data**: 2026-12-26  
> **Escopo**: monetização publicitária imediata + SEO técnico + indexação + privacidade + performance + segurança.  
> **Preservado sem alterações**: catálogo de **500 produtos reais**, **54 guias**, **129 rankings publicados** (+1 rascunho), **18/18 departamentos**, rebranding *Revista Noturna* (`D-019`) e **499/500** links oficiais do Mercado Livre (`crivocerto`).

---

## 1. Classificação de Problemas Encontrados e Resolvidos

| ID | Severidade | Problema Encontrado | Solução Implementada | Status |
| :--- | :---: | :--- | :--- | :---: |
| **ML-01** | **P0** | Dependência exclusiva do Google AdSense para receita display (bloqueia monetização no Dia 1 enquanto aguarda aprovação). | Criado motor unificado em [`lib/ads/engine.ts`](file:///c:/repositorios/afiliado-ml/lib/ads/engine.ts) com suporte a **Adsterra (somente Display & Native)** + **Google AdSense** em **exclusividade mútua estrita** (`NEXT_PUBLIC_AD_NETWORK`). Popunders, redirects e push ads bloqueados no código. | `PRONTO TECNICAMENTE` |
| **ML-02** | **P0** | `AdSenseScript` carregava script de publicidade sem checar consentimento explícito de publicidade do usuário (LGPD). | Extraído store compartilhado [`lib/privacy/consent.ts`](file:///c:/repositorios/afiliado-ml/lib/privacy/consent.ts) e bloqueados `AdSenseScript` e `AdSlot` (AdSense e Adsterra) até `consent.advertising === true`. | `TESTADO` |
| **ML-03** | **P1** | Alta densidade inicial de blocos de anúncio em Home (`home_mid` + `home_feed`) e Rankings (`ranking_top` + `ranking_infeed` + `ranking_bottom`). | Política conservadora de lançamento (`NEXT_PUBLIC_AD_DENSITY=launch`): **Home = 1**, **Categoria = 1**, **Ranking = 1 (após comparativo)**, **Guias = 1–2**. | `TESTADO` |
| **ML-04** | **P1** | `app/ads.txt/route.ts` suportava apenas linha do Google AdSense. | Adicionado `parseExtraAdsTxtLines()` em [`lib/ads/config.ts`](file:///c:/repositorios/afiliado-ml/lib/ads/config.ts) com validação IAB e deduplicação (`ADS_TXT_EXTRA_LINES`). | `TESTADO` |
| **ML-05** | **P1** | Ausência de verificação **Bing Webmaster Tools** (`msvalidate.01`) e do protocolo **IndexNow**. | Adicionado `getBingSiteVerification()` em [`app/layout.tsx`](file:///c:/repositorios/afiliado-ml/app/layout.tsx) e módulo completo IndexNow (`lib/seo/indexnow.ts`, `/indexnow-key.txt`, `/api/admin/indexnow`, `npm run seo:indexnow`). | `TESTADO` |
| **ML-06** | **P1** | `app/sitemap.ts` calculava `latestDate` apenas com datas de `rankings`, ignorando `guias` e `comparativos`. | Atualizado para considerar a maior data real entre rankings, guias e comparativos. | `TESTADO` |
| **ML-07** | **P1** | Textos LGPD citavam apenas Google AdSense na categoria "Publicidade". | Atualizados `CookieConsentManager`, `/politica-de-privacidade` e `/politica-de-cookies` para incluir Adsterra (Display/Native) e AdSense com total transparência. | `TESTADO` |
| **ML-08** | **P2** | Cabeçalhos `X-DNS-Prefetch-Control` e `Cross-Origin-Opener-Policy` ausentes. | Adicionados em [`next.config.ts`](file:///c:/repositorios/afiliado-ml/next.config.ts). | `TESTADO` |

---

## 2. Estados Claramente Separados

| Frente | Estado Real |
| :--- | :--- |
| Catálogo (500 produtos), Guias (54), Rankings (129), Rebranding (`D-019`), Links ML (`499/500`) | **PRONTO PARA PUBLICAÇÃO** |
| Motor publicitário (`Adsterra` + `AdSense`), LGPD gating, `/ads.txt`, Bing `msvalidate.01`, IndexNow | **PRONTO TECNICAMENTE / PRONTO PARA CONFIGURAÇÃO** |
| Adsterra (conta + aprovação de domínio + códigos Display/Native) | **PENDENTE DE APROVAÇÃO / CONFIGURAÇÃO** |
| Google AdSense (aprovação oficial + `ca-pub-*` + 8 slots) | **PENDENTE DE APROVAÇÃO EXTERNA** |
| Google Search Console / Bing Webmaster / `INDEXNOW_KEY` | **PRONTO PARA CONFIGURAÇÃO** (após deploy com domínio próprio) |
| Monetização display ativa | **INATIVA** (aguarda aprovação/env vars — monetização via afiliados ML `499/500` já pronta) |
