# REDESIGN_REPORT.md — Relatório de Rebranding Dark-First "Revista Noturna" (`D-019`)

> **Data**: `2026-12-25` · **Decisão**: ADR [`D-019`](file:///c:/repositorios/afiliado-ml/DECISIONS.md) (substitui oficialmente o visual claro azul `D-017`)  
> **Marca mantida**: **Crivo Certo** (já ativa na Amazon `crivocerto06-20`, Parceiro Magalu `magazinecrivocerto`, Mercado Livre `CrivoCerto` e GitHub `Everton3012/Crivo-Certo`)

---

## 1. Mudança de Direção (Dark Mode Padrão + Rebranding Autoral)

Baseado na pesquisa de 11 portais de comparação, recomendação e ofertas (RTINGS, The Verge, Versus.com, NanoReview, PCPartPicker, Canaltech, Tecnoblog, Adrenaline, Escolha Segura, Promobit/Pelando e Buscapé/Zoom), o visual claro anterior (`D-017`) foi substituído pela **Direção C — Revista Noturna (`D-019`)**:

| Aspecto | Antes (`D-017` — Claro Azul) | Agora (`D-019` — Revista Noturna Dark-First) |
| :--- | :--- | :--- |
| Tema padrão | Somente Modo Claro (`color-scheme: light`) | **Modo Escuro padrão** (`<html class="dark">` + zero FOUC) + **botão `ThemeToggle` (Sol/Lua)** para Modo Claro completo |
| Superfícies Dark | Não existia | Canvas `#111113` (Carvão Quente), Sutil `#16161A`, Card `#19191D`, Elevado `#232329`, Borda hairline `#2E2E36` |
| Superfícies Light (Toggle) | `#F8FAFC` / `#FFFFFF` | Papel Quente `#FAF9F7`, Sutil `#F2EFEA`, Card `#FFFFFF`, Borda `#E4E1DA` |
| Assinatura & Sinais | Azul SaaS `#2563EB` | **Coral Brasa `#FF6B4A`** (Dark, texto `#111113` ~6,9:1) / `#D9482B` (Light, texto `#FFFFFF` ~4,85:1), Menta `#4ADE80`, Dourado `#FBBF24` |
| Tipografia | `Plus Jakarta Sans` + `Nunito Sans` | **`Space Grotesk`** (display) + **`DM Sans`** (corpo) + **`JetBrains Mono`** (dados/specs `tabular-nums`) |
| Logotipo & Assets | Emblema azul arredondado | Emblema editorial Carvão + corte geométrico **Coral Brasa** + ponto **Dourado** (`BrandLogo`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `manifest.ts`) |
| Home | Hero centralizado sobre gradiente azul | **Hero assimétrico editorial** (7/5 cols) com busca em destaque + Destaque da Edição `#01–#03` + faixas tonais alternadas |
| Cobertura de tokens | Hexes claros fixos | **100% de `app/` e `components/` em tokens semânticos** (`LEFTOVER_COUNT: 0` de classes claras antigas) |

---

## 2. Preservação de Funcionalidades e Monetização

- **46/47 links curtos oficiais `https://meli.la/...`** preservados em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts).
- **Amazon (`crivocerto06-20`)** e **Magalu (`magazinecrivocerto`)** 100% automáticos via `.env.local` / Vercel; **Shopee** oculta em stand-by (`NEXT_PUBLIC_SHOPEE_ENABLED=false`).
- Todas as rotas legadas, 18 departamentos, 10 formatos editoriais, AdSense separado e rotulado (`"Publicidade"`), Consent Mode v2 (`afiliados_ml_consent_v1`), `/admin` fail-closed e SEO JSON-LD preservados integralmente.
