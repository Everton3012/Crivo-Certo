# PROJECT_STATE.md — Estado Atual do Crivo Certo

> **Última atualização**: 2026-12-24 (sessão: Expansão Universal do Catálogo `D-016` — Taxonomia 13 departamentos, níveis contextuais, atributos dinâmicos e `/explorar`)  
> **Nota**: este arquivo resume o estado conhecido, mas **não substitui** a verificação real no código, no Git e nos testes. Em caso de divergência, o código e os testes vencem.

---

## 1. Resumo do Projeto

- **Marca editorial**: **Crivo Certo** (ex-*Afiliados ML*), configurável via `NEXT_PUBLIC_SITE_NAME` em `lib/brand.ts`. Verificação jurídica oficial no INPI e disponibilidade no Registro.br ainda **pendentes**.
- **Stack confirmada (`package.json`)**: Next.js `16.5.3` (App Router, Turbopack, `proxy.ts`), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, Zod `^4.6.7`, React Hook Form `^7.73.1`, Lucide React `^1.11.0`, `radix-ui` `^1.4.3`, ESLint `^9` (`eslint-config-next@16.5.3`), `shadcn` em `devDependencies`.
- **Modelo de receita**: exclusivamente programas de afiliados (Mercado Livre, Shopee, Amazon, Magalu em stand-by) + Google AdSense (sem campanhas pagas do Google Ads).
- **Persistência no MVP**: módulos TypeScript em `data/` validados por Zod e versionados no Git (sem banco ativo em runtime; blueprint SQL universal para 100→50.000+ produtos em `db/schema.sql` e contrato em `lib/storage/types.ts`).
- **Catálogo atual**: **13 departamentos modelados** (`3` ativos + `10` `em_expansao` fora do sitemap), **14 tipos de produto configuráveis** (`9` ativos + `5` blueprints com níveis contextuais e atributos dinâmicos), 8 categorias ativas, 47 produtos reais classificados em 6 dimensões ortogonais (`data/classificacao-produtos.ts`), 7 jornadas de necessidade (`5` ativas + `2` em expansão), 9 rankings publicados + 1 em `rascunho`, 5 guias de compra, 3 comparativos A vs B, 12 páginas publicadas nos 6 novos formatos editoriais (`/comparar`, `/para`, `/orcamento`, `/alternativas`, `/analises`, `/selecoes`), explorador `/explorar`, 4 lojas cadastradas (Magalu `ativo: false`), mapa central `data/links-afiliados.ts` + planilha `data/affiliate-links-template.csv` (141 ofertas) e 7 páginas institucionais/legais.

---

## 2. Funcionalidades Operacionais

| Área | Status | Referência principal |
| :--- | :--- | :--- |
| Rotas públicas SSG/SSR e rotas legadas preservadas | `TESTADO` | `app/`, `app/[categoria]/[slug]/page.tsx`, `app/buscar/page.tsx` |
| Marca configurável, `BrandLogo` SVG (5 variantes), ícones, manifest e OG (alinhados ao *Caderno Técnico*) | `TESTADO` | `lib/brand.ts`, `components/brand/BrandLogo.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/opengraph-image.tsx` |
| Redesign Onda 1 (`D-014`): Design system (`Newsreader` + `IBM Plex Sans/Mono`), header `56px` + Mega-Painel *Explorar* + `SearchOverlay`, nova Home, Top 10 vs. Top 5 distintos, Guia e Comparação A vs B com diff + escalas factuais | `TESTADO` (gates técnicos + smoke; visual browser pendente `NS-003`) | `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/layout/SiteHeader.tsx`, `components/search/SearchOverlay.tsx`, `lib/rankings/spec-scales.ts`, `components/rankings/ComparisonTable.tsx`, `components/comparativos/ComparisonMatrixAB.tsx` |
| SEO técnico (metadata, canonical, sitemap, robots, JSON-LD XSS-safe, 404 real) | `TESTADO` | `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/robots.ts` |
| Segurança (`/admin` e `/api/cron/check-catalog` fail-closed, headers, `X-Robots-Tag`) | `TESTADO` | `lib/auth/session.ts`, `lib/auth/admin.ts`, `next.config.ts`, `proxy.ts`, `vercel.json` |
| Painel `/admin` (8 abas: provedores, links, CSV, rascunho de ranking, rankings, produtos, AdSense, SEO/env) | `IMPLEMENTADO` | `app/admin/page.tsx`, `components/admin/AdminDashboard.tsx` |
| Correções responsivas P0/P1 em código (busca tablet, `scroll-mt-32`, 44px, `SearchForm`, `ComparisonTable`, `FaqAccordion`, cookies compactos) | `IMPLEMENTADO` | `components/layout/SiteHeader.tsx`, `components/rankings/ComparisonTable.tsx`, `components/seo/FaqAccordion.tsx` |
| Consent Mode v2 + `CookieConsentManager` | `IMPLEMENTADO` | `components/analytics/GoogleAnalytics.tsx`, `components/privacy/CookieConsentManager.tsx` |
| Ecossistema de 15 Agent Skills + continuidade versionada | `TESTADO` | `.agents/skills/`, `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md` |
| 6 novos formatos editoriais (`D-015` / `NS-004` — 10 formatos completos) | `TESTADO` | `data/experiencias.ts`, `components/comparativos/MultiComparisonMatrix.tsx`, `app/comparar/`, `app/para/`, `app/orcamento/`, `app/alternativas/`, `app/analises/`, `app/selecoes/`, `tests/experiencias.test.ts` |
| Mapa central de afiliados + template CSV (`141` ofertas) + guia `AFFILIATE_LINK_MAP.md` | `TESTADO` (aguarda links reais em `NS-005`) | `data/links-afiliados.ts`, `data/affiliate-links-template.csv`, `AFFILIATE_LINK_MAP.md` |
| Dependências de produção atualizadas (`next@16.5.3`, `zod@4.6.7`, `0` vulnerabilidades) | `TESTADO` | `package.json`, `package-lock.json`, `VERCEL_DEPLOYMENT.md` |
| Plataforma Universal de Descoberta (`D-016` — 13 departamentos, 14 tipos de produto, 6 dimensões de classificação, atributos dinâmicos, `/explorar`, `/departamentos`, aba `/admin` Taxonomia & Expansão) | `TESTADO` | `lib/validators/taxonomia.ts`, `data/taxonomia.ts`, `data/classificacao-produtos.ts`, `lib/discovery.ts`, `components/discovery/CatalogExplorer.tsx`, `app/explorar/page.tsx`, `app/departamentos/`, `app/api/admin/taxonomy-blueprint/route.ts`, `tests/taxonomia.test.ts` |

---

## 3. Funcionalidades Parciais ou Aguardando Configuração

| Área | Status | Detalhe |
| :--- | :--- | :--- |
| Links reais de afiliados (`data/links-afiliados.ts` / `data/produtos.ts`) | `PENDENTE DE DADOS` | `0/141` ofertas com `urlAfiliado` real; mapa pronto para preenchimento em `data/links-afiliados.ts`, `data/affiliate-links-template.csv` e `AFFILIATE_LINK_MAP.md` |
| Shopee Affiliate Open API | `PENDENTE DE CREDENCIAIS` | Adaptador GraphQL SHA-256 pronto (`lib/affiliates/providers/shopee.ts`); aguarda `SHOPEE_APP_ID` / `SHOPEE_APP_SECRET` |
| Amazon Brasil (tag/ASIN + Creators API) | `PENDENTE DE CREDENCIAIS` | Tag/ASIN pronta; Creators API exige elegibilidade (10 vendas qualificadas em 30 dias) e chaves |
| Mercado Livre links de afiliados | `IMPLEMENTADO` (manual) | Não há API oficial pública de link afiliado; fluxo via portal oficial + CSV. OAuth comercial é opcional |
| Google AdSense (8 slots + `/ads.txt`) | `PENDENTE DE APROVAÇÃO` | Travado em produção sem `NEXT_PUBLIC_ADSENSE_ENABLED=true` e IDs reais (`ca-pub-*` + slots) |
| Google Search Console API e GA4 Data API v1 | `PENDENTE DE CREDENCIAIS` | Scaffold fail-closed em `lib/integrations/analytics/google-apis.ts` |
| APIs Pexels / Unsplash (somente banners editoriais) | `PENDENTE DE CREDENCIAIS` | Opcionais em `lib/integrations/media/editorial-images.ts` |
| Migração PostgreSQL (Supabase/Neon) | `NÃO IMPLEMENTADO` | Blueprint em `db/schema.sql` e contrato em `lib/storage/types.ts` (adiado para P2) |

---

## 4. Problemas Conhecidos e Riscos Abertos

1. **QA visual em navegador real (`BLOQUEADO` — `NS-003`)**: `DevToolsActivePort` ausente (`False`); todo o código passou nos gates técnicos e smoke test (`39/39` 200, `8/8` 404), mas aguarda inspeção visual real em `320/390/768/1023/1440px` no Chrome ou Preview Deploy.
2. **Trabalho acumulado (Onda 1 + NS-004 + NS-006 + Mapa de Afiliados) ainda não commitado no Git**: alterações permanecem no working tree (nenhum commit ou push automático executado sem autorização).
3. **0/141 ofertas com link afiliado real (`NS-005`)**: mapa pronto em `data/links-afiliados.ts` e `AFFILIATE_LINK_MAP.md`; aguarda preenchimento das URLs reais pelo proprietário.
4. **Marca e domínio (`NS-007`)**: verificação oficial INPI e disponibilidade no Registro.br ainda **pendentes**.
5. **Deploy Vercel e aprovação AdSense (`NS-008`, `NS-009`)**: aguardam autorização explícita, envs reais, domínio próprio e aprovação externa.
6. **Avisos cosméticos do Node**: `MODULE_TYPELESS_PACKAGE_JSON` ao rodar `npm test` e `DEP0205` (`module.register()`) no build.

---

## 5. Últimas Evidências de Testes e Validação

### Evidências herdadas da Missão 4.0 (antes desta sessão)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | `EXIT 0` | `2026-12-24` |
| ESLint | `npm run lint` | `EXIT 0` (0 erros, 0 warnings) | `2026-12-24` |
| Testes | `npm test` | `34/34` pass (9 suítes) | `2026-12-24` |
| Build produção | `npm run build` | `EXIT 0` (`56/56` páginas estáticas/SSG) | `2026-12-24` |
| Smoke test | `next start -p 3015` (rotas 200/404, Cron 503, payloads) | `27/27` 200, `2/2` 404, Cron `503`, `ads.txt` e `manifest` OK | `2026-12-24` |
| QA visual real | Chrome remote debugging | `BLOQUEADO` (`DevToolsActivePort` = `False`) | `2026-12-24` |

### Evidências desta sessão (Skills — sem alteração de app)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| Frontmatter YAML (15 Skills) | Script PowerShell em `.agents\skills\` | `SKILLS=15 FM_ERRORS=0` | `2026-12-24` |
| Seções `## 1.`–`## 8.` (10 novas) | `Select-String` em cada `SKILL.md` | `SEC_ERRORS=0` | `2026-12-24` |
| Referências de caminho (15 Skills + 2 refs) | `Test-Path` de `125` tokens | `122` válidos; `3` placeholders genéricos (2 ajustados em `nextjs-architecture` e `templates.md`; `SKILL.md` genérico em `project-continuity`) | `2026-12-24` |
| Informações temporárias nas 10 novas | `Select-String` (`34/34`, `56/56`, `0/141`, `47 produtos`, `2026-`) | `TEMP_HITS=0` | `2026-12-24` |
| Integridade da aplicação | `Compare-Object` em `git status` e `git diff --stat` (app/lib/data/tests/configs) | `APP_STATUS_DIFF=0 APP_DIFF_STAT_DIFF=0` | `2026-12-24` |
| TypeScript | `npx tsc --noEmit` | `EXIT 0` | `2026-12-24` |
| ESLint | `npm run lint` | `EXIT 0` (0 erros, 0 warnings) | `2026-12-24` |
| Testes | `npm test` | `34/34` pass (9 suítes; aviso cosmético `MODULE_TYPELESS_PACKAGE_JSON`) | `2026-12-24` |
| Descoberta automática Antigravity | Verificação das 15 pastas em `.agents/skills/` | `15` pastas prontas (descoberta automática das 10 novas ocorre na próxima sessão) | `2026-12-24` |

---

### Evidências desta sessão (NS-002 Onda 1 — Redesign *Caderno Técnico*)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-24` |
| ESLint | `npm run lint` | **`EXIT 0`** (0 erros, 0 warnings) | `2026-12-24` |
| Testes automatizados | `npm test` (10 suítes) | **`37/37` pass** (`+3` em `tests/spec-scales.test.ts`) | `2026-12-24` |
| Build produção | `npm run build` | **`EXIT 0` (`56/56` páginas estáticas/SSG)** | `2026-12-24` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0`** (`SMOKE_EXIT=0`) | `2026-12-24` |
| QA visual em navegador real | `DevToolsActivePort` | **`BLOQUEADO`** (`False`) | `2026-12-24` |

### Evidências desta sessão (NS-006 + NS-004 + Mapa de Afiliados)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| Auditoria de segurança (produção) | `npm audit --omit=dev` | **`EXIT 0` (`found 0 vulnerabilities`)** | `2026-12-24` |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-24` |
| ESLint | `npm run lint` | **`EXIT 0`** (0 erros, 0 warnings) | `2026-12-24` |
| Testes automatizados | `npm test` (11 suítes) | **`43/43` pass** (`+6` em `tests/experiencias.test.ts`) | `2026-12-24` |
| Build produção | `npm run build` (`Next.js 16.5.3`) | **`EXIT 0` (`74/74` páginas estáticas/SSG)** | `2026-12-24` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0`** (`39/39` 200, `8/8` 404, Cron `503`) | `2026-12-24` |
| Limpeza visual nos 6 novos formatos | Auditoria estática de classes nos 13 novos arquivos | **`NEW_FORMAT_SMELL_HITS=0`** | `2026-12-24` |
| QA visual em navegador real | `DevToolsActivePort` | **`BLOQUEADO`** (`False`) | `2026-12-24` |

### Evidências desta sessão (Expansão Universal do Catálogo `D-016`)
| Verificação | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-24` |
| ESLint | `npm run lint` | **`EXIT 0`** (0 erros, 0 warnings) | `2026-12-24` |
| Testes automatizados | `npm test` (12 suítes, inclui `tests/taxonomia.test.ts`) | **`50/50` pass** (`+7` novos testes de taxonomia/filtros/comparação/blueprint) | `2026-12-24` |
| Build produção | `npm run build` (`Next.js 16.5.3`) | **`EXIT 0` (`80/80` páginas estáticas/SSG)** | `2026-12-24` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0`** (`45/45` HTTP 200, `10/10` HTTP 404 incl. `/departamentos/automotivo`, Cron `503`) | `2026-12-24` |
| Limpeza visual (`D-014`) nos novos arquivos | Auditoria estática (`CatalogExplorer`, `/explorar`, `/departamentos`) | **`DISCOVERY_SMELL_HITS=0`** | `2026-12-24` |
| QA visual em navegador real | `DevToolsActivePort` | **`BLOQUEADO`** (`False`) | `2026-12-24` |

## 6. Registro de Sessões

### 2026-12-24 — Expansão Universal do Catálogo (`D-016` / `NS-010`)
- **Escopo**: transformar o Crivo Certo em plataforma universal extensível de descoberta de produtos sem refatoração constante e sem páginas vazias: taxonomia flexível (13 departamentos: 3 ativos + 10 `em_expansao`; 14 `TipoProduto`: 9 ativos + 5 blueprints), classificação multidimensional em 6 eixos ortogonais para todos os 47 produtos reais, níveis contextuais próprios por tipo, atributos dinâmicos tipados, motor de filtros sem opções vazias e comparador inteligente contextual (`lib/discovery.ts`), novas páginas `/explorar` (`noindex, follow` quando filtrada) e `/departamentos` + `/departamentos/[slug]` (SSG só para ativos; 404 real para `em_expansao`), blueprint PostgreSQL universal (`db/schema.sql`), `lib/storage/types.ts`, suporte opcional a taxonomia no CSV importer, aba *Taxonomia & Expansão* + API `/api/admin/taxonomy-blueprint` no `/admin`, auditoria no Cron diário e 4 novos documentos técnicos (`PRODUCT_TAXONOMY.md`, `PRODUCT_CLASSIFICATION.md`, `PRODUCT_ATTRIBUTES.md`, `CATALOG_EXPANSION.md`). **Fora de escopo**: exclusão de produtos, publicação em massa sem revisão, serviços pagos, commit/push ou deploy automático.
- **Arquivos criados**: `lib/validators/taxonomia.ts`, `data/taxonomia.ts`, `data/classificacao-produtos.ts`, `lib/discovery.ts`, `components/discovery/CatalogExplorer.tsx`, `app/explorar/page.tsx`, `app/departamentos/page.tsx`, `app/departamentos/[slug]/page.tsx`, `app/api/admin/taxonomy-blueprint/route.ts`, `tests/taxonomia.test.ts`, `PRODUCT_TAXONOMY.md`, `PRODUCT_CLASSIFICATION.md`, `PRODUCT_ATTRIBUTES.md`, `CATALOG_EXPANSION.md`.
- **Arquivos modificados**: `DECISIONS.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `SEO_STRATEGY.md`, `VERCEL_DEPLOYMENT.md`, `API_INTEGRATIONS.md`, `AFFILIATE_AUTOMATION.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, `VISUAL_QA_REPORT.md`, `db/schema.sql`, `lib/storage/types.ts`, `lib/affiliates/csv-importer.ts`, `app/sitemap.ts`, `app/page.tsx`, `app/admin/page.tsx`, `app/api/admin/revalidate/route.ts`, `app/api/cron/check-catalog/route.ts`, `components/layout/SiteHeader.tsx`, `components/admin/AdminDashboard.tsx`, `.agents/skills/quality-assurance/scripts/smoke-test.ps1`.
- **Decisões registradas**: `D-016` em `DECISIONS.md`.
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 50/50 pass`, `npm run build EXIT 0 (80/80)`, `smoke-test.ps1 FAILURES COUNT: 0 (45×200, 10×404, Cron 503)`, `DISCOVERY_SMELL_HITS=0` (`2026-12-24`).
- **Pendências / bloqueios abertos**: ações do proprietário — colar links afiliados (`NS-005`), QA visual no navegador (`NS-003`), INPI/Registro.br (`NS-007`), curadoria de produtos reais para departamentos `em_expansao` (`NS-011`), deploy Vercel (`NS-008`) e AdSense (`NS-009`).

### 2026-12-24 — NS-006 (Segurança) + NS-004 (Ondas 2 e 3: 6 Novos Formatos) + Mapa de Afiliados
- **Escopo**: (1) atualização controlada de segurança (`next@16.5.3`, `eslint-config-next@16.5.3`, `zod@4.6.7` + `npm audit fix` sem `--force` → `0` vulnerabilidades); (2) registro de `D-015` e implementação dos 6 formatos editoriais restantes (`/comparar`, `/para`, `/orcamento`, `/alternativas`, `/analises`, `/selecoes` — 12 páginas publicadas + 6 índices em *Caderno Técnico*), integrados em `lib/validators/catalogo.ts`, `lib/catalogo.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/layout.tsx`, `SiteHeader.tsx`, `app/page.tsx`, `app/buscar/page.tsx` e `app/api/admin/revalidate/route.ts`; (3) criação do mapa central de afiliados (`data/links-afiliados.ts`, integrado automaticamente a `data/produtos.ts` com validação de allowlist), template CSV (`data/affiliate-links-template.csv` com 141 linhas) e guia completo `AFFILIATE_LINK_MAP.md`. **Fora de escopo**: commit/push, deploy Vercel, cadastro de links reais ou aprovação externa.
- **Arquivos criados**: `data/experiencias.ts`, `data/links-afiliados.ts`, `data/affiliate-links-template.csv`, `AFFILIATE_LINK_MAP.md`, `components/comparativos/MultiComparisonMatrix.tsx`, `app/comparar/page.tsx`, `app/comparar/[slug]/page.tsx`, `app/para/page.tsx`, `app/para/[slug]/page.tsx`, `app/orcamento/page.tsx`, `app/orcamento/[slug]/page.tsx`, `app/alternativas/page.tsx`, `app/alternativas/[slug]/page.tsx`, `app/analises/page.tsx`, `app/analises/[slug]/page.tsx`, `app/selecoes/page.tsx`, `app/selecoes/[slug]/page.tsx`, `tests/experiencias.test.ts`.
- **Arquivos modificados**: `package.json`, `package-lock.json`, `lib/validators/catalogo.ts`, `lib/catalogo.ts`, `lib/seo/jsonld.ts`, `data/produtos.ts`, `app/sitemap.ts`, `app/layout.tsx`, `app/page.tsx`, `app/buscar/page.tsx`, `app/api/admin/revalidate/route.ts`, `components/layout/SiteHeader.tsx`, `components/search/SearchOverlay.tsx`, `.agents/skills/quality-assurance/scripts/smoke-test.ps1`, `DECISIONS.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `VERCEL_DEPLOYMENT.md`, `SEO_STRATEGY.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, `VISUAL_QA_REPORT.md`.
- **Decisões registradas**: `D-015` em `DECISIONS.md`.
- **Testes / evidências**: `npm audit --omit=dev` (`0 vulnerabilities`), `tsc EXIT 0`, `lint EXIT 0`, `npm test 43/43 pass`, `npm run build EXIT 0 (74/74)`, `smoke-test.ps1 FAILURES COUNT: 0 (39×200, 8×404, Cron 503)` (`2026-12-24`).
- **Pendências / bloqueios abertos**: ações exclusivamente externas/do proprietário — preencher `data/links-afiliados.ts` (`NS-005`), conferir visual no navegador (`NS-003`), consultar INPI/Registro.br (`NS-007`), autorizar commit/deploy Vercel (`NS-008`) e solicitar Google AdSense (`NS-009`).

### 2026-12-24 — NS-002 (Onda 1): Redesign *Caderno Técnico* (`D-014`)
- **Escopo**: registrar `D-014` (Síntese Recomendada aprovada) e implementar a Onda 1 completa: novo design system (`Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`, `#F7F5F0` / `#111111` / `#A63429`), header de 1 faixa (`56px`) + Mega-Painel *Explorar* + `SearchOverlay`, nova Home assimétrica + descoberta por necessidade, templates distintos para Top 10 e Top 5, Prancheta Técnica (`ProductVisual`), matriz comparativa interativa (`ComparisonTable` + `lib/rankings/spec-scales.ts`), novo Guia de Compra e novo Comparativo A vs B (`ComparisonMatrixAB`). **Fora de escopo**: formatos das Ondas 2 e 3, alterações em dados/APIs/auth ou deploy.
- **Arquivos criados**: `components/search/SearchOverlay.tsx`, `components/comparativos/ComparisonMatrixAB.tsx`, `lib/rankings/spec-scales.ts`, `tests/spec-scales.test.ts`.
- **Arquivos modificados**: `DECISIONS.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, `DESIGN_SYSTEM.md`, `REDESIGN_REPORT.md`, `VISUAL_QA_REPORT.md`, `lib/brand.ts`, `data/lojas.ts`, `app/globals.css`, `app/layout.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/opengraph-image.tsx`, `app/page.tsx`, `app/[categoria]/page.tsx`, `app/[categoria]/[slug]/page.tsx`, `app/guias/page.tsx`, `app/guias/[slug]/page.tsx`, `app/comparativos/page.tsx`, `app/comparativos/[slug]/page.tsx`, `app/rankings/page.tsx`, `app/categorias/page.tsx`, `app/buscar/page.tsx`, `components/brand/BrandLogo.tsx`, `components/ui/button.tsx`, `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`, `components/search/SearchForm.tsx`, `components/affiliates/AffiliateButton.tsx`, `components/affiliates/AffiliateDisclosureBanner.tsx`, `components/ads/AdSlot.tsx`, `components/ads/AdSidebar.tsx`, `components/seo/Breadcrumbs.tsx`, `components/seo/FaqAccordion.tsx`, `components/privacy/CookieConsentManager.tsx`, `components/products/ProductVisual.tsx`, `components/rankings/RankingCard.tsx`, `components/rankings/ComparisonTable.tsx`, `components/rankings/ProductRankingCard.tsx`.
- **Decisões registradas**: `D-014` em `DECISIONS.md` (substituindo `D-013`).
- **Testes / evidências**: `tsc EXIT 0`, `lint EXIT 0`, `npm test 37/37 pass`, `npm run build EXIT 0 (56/56)`, `smoke-test.ps1 FAILURES COUNT: 0` (`2026-12-24`).
- **Pendências / bloqueios abertos**: QA visual em Chrome real (`NS-003`), commit Git após revisão do usuário, Onda 2 (`NS-004`), links reais (`NS-005`), advisories `next`/`zod` (`NS-006`), INPI (`NS-007`).

### 2026-12-24 — NS-002 (Etapa 1): Direção criativa e `PREMIUM_DESIGN_DIRECTIONS.md`
- **Escopo**: auditoria visual quantitativa no código real (`app/`, `components/`), pesquisa de referências internacionais e brasileiras (*Monocle*, *Kinfolk*, *Cereal*, *Dezeen*, *The Strategist*, *Thingtesting*, *Gear Patrol*, *Uncrate*, *The Verge*, *RTINGS*, *Versus*, *GSMArena*, *Prisjakt*, *Nexo Jornal*, *Gama Revista*), desenvolvimento de **3 direções criativas distintas** (*Caderno Técnico*, *Vitrine Editorial*, *Bancada de Decisão*), nova arquitetura de navegação em 1 linha + painel Explorar e estratégia para os 10 formatos editoriais. **Zero alterações em código, CSS, componentes ou banco de dados.**
- **Arquivos criados**: `PREMIUM_DESIGN_DIRECTIONS.md`.
- **Arquivos modificados**: `PROJECT_STATE.md`, `NEXT_STEPS.md`.
- **Decisões registradas**: nenhuma nova ADR ainda (aguarda escolha do usuário para gravar `D-014`).
- **Verificações executadas**:
  - Confirmação de commit prévio do usuário (`21fbdf6`), encerrando `NS-001`.
  - Checagem de disponibilidade real das fontes propostas em `node_modules/next/dist/compiled/@next/font/dist/google/index.d.ts` (todas `True`).
  - `Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` → `False`.
  - `git status --short` confirmando zero arquivos de aplicação alterados.
- **Pendências / bloqueios abertos**: aguarda escolha da direção visual pelo usuário em `NS-002` antes de iniciar implementação.

### 2026-12-24 — Criação do ecossistema de Skills e continuidade
- **Escopo**: criar 10 novas Skills em `.agents/skills/`, script reutilizável de smoke test, referências (`templates.md`, `formats.md`), ajuste mínimo nas 5 Skills existentes (`D-012`), `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`, e atualizar `AGENTS.md`, `GEMINI.md`, `CLAUDE.md` e `README.md`. **Fora de escopo**: qualquer mudança em código de aplicação, CSS, dados, links, credenciais ou deploy.
- **Arquivos criados**: 10 novos `SKILL.md`, `project-continuity/references/templates.md`, `content-experiences/references/formats.md`, `quality-assurance/scripts/smoke-test.ps1`, `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`.
- **Arquivos modificados**: 5 `SKILL.md` existentes (ajuste mínimo `D-012`), `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `README.md`.
- **Decisões registradas**: `D-001` a `D-013` em `DECISIONS.md`.
- **Testes / evidências**: `SKILLS=15 FM_ERRORS=0`, `SEC_ERRORS=0`, `TEMP_HITS=0`, `APP_STATUS_DIFF=0`, `APP_DIFF_STAT_DIFF=0`, `tsc` `EXIT 0`, `lint` `EXIT 0`, `npm test` `34/34` pass (`2026-12-24`).
- **Pendências / bloqueios abertos**: `NS-001` (checkpoint Git aguardando autorização), `NS-002` (redesign premium), `NS-003` (QA visual bloqueado sem Chrome remote debugging), `NS-004` a `NS-009`.
