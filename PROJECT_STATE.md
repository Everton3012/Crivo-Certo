# PROJECT_STATE.md — Estado Atual do Crivo Certo

> **Última atualização**: 2026-12-26 (sessão: **Master 9.0 — Finalização Pré-Lançamento** — motor publicitário unificado **Adsterra Display/Native + AdSense** com exclusividade mútua e gating LGPD, `/ads.txt` extensível IAB, **Bing `msvalidate.01`**, protocolo **IndexNow**, **64/64 testes**, **305/305 rotas SSG**, **888 JSON-LD com 0 erros**, **499/500 links ML `crivocerto`**, **500 produtos**, **54 guias**, **129 rankings**, **`0` vulnerabilidades em produção**)  
> **Nota**: este arquivo resume o estado conhecido, mas **não substitui** a verificação real no código, no Git e nos testes. Em caso de divergência, o código e os testes vencem.

---

## 1. Resumo do Projeto

- **Marca editorial**: **Crivo Certo** (ex-*Afiliados ML*), configurável via `NEXT_PUBLIC_SITE_NAME` em `lib/brand.ts`. Verificação jurídica oficial no INPI e disponibilidade no Registro.br ainda **pendentes** (`NS-007`).
- **Identidade visual vigente (`D-019` — Revista Noturna, Dark-First)**: **Modo Escuro como padrão** (`#111113` Carvão Quente, `#19191D` Card, `#232329` Elevado, `#2E2E36` Borda, `#F4F4F5` / `#A1A1AA` Texto, assinatura **Coral Brasa `#FF6B4A`**, Menta `#4ADE80`, Dourado `#FBBF24`) + alternador acessível `ThemeToggle` para **Modo Claro** (`#FAF9F7` / `#FFFFFF` / `#18181B` / `#D9482B`) com zero FOUC; fontes `Space Grotesk` + `DM Sans` + `JetBrains Mono`. Substituiu integralmente o visual claro azul (`D-017`).
- **Stack confirmada (`package.json`)**: Next.js `16.5.3` (App Router, Turbopack, `proxy.ts`), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, Zod `^4.6.7`, React Hook Form `^7.73.1`, Lucide React `^1.11.0`, `radix-ui` `^1.4.3`, ESLint `^9` (`eslint-config-next@16.5.3`), `shadcn` em `devDependencies`.
- **Modelo de receita**: exclusivamente programas de afiliados (Mercado Livre, Shopee, Amazon, Magalu em stand-by) + Google AdSense (sem campanhas pagas do Google Ads).
- **Persistência no MVP**: módulos TypeScript em `data/` validados por Zod e versionados no Git (sem banco ativo em runtime; blueprint SQL universal em `db/schema.sql` e contrato em `lib/storage/types.ts`).
- **Catálogo atual**: **18/18 departamentos ativos** (`0` `em_expansao`), **23 categorias ativas**, **27 subcategorias ativas**, **63 tipos de produto ativos configuráveis**, **500 produtos reais verificáveis** classificados em **7 dimensões** (100% cobertos em rankings publicados), 7/7 jornadas de necessidade ativas, **129 rankings publicados** (mínimo 4 por departamento; **9 guias e 21–35 listas distintas em cada um dos 6 temas editoriais**) + 1 em `rascunho`, **54 guias de compra**, **6 comparativos A vs B**, **33 páginas publicadas** nos formatos especiais (`6` `/comparar`, `6` `/para`, `5` `/orcamento`, `5` `/alternativas`, `5` `/analises`, `6` `/selecoes` — **168 listas/experiências** ao todo), explorador `/explorar`, 4 lojas cadastradas (Shopee `ativo: false` por padrão aguardando aprovação; Amazon e Magalu automáticas via env), mapa central `data/links-afiliados.ts` + planilha `data/affiliate-links-template.csv` (`1.500` ofertas) e 7 páginas institucionais/legais.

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
| Links reais de afiliados (`data/links-afiliados.ts`) | `QUASE COMPLETO (ML 499/500)` | **Mercado Livre**: etiqueta ativa **`crivocerto`** (`matt_word=crivocerto&matt_tool=83019503`); **46/46** antigos migrados + **453** novos = **`499/500` (99,8%)** `https://meli.la/...` únicos validados (`0` duplicatas, `0` inválidos). Apenas **`marinex-potes-hermeticos-vidro-kit`** em `REQUER REVISÃO` (busca oficial transparente). **Amazon** (`crivocerto06-20`) e **Magalu** (`magazinecrivocerto`): automáticos em todos os **500 produtos** via `.env.local`/Vercel. **Shopee**: oculta em stand-by (`ativo: false`). |
| Shopee Affiliate Open API / Amazon Creators API | `PENDENTE DE CREDENCIAIS` | Adaptadores prontos em `lib/affiliates/providers/`; aguardam credenciais reais |
| Google AdSense (8 slots + `/ads.txt`) | `PENDENTE DE APROVAÇÃO` | Travado em produção sem `NEXT_PUBLIC_ADSENSE_ENABLED=true` e IDs reais (`ca-pub-*` + slots) |
| QA visual em navegador real (`NS-003`) | `BLOQUEADO` | `DevToolsActivePort` ausente (`False`); validar visualmente em `npm run dev` ou Preview Deploy |
| Marca/domínio (`NS-007`) | `PENDENTE DE DADOS` | Verificação oficial no INPI e Registro.br pendente |
| Migração PostgreSQL (Supabase/Neon) | `NÃO IMPLEMENTADO` | Blueprint em `db/schema.sql` (com `intensidade_uso`) e contrato em `lib/storage/types.ts` (P2) |

---

## 4. Últimas Evidências de Testes e Validação

### Evidências atuais — Master 9.0 (Motor Publicitário + Bing + IndexNow + LGPD Gating, `2026-12-26`)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-26` |
| ESLint | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-26` |
| Testes automatizados (15 suítes) | `npm test` | **`64/64` pass (`0` fail — inclui `ads-engine.test.ts` e `indexnow.test.ts`)** | `2026-12-26` |
| Build produção (`Next.js 16.5.3`) | `npm run build` | **`EXIT 0` (`305/305` rotas estáticas/SSG em 15,4s)** | `2026-12-26` |
| Auditoria HTML/JSON-LD/SEO | `audit-master9.mjs` (`283` HTMLs) | **`888` JSON-LD (`0` erros, `0` preços/ratings falsos), `0` ad scripts sem consentimento, `283` URLs no sitemap** | `2026-12-26` |
| Smoke test produção | `smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0` (`54×200`, `9×404`, Cron `503`)** | `2026-12-26` |

### Evidências anteriores — Missão Master 6.0 (500 Produtos / 54 Guias / 129 Rankings / 121 Links ML `crivocerto`, `2026-12-26`)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-26` |
| ESLint | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-26` |
| Testes automatizados (13 suítes) | `npm test` | **`57/57` pass (`0` fail — inclui 500 produtos, 63 tipos, ≥ 3 rankings/dept, ≥ 9 guias e ≥ 9 listas nos 6 temas e CSV `1.500` linhas)** | `2026-12-26` |
| Auditoria de dependências | `npm audit --omit=dev` | **`found 0 vulnerabilities`** | `2026-12-26` |
| Exportação lote ML | `npm run affiliates:ml-export` | **`EXIT 0` (`379` URLs pendentes em 16 blocos)** | `2026-12-26` |
| Build produção (`Next.js 16.5.3`) | `npm run build` | **`EXIT 0` (`304/304` rotas estáticas/SSG em 14,2s)** | `2026-12-26` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0` (`54×200`, `9×404`, Cron `503`)** | `2026-12-26` |
| Sitemap / AdSense / Shopee HTML | Inspeção de `283` HTMLs + `sitemap.xml.body` | **`283` URLs, `draft/admin/api/buscar=false`, `adsbygoogle=0`, `0` botões Shopee em produtos** | `2026-12-26` |
| QA visual em navegador (5 viewports) | `320/390/768/1023/1440px` | **`PENDENTE` (servidor sandboxed Windows não acessível por Chrome externo — validar em `npm run dev` ou Preview Vercel)** | `2026-12-26` |

### Evidências anteriores — Expansão Universal v2 (211 Produtos / 111 Listas / 18 Departamentos Ativos, `2026-12-26`)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-26` |
| ESLint | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-26` |
| Testes automatizados (13 suítes) | `npm test` | **`56/56` pass (`0` fail — inclui ≥ 3 rankings nos 18 departamentos e CSV `633` linhas)** | `2026-12-26` |
| Exportação lote ML | `npm run affiliates:ml-export` | **`EXIT 0` (`165` URLs pendentes em 7 blocos)** | `2026-12-26` |
| Build produção (`Next.js 16.5.3`) | `npm run build` | **`EXIT 0` (`193/193` rotas estáticas/SSG)** | `2026-12-26` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0` (`54×200`, `9×404`, Cron `503`; `0` botões Shopee em produtos)** | `2026-12-26` |
| Links ML via Chrome Link Builder | `browser` subagent | **`BLOQUEADO` (aguarda clique "Allow/Permitir" em `chrome://inspect/#remote-debugging`)** | `2026-12-26` |

### Evidências anteriores — Rebranding Dark-First *Revista Noturna* (`D-019`, `2026-12-25`)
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

### 2026-12-26 — Missão Master 6.0: 500 Produtos, 54 Guias, 129 Rankings e Migração ML para `crivocerto` (`D-020`)
- **Escopo**: confirmada etiqueta ativa **`crivocerto`** (`matt_word=crivocerto&matt_tool=83019503`) no Link Builder oficial do Mercado Livre; migrados **46/46** links antigos e gerados **+75** novos (**`121/500`** ativos); adicionado modo `--all` em `scripts/affiliates-ml-export.ts`; expandidas `subcategorias` (`7 → 27`) e `tiposProduto` (`57 → 63`); adicionados **+289 produtos reais** (`211 → 500`, 100% cobertos em rankings publicados), **+46 guias** (`8 → 54`, 9 por tema nos 6 temas de `lib/editorial-themes.ts`), **+65 rankings publicados** (`64 → 129`, total **`168` listas/experiências**); `/guias` agrupado progressivamente por tema; CSV regenerado com **`1.500`** linhas; criados 5 novos relatórios (`LAUNCH_EXECUTION_TRACKER.md`, `CATALOG_EXPANSION_REPORT.md`, `AFFILIATE_LINK_MIGRATION.md`, `CONTENT_EXPANSION_REPORT.md`, `LAUNCH_READINESS_REPORT.md`).
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 57/57 pass`, `npm audit --omit=dev: 0 vulnerabilities`, `npm run build EXIT 0 (304/304)`, `smoke-test.ps1 FAILURES COUNT: 0`, `283` URLs no sitemap (`2026-12-26`).

### 2026-12-26 — Expansão Universal v2: 18/18 Departamentos Ativos, Mínimo 3 Listas em Cada, 211 Produtos e 111 Listas Publicadas (`NS-011`)
- **Escopo**: ativar todos os **15 departamentos restantes** (`18/18` ativos, `23` categorias ativas, `57` `TipoProduto` ativos, `7/7` jornadas ativas); adicionar **164 novos produtos reais verificáveis** (`data/produtos-expansao.ts`, `data/produtos-expansao-v2-a.ts`, `data/produtos-expansao-v2-b.ts` -> **211 produtos**), **164 classificações de 7 dimensões** (`data/classificacao-expansao*.ts`), **55 novos rankings publicados** (`data/rankings-expansao*.ts` -> **64 rankings**, garantindo mínimo 3 por departamento — Tecnologia: 8, Casa e Cozinha: 6, Games: 5, demais 15 departamentos: 3 cada) e **25 novas listas em formatos especiais/guias/duelos** (`data/experiencias-expansao.ts`, `data/guias.ts`, `data/comparativos.ts` -> **47 listas especiais**, totalizando **111 listas editoriais publicadas**); atualizar `ProductVisual`, `ProductRankingCard`, `SiteHeader`, `app/page.tsx`, `app/departamentos/page.tsx`, `app/categorias/page.tsx`, `lib/affiliates/batch-workflow.ts` (suporte a blocos single-line e multi-line), `data/links-afiliados.ts` (211 chaves preservando os 46 `meli.la` existentes) e `data/affiliate-links-template.csv` (`633` linhas); travar invariante de `>= 3` rankings por departamento em `tests/taxonomia.test.ts`.
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 56/56 pass`, `npm run build EXIT 0 (193/193)` (`2026-12-26`).
- **Pendência ativa**: gerar e importar os `165` links curtos oficiais pendentes do Mercado Livre assim que o usuário autorizar a depuração remota no Chrome (`chrome://inspect/#remote-debugging`).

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
