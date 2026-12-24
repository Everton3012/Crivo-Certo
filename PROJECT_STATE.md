# PROJECT_STATE.md — Estado Atual do Crivo Certo

> **Última atualização**: 2026-12-24 (sessão: criação do ecossistema de Skills)  
> **Nota**: este arquivo resume o estado conhecido, mas **não substitui** a verificação real no código, no Git e nos testes. Em caso de divergência, o código e os testes vencem.

---

## 1. Resumo do Projeto

- **Marca editorial**: **Crivo Certo** (ex-*Afiliados ML*), configurável via `NEXT_PUBLIC_SITE_NAME` em `lib/brand.ts`. Verificação jurídica oficial no INPI e disponibilidade no Registro.br ainda **pendentes**.
- **Stack confirmada (`package.json`)**: Next.js `16.2.4` (App Router, Turbopack, `proxy.ts`), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, Zod `^4.3.6`, React Hook Form `^7.73.1`, Lucide React `^1.11.0`, `radix-ui` `^1.4.3`, ESLint `^9` (`eslint-config-next@16.2.4`), `shadcn` em `devDependencies`.
- **Modelo de receita**: exclusivamente programas de afiliados (Mercado Livre, Shopee, Amazon, Magalu em stand-by) + Google AdSense (sem campanhas pagas do Google Ads).
- **Persistência no MVP**: módulos TypeScript em `data/` validados por Zod e versionados no Git (sem banco ativo em runtime; blueprint SQL futuro em `db/schema.sql` e contrato em `lib/storage/types.ts`).
- **Catálogo atual (registrado na Missão 4.0)**: 8 categorias ativas, 47 produtos reais, 9 rankings publicados + 1 em `rascunho`, 5 guias de compra, 3 comparativos A vs B, 4 lojas cadastradas (Magalu `ativo: false`), 7 páginas institucionais/legais.

---

## 2. Funcionalidades Operacionais

| Área | Status | Referência principal |
| :--- | :--- | :--- |
| Rotas públicas SSG/SSR e rotas legadas preservadas | `TESTADO` | `app/`, `app/[categoria]/[slug]/page.tsx`, `app/buscar/page.tsx` |
| Marca configurável, `BrandLogo` SVG (5 variantes), ícones, manifest e OG | `TESTADO` | `lib/brand.ts`, `components/brand/BrandLogo.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/opengraph-image.tsx` |
| SEO técnico (metadata, canonical, sitemap, robots, JSON-LD XSS-safe, 404 real) | `TESTADO` | `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/robots.ts` |
| Segurança (`/admin` e `/api/cron/check-catalog` fail-closed, headers, `X-Robots-Tag`) | `TESTADO` | `lib/auth/session.ts`, `lib/auth/admin.ts`, `next.config.ts`, `proxy.ts`, `vercel.json` |
| Painel `/admin` (8 abas: provedores, links, CSV, rascunho de ranking, rankings, produtos, AdSense, SEO/env) | `IMPLEMENTADO` | `app/admin/page.tsx`, `components/admin/AdminDashboard.tsx` |
| Correções responsivas P0/P1 em código (busca tablet, `scroll-mt-32`, 44px, `SearchForm`, `ComparisonTable`, `FaqAccordion`, cookies compactos) | `IMPLEMENTADO` | `components/layout/SiteHeader.tsx`, `components/rankings/ComparisonTable.tsx`, `components/seo/FaqAccordion.tsx` |
| Consent Mode v2 + `CookieConsentManager` | `IMPLEMENTADO` | `components/analytics/GoogleAnalytics.tsx`, `components/privacy/CookieConsentManager.tsx` |
| Ecossistema de 15 Agent Skills + continuidade versionada | `TESTADO` | `.agents/skills/`, `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md` |

---

## 3. Funcionalidades Parciais ou Aguardando Configuração

| Área | Status | Detalhe |
| :--- | :--- | :--- |
| Links reais de afiliados (`data/produtos.ts`) | `PENDENTE DE DADOS` | `0/141` ofertas com `urlAfiliado` real; fallback transparente de busca oficial ativo |
| Shopee Affiliate Open API | `PENDENTE DE CREDENCIAIS` | Adaptador GraphQL SHA-256 pronto (`lib/affiliates/providers/shopee.ts`); aguarda `SHOPEE_APP_ID` / `SHOPEE_APP_SECRET` |
| Amazon Brasil (tag/ASIN + Creators API) | `PENDENTE DE CREDENCIAIS` | Tag/ASIN pronta; Creators API exige elegibilidade (10 vendas qualificadas em 30 dias) e chaves |
| Mercado Livre links de afiliados | `IMPLEMENTADO` (manual) | Não há API oficial pública de link afiliado; fluxo via portal oficial + CSV. OAuth comercial é opcional |
| Google AdSense (8 slots + `/ads.txt`) | `PENDENTE DE APROVAÇÃO` | Travado em produção sem `NEXT_PUBLIC_ADSENSE_ENABLED=true` e IDs reais (`ca-pub-*` + slots) |
| Google Search Console API e GA4 Data API v1 | `PENDENTE DE CREDENCIAIS` | Scaffold fail-closed em `lib/integrations/analytics/google-apis.ts` |
| APIs Pexels / Unsplash (somente banners editoriais) | `PENDENTE DE CREDENCIAIS` | Opcionais em `lib/integrations/media/editorial-images.ts` |
| Formatos editoriais além de `Ranking`, `GuiaCompra` e `Comparativo` (A vs B) | `NÃO IMPLEMENTADO` | Especificados em `.agents/skills/content-experiences/references/formats.md`; exigem ADR antes de modelar |
| Migração PostgreSQL (Supabase/Neon) | `NÃO IMPLEMENTADO` | Blueprint em `db/schema.sql` e contrato em `lib/storage/types.ts` (adiado para P2) |

---

## 4. Problemas Conhecidos e Riscos Abertos

1. **Trabalho não commitado no Git**: alterações da Missão 4.0 e desta sessão de Skills estão no working tree (nenhum commit ou push realizado).
2. **QA visual em navegador real nunca executado (`BLOQUEADO`)**: `DevToolsActivePort` ausente (`False`); nenhuma screenshot real em `320/390/768/1023/1440px` foi capturada até o momento.
3. **Qualidade visual abaixo da meta**: o usuário avaliou que o redesign da Missão 4.0 **não** atingiu o nível visual premium desejado (ver `D-013` e `NS-002`).
4. **Advisories em dependências (`npm audit --omit=dev`)**: registrados anteriormente para `next@16.2.4` (correção `16.5.3`) e `zod@4.3.6` (`<4.6.6`); nenhum upgrade executado sem autorização.
5. **0/141 ofertas com link afiliado real**: portal usa busca oficial transparente até o cadastro manual/CSV ou APIs.
6. **Marca e domínio**: verificação oficial INPI e disponibilidade no Registro.br ainda **pendentes**.
7. **Cobertura de formatos**: apenas 3 tipos de conteúdo modelados (`Ranking`, `GuiaCompra`, `Comparativo` A vs B).
8. **Avisos cosméticos do Node**: `MODULE_TYPELESS_PACKAGE_JSON` ao rodar `npm test` e `DEP0205` (`module.register()`) no build.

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

## 6. Registro de Sessões

### 2026-12-24 — Criação do ecossistema de Skills e continuidade
- **Escopo**: criar 10 novas Skills em `.agents/skills/`, script reutilizável de smoke test, referências (`templates.md`, `formats.md`), ajuste mínimo nas 5 Skills existentes (`D-012`), `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`, e atualizar `AGENTS.md`, `GEMINI.md`, `CLAUDE.md` e `README.md`. **Fora de escopo**: qualquer mudança em código de aplicação, CSS, dados, links, credenciais ou deploy.
- **Arquivos criados**: 10 novos `SKILL.md`, `project-continuity/references/templates.md`, `content-experiences/references/formats.md`, `quality-assurance/scripts/smoke-test.ps1`, `SKILLS_CATALOG.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`.
- **Arquivos modificados**: 5 `SKILL.md` existentes (ajuste mínimo `D-012`), `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `README.md`.
- **Decisões registradas**: `D-001` a `D-013` em `DECISIONS.md`.
- **Testes / evidências**: `SKILLS=15 FM_ERRORS=0`, `SEC_ERRORS=0`, `TEMP_HITS=0`, `APP_STATUS_DIFF=0`, `APP_DIFF_STAT_DIFF=0`, `tsc` `EXIT 0`, `lint` `EXIT 0`, `npm test` `34/34` pass (`2026-12-24`).
- **Pendências / bloqueios abertos**: `NS-001` (checkpoint Git aguardando autorização), `NS-002` (redesign premium), `NS-003` (QA visual bloqueado sem Chrome remote debugging), `NS-004` a `NS-009`.
