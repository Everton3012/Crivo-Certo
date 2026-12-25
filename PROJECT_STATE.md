# PROJECT_STATE.md — Estado Atual do Crivo Certo

> **Última atualização**: 2026-12-25 (sessão: **Rebranding Dark-First "Revista Noturna" (`D-019`)** — Modo Escuro padrão zero-FOUC, botão alternador Claro/Escuro, Carvão Quente `#111113` + Coral Brasa `#FF6B4A`, `Space Grotesk` + `DM Sans` + `JetBrains Mono`, novo logo e 100% de `app/`/`components/` em tokens semânticos)  
> **Nota**: este arquivo resume o estado conhecido, mas **não substitui** a verificação real no código, no Git e nos testes. Em caso de divergência, o código e os testes vencem.

---

## 1. Resumo do Projeto

- **Marca editorial**: **Crivo Certo** (ex-*Afiliados ML*), configurável via `NEXT_PUBLIC_SITE_NAME` em `lib/brand.ts`. Verificação jurídica oficial no INPI e disponibilidade no Registro.br ainda **pendentes** (`NS-007`).
- **Identidade visual vigente (`D-019` — Revista Noturna, Dark-First)**: **Modo Escuro como padrão** (`#111113` Carvão Quente, `#19191D` Card, `#232329` Elevado, `#2E2E36` Borda, `#F4F4F5` / `#A1A1AA` Texto, assinatura **Coral Brasa `#FF6B4A`**, Menta `#4ADE80`, Dourado `#FBBF24`) + alternador acessível `ThemeToggle` para **Modo Claro** (`#FAF9F7` / `#FFFFFF` / `#18181B` / `#D9482B`) com zero FOUC; fontes `Space Grotesk` + `DM Sans` + `JetBrains Mono`. Substituiu integralmente o visual claro azul (`D-017`).
- **Stack confirmada (`package.json`)**: Next.js `16.5.3` (App Router, Turbopack, `proxy.ts`), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, Zod `^4.6.7`, React Hook Form `^7.73.1`, Lucide React `^1.11.0`, `radix-ui` `^1.4.3`, ESLint `^9` (`eslint-config-next@16.5.3`), `shadcn` em `devDependencies`.
- **Modelo de receita**: exclusivamente programas de afiliados (Mercado Livre, Shopee, Amazon, Magalu em stand-by) + Google AdSense (sem campanhas pagas do Google Ads).
- **Persistência no MVP**: módulos TypeScript em `data/` validados por Zod e versionados no Git (sem banco ativo em runtime; blueprint SQL universal em `db/schema.sql` e contrato em `lib/storage/types.ts`).
- **Catálogo atual**: **18 departamentos modelados** (`3` ativos + `15` `em_expansao` fora do sitemap), **20 tipos de produto configuráveis** (`9` ativos + `11` blueprints cobrindo tech, cozinha, games, escritório, ferramentas, esportes, beleza, viagem, moda, colchão, bicicleta, pet, bebê e casa inteligente), **8 categorias ativas**, **47 produtos reais** classificados em **7 dimensões** (incluindo `intensidadeUso`), 7 jornadas de necessidade (`5` ativas + `2` em expansão), 9 rankings publicados + 1 em `rascunho`, 5 guias de compra, 3 comparativos A vs B, **14 páginas publicadas** nos formatos especiais (`/comparar`, `/para` incl. Top 3, `/orcamento`, `/alternativas`, `/analises`, `/selecoes` incl. Presentes), explorador `/explorar`, 4 lojas cadastradas (Magalu `ativo: false`), mapa central `data/links-afiliados.ts` + planilha `data/affiliate-links-template.csv` (141 ofertas) e 7 páginas institucionais/legais.

---

## 2. Funcionalidades Operacionais

| Área | Status | Referência principal |
| :--- | :--- | :--- |
| Rebranding & Design System Dark-First *Revista Noturna* (`D-019`) em 100% de `app/` e `components/` | `TESTADO` (`LEFTOVER_COUNT: 0`, Dark padrão + zero FOUC + toggle Claro + smoke; browser visual em `NS-003`) | `lib/brand.ts`, `app/globals.css`, `app/layout.tsx`, `components/theme/ThemeToggle.tsx`, `components/brand/BrandLogo.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/opengraph-image.tsx` |
| Navegação amigável + busca sempre visível com autocomplete (320px–1440px) + Nova Home | `TESTADO` | `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`, `components/search/SearchOverlay.tsx`, `components/search/SearchForm.tsx`, `app/page.tsx` |
| Taxonomia Universal Expandida (18 departamentos, 20 tipos de produto, 7 dimensões incl. `intensidadeUso`, filtros com chips ativos e comparador inteligente) | `TESTADO` | `lib/validators/taxonomia.ts`, `data/taxonomia.ts`, `data/classificacao-produtos.ts`, `lib/discovery.ts`, `components/discovery/CatalogExplorer.tsx`, `app/explorar/page.tsx`, `app/departamentos/`, `tests/taxonomia.test.ts` |
| 10 formatos editoriais + Top 3 e Guia de Presentes (todos em Crivo Certo 5.0) | `TESTADO` | `data/experiencias.ts`, `app/[categoria]/[slug]/page.tsx`, `app/guias/`, `app/comparativos/`, `app/comparar/`, `app/para/`, `app/orcamento/`, `app/alternativas/`, `app/analises/`, `app/selecoes/` |
| Rotas legadas preservadas (`/teclados/...`, `/mouses/...`, `/headsets/...`) | `TESTADO` | `data/rankings.ts`, `app/[categoria]/[slug]/page.tsx`, `tests/catalogo.test.ts` |
| SEO técnico (metadata, canonical, sitemap limpo, robots, JSON-LD XSS-safe, 404 real) | `TESTADO` | `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/robots.ts` |
| Segurança (`/admin` e `/api/cron/check-catalog` fail-closed, headers, `X-Robots-Tag`, `0` vulnerabilidades de produção) | `TESTADO` | `lib/auth/session.ts`, `lib/auth/admin.ts`, `next.config.ts`, `proxy.ts`, `vercel.json` |
| Painel `/admin` (9 abas incl. *Taxonomia & Expansão*) + Consent Mode v2 + `CookieConsentManager` | `IMPLEMENTADO` | `app/admin/page.tsx`, `components/admin/AdminDashboard.tsx`, `components/privacy/CookieConsentManager.tsx` |
| Mapa central de afiliados (`data/links-afiliados.ts`), fluxo em lote ML (`affiliates:ml-export` / `affiliates:ml-import` + `/admin`), sync oficial Shopee (`affiliates:sync-shopee`), Amazon tag automática e Magalu slug automático (`NEXT_PUBLIC_MAGALU_STORE_SLUG`) | `TESTADO` (aguarda links/chaves reais em `NS-005`) | `lib/affiliates/batch-workflow.ts`, `scripts/affiliates-*.ts`, `app/api/admin/providers/batch-ml/route.ts`, `data/links-afiliados.ts`, `AFFILIATE_LINK_MAP.md`, `tests/batch-affiliates.test.ts` |

---

## 3. Funcionalidades Parciais ou Aguardando Configuração Externa

| Área | Status | Detalhe |
| :--- | :--- | :--- |
| Links reais de afiliados (`data/links-afiliados.ts`) | `EM ANDAMENTO (ML 46/47)` | **Mercado Livre**: `46/47` (`98%`) com `https://meli.la/...` oficiais ativos (apenas `motorola-moto-g54-5g` em busca oficial por ausência de anúncio novo elegível no ML). **Amazon** (`crivocerto06-20`) e **Magalu** (`magazinecrivocerto`): 100% automáticos via `.env.local`/Vercel. **Shopee**: oculta em stand-by (`ativo: false` até `NEXT_PUBLIC_SHOPEE_ENABLED=true`) aguardando aprovação (`NS-005`). |
| Shopee Affiliate Open API / Amazon Creators API | `PENDENTE DE CREDENCIAIS` | Adaptadores prontos em `lib/affiliates/providers/`; aguardam credenciais reais |
| Google AdSense (8 slots + `/ads.txt`) | `PENDENTE DE APROVAÇÃO` | Travado em produção sem `NEXT_PUBLIC_ADSENSE_ENABLED=true` e IDs reais (`ca-pub-*` + slots) |
| QA visual em navegador real (`NS-003`) | `BLOQUEADO` | `DevToolsActivePort` ausente (`False`); validar visualmente em `npm run dev` ou Preview Deploy |
| Marca/domínio (`NS-007`) | `PENDENTE DE DADOS` | Verificação oficial no INPI e Registro.br pendente |
| Migração PostgreSQL (Supabase/Neon) | `NÃO IMPLEMENTADO` | Blueprint em `db/schema.sql` (com `intensidade_uso`) e contrato em `lib/storage/types.ts` (P2) |

---

## 4. Últimas Evidências de Testes e Validação

### Evidências atuais — Rebranding Dark-First *Revista Noturna* (`D-019`, `2026-12-25`)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| Auditoria de tokens antigos (`D-017`) | `Select-String` em `app/` e `components/` | **`0` classes legadas** (`1` matte intencional para foto externa em `ProductVisual`) | `2026-12-25` |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-25` |
| ESLint | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-25` |
| Testes automatizados (13 suítes) | `npm test` | **`56/56` pass (`0` fail)** | `2026-12-25` |
| Build produção (`Next.js 16.5.3`) | `npm run build` | **`EXIT 0` (`83/83` rotas + `Space Grotesk`/`DM Sans`/`JetBrains Mono`)** | `2026-12-25` |
| HTML Dark-First & Toggle | Inspeção `.next/server/app/index.html` | **`DARK_DEFAULT:True`, `ZERO_FOUC:True`, `THEME_TOGGLE:True`** | `2026-12-25` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0` (`47×200`, `11×404`, Cron `503`)** | `2026-12-25` |
| QA visual em navegador real | `320px/390px/768px/1023px/1440px` (Dark + Light) | **`PENDENTE` (`NS-003`)** | `2026-12-25` |

---

## 5. Registro de Sessões Recentes

### 2026-12-25 — Rebranding Dark-First "Revista Noturna" (`D-019`) + Retirada da Shopee (`34ce437`)
- **Escopo**: pesquisar 11 portais de comparação/recomendação dark-first (RTINGS, The Verge, Versus.com, NanoReview, PCPartPicker, Canaltech, Tecnoblog, Adrenaline, Escolha Segura, Promobit/Pelando, Buscapé/Zoom); registrar `D-019` (Direção C — *Revista Noturna*, mantendo **Crivo Certo**); implementar Modo Escuro padrão com zero-FOUC (`app/layout.tsx`, `app/globals.css`, `@custom-variant dark`), criar `components/theme/ThemeToggle.tsx` no cabeçalho desktop/mobile, renovar `BrandLogo` + `icon`/`apple-icon`/`opengraph-image`/`manifest` em Carvão `#111113` + Coral Brasa `#FF6B4A` + Dourado `#FBBF24`, redesenhar a Home assimétrica (`app/page.tsx`) e migrar 100% de `app/` e `components/` para tokens semânticos WCAG AA+ tanto no modo escuro quanto no claro; atualizar `BRAND_IDENTITY.md`, `DESIGN_SYSTEM.md`, `REDESIGN_REPORT.md`, `DECISIONS.md`, `PROJECT_STATE.md` e `NEXT_STEPS.md`.
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 56/56 pass`, `npm run build EXIT 0 (83/83)`, `DARK_DEFAULT/ZERO_FOUC/THEME_TOGGLE: True`, `smoke-test.ps1 FAILURES COUNT: 0` (`2026-12-25`).

### 2026-12-25 — Importação de 46/47 Links Oficiais Mercado Livre (`NS-005`)
- **Escopo**: gerados 46 links curtos oficiais (`https://meli.la/...`) diretamente pelo Link Builder oficial autenticado (`moev56898`, páginas de catálogo `/p/MLB...` de produtos novos elegíveis), importados via `npm run affiliates:ml-import` em `data/links-afiliados.ts` e validados por `tests/batch-affiliates.test.ts` (atualizado para validar dinamicamente pendentes + allowlist de links configurados). Apenas `motorola-moto-g54-5g` permaneceu em busca oficial por não haver anúncio novo elegível no programa ML; `samsung-galaxy-buds-fe` aponta para o sucessor oficial *Galaxy Buds3 FE (SM-R420)* e `mondial-c-08` para a *Coffee Cream C-08*.
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 55/55 pass`, `npm run build EXIT 0 (83/83)`, `smoke-test.ps1 FAILURES COUNT: 0 (47×200, 11×404, Cron 503)` (`2026-12-25`).

### 2026-12-25 — Automação Oficial Multilojas de Afiliados (`D-018`)
- **Escopo**: automatizar Amazon (`AMAZON_ASSOCIATE_TAG` + `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` com inlining client-side e divulgação obrigatória Amazon Brasil em `/divulgacao-de-afiliados`), automatizar Magalu (`NEXT_PUBLIC_MAGALU_STORE_SLUG` ativando `magalu` em `data/lojas.ts` e `data/produtos.ts` + vitrine `magazinevoce.com.br/<slug>/busca/...` + allowlist `maga.lu`), adicionar CLI oficial Shopee GraphQL (`npm run affiliates:sync-shopee`), adicionar fluxo oficial em lote para o Link Builder do Mercado Livre (`lib/affiliates/batch-workflow.ts`, `npm run affiliates:ml-export`, `npm run affiliates:ml-import`, `POST /api/admin/providers/batch-ml` e assistente no `/admin`), atualizar `.env.example`, `.gitignore`, `ENV_SETUP_GUIDE.md`, `AFFILIATE_LINK_MAP.md`, `DECISIONS.md` (`D-018`) e `NEXT_STEPS.md`, e adicionar `tests/batch-affiliates.test.ts` (4 novos testes).
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 55/55 pass`, `npm run build EXIT 0 (83/83)`, `smoke-test.ps1 FAILURES COUNT: 0 (47×200, 11×404, Cron 503)` (`2026-12-25`).
- **Pendências externas abertas**: preencher as 3 variáveis de Amazon e Magalu em `.env.local`/Vercel e importar o lote ML (`NS-005`), QA visual no navegador (`NS-003`), consulta INPI/Registro.br (`NS-007`), deploy Vercel (`NS-008`) e AdSense (`NS-009`).

### 2026-12-25 — Missão Master 5.0: Rebranding Completo e Expansão Universal (`D-017` / `NS-012`)
- **Escopo**: substituir completamente a direção *Caderno Técnico* (`D-014`) pelo novo sistema amigável, popular, colorido e intuitivo **Crivo Certo 5.0 (`D-017`)** em 100% de `app/` e `components/`; implementar barra de busca sempre visível com autocomplete em Desktop/Tablet/Mobile; redesenhar a Home e todos os templates; expandir taxonomia para **18 departamentos** (50 grupos consolidados: 3 ativos + 15 em expansão), **20 `TipoProduto`** (6 novos blueprints não-tech: `roupa-esportiva`, `colchao`, `bicicleta`, `acessorio-pet`, `cadeirinha-bebe`, `camera-seguranca-smart`), adicionar a 7ª dimensão `intensidadeUso` para todos os 47 produtos, barra de chips ativos em `/explorar`, 2 novas páginas publicadas (`/para/top-3-essenciais-para-rotina-diaria` e `/selecoes/presentes-uteis-para-casa-e-tecnologia`), atualizar `db/schema.sql`, testes, documentação (`MARKET_UX_RESEARCH.md`, `INFORMATION_ARCHITECTURE.md`, `BRAND_IDENTITY.md`, `DESIGN_SYSTEM.md`, `PRODUCT_TAXONOMY.md`, `PRODUCT_CLASSIFICATION.md`, `PRODUCT_ATTRIBUTES.md`, `CATALOG_EXPANSION.md`, `REDESIGN_REPORT.md`, `VISUAL_QA_REPORT.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, `DECISIONS.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`) e executar `commit` + `sync` autorizados pelo usuário.
- **Testes / evidências**: `LEFTOVER_COUNT: 0`, `tsc EXIT 0`, `lint EXIT 0`, `npm test 51/51 pass`, `npm run build EXIT 0 (82/82)`, `smoke-test.ps1 FAILURES COUNT: 0 (47×200, 11×404, Cron 503)` (`2026-12-25`).
- **Pendências externas abertas**: colar links reais de afiliado (`NS-005`), conferir visual no navegador (`NS-003`), consulta INPI/Registro.br (`NS-007`), deploy Vercel (`NS-008`), aprovação AdSense (`NS-009`) e curadoria de produtos reais para departamentos `em_expansao` (`NS-011`).

### 2026-12-24 — Expansão Universal (`D-016`), 6 Novos Formatos (`D-015`), Segurança (`NS-006`) e Ecossistema de Skills (`D-010`–`D-013`)
- Histórico consolidado em `DECISIONS.md` (`D-001` a `D-016`) e no histórico Git (`21fbdf6` → `c68361f`).
