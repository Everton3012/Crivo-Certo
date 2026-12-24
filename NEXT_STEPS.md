# NEXT_STEPS.md — Próximos Passos Priorizados (Crivo Certo)

> **Próxima tarefa recomendada**: **`NS-005`** (colar seus links reais de afiliado em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts) seguindo [`AFFILIATE_LINK_MAP.md`](file:///c:/repositorios/afiliado-ml/AFFILIATE_LINK_MAP.md)), acompanhada de revisão visual no navegador (`NS-003`) e verificação INPI/Registro.br (`NS-007`) antes do commit e deploy na Vercel (`NS-008`).

---

### NS-001 — Checkpoint Git do trabalho acumulado (Missão 4.0 + Ecossistema de Skills)
- **Prioridade**: P0
- **Status**: CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma.
- **Skills recomendadas**: `project-continuity`
- **Arquivos relevantes**: histórico Git (`21fbdf6`).
- **Critérios de aceitação**:
  - [x] Commit criado pelo usuário (`21fbdf6 feat: Add Visual QA Report and enhance brand integration`).
  - [x] Nenhum segredo (`.env.local`) commitado.
  - [x] Working tree limpo antes de iniciar `NS-002`.
- **Notas / Evidências**: confirmado via `git log --oneline -3` e `git status --short` em `2026-12-24`.

### NS-002 — Redesign premium (3 direções visuais → escolha → Onda 1)
- **Prioridade**: P1
- **Status**: ONDA 1 IMPLEMENTADA E TESTADA EM GATES TÉCNICOS (QA VISUAL REAL EM `NS-003`)
- **Dependências**: Inspeção visual em navegador real (`NS-003`) para validação estética final.
- **Skills recomendadas**: `premium-product-design`, `design-system`, `frontend-design`, `responsive-design`, `conversion-design`, `quality-assurance`
- **Arquivos relevantes**: `PREMIUM_DESIGN_DIRECTIONS.md`, `DESIGN_SYSTEM.md`, `REDESIGN_REPORT.md`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/[categoria]/[slug]/page.tsx`, `app/guias/[slug]/page.tsx`, `app/comparativos/[slug]/page.tsx`, `components/layout/`, `components/search/SearchOverlay.tsx`, `components/products/ProductVisual.tsx`, `components/rankings/`, `components/comparativos/ComparisonMatrixAB.tsx`, `lib/rankings/spec-scales.ts`, `DECISIONS.md`
- **Critérios de aceitação**:
  - [x] Auditoria honesta dos problemas visuais atuais + pesquisa de referências reais + brief criativo (`PREMIUM_DESIGN_DIRECTIONS.md`, `2026-12-24`).
  - [x] 3 direções visuais distintas apresentadas antes de qualquer alteração em CSS/React (`PREMIUM_DESIGN_DIRECTIONS.md`, `2026-12-24`).
  - [x] Direção escolhida pelo usuário (Opção 4 — Síntese Recomendada) registrada como ADR `D-014` em `DECISIONS.md` (`2026-12-24`).
  - [x] Implementação da Onda 1 aprovada no checklist anti-"template de IA", em `tsc` (`EXIT 0`), `lint` (`EXIT 0`), `npm test` (`37/37`), `npm run build` (`56/56`) e `smoke-test.ps1` (`FAILURES COUNT: 0`, `2026-12-24`).
  - [ ] Confirmação visual em navegador real (`320/390/768/1023/1440px` — rastreada em `NS-003`).
- **Notas / Evidências**: zero `rounded-xl/2xl/full`, zero gradientes decorativos e zero sombras nos 9 arquivos principais; build e smoke test verdes em `2026-12-24`.

### NS-003 — QA visual real em navegador (`320px`, `390px`, `768px`, `1023px`, `1440px`)
- **Prioridade**: P1
- **Status**: BLOQUEADO
- **Dependências**: Chrome com remote debugging ativo (`chrome://inspect/#remote-debugging`, gerando `DevToolsActivePort`) **ou** Preview Deploy na Vercel.
- **Skills recomendadas**: `ui-ux-audit`, `quality-assurance`, `responsive-design`
- **Arquivos relevantes**: `VISUAL_QA_REPORT.md`, `PROJECT_STATE.md`
- **Critérios de aceitação**:
  - [ ] Capturas e inspeção real nas 5 resoluções para Home, Ranking, Guia, Comparativo, Busca, `/sobre` e `/admin`.
  - [ ] Confirmação de `scrollWidth <= innerWidth`, âncoras visíveis sob header sticky, gaveta tablet e separação AdSense/CTA.
  - [ ] `VISUAL_QA_REPORT.md` atualizado com evidências reais.
- **Notas / Evidências**: bloqueio atual confirmado (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` → `False`).

### NS-004 — Ampliação de formatos editoriais de conteúdo (Ondas 2 e 3)
- **Prioridade**: P1
- **Status**: CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma.
- **Skills recomendadas**: `content-experiences`, `seo-editorial`, `nextjs-architecture`, `quality-assurance`
- **Arquivos relevantes**: `DECISIONS.md` (`D-015`), `lib/validators/catalogo.ts`, `data/experiencias.ts`, `lib/catalogo.ts`, `lib/seo/jsonld.ts`, `components/comparativos/MultiComparisonMatrix.tsx`, `app/comparar/`, `app/para/`, `app/orcamento/`, `app/alternativas/`, `app/analises/`, `app/selecoes/`, `app/sitemap.ts`, `tests/experiencias.test.ts`
- **Critérios de aceitação**:
  - [x] Novo ADR (`D-015`) definiu os 6 formatos faltantes e seus prefixos sem colisão com `[categoria]`.
  - [x] Schemas Zod v4, helpers, 18 rotas estáticas/SSG (6 índices + 12 páginas publicadas), sitemap, busca, Mega-Painel e testes (`tests/experiencias.test.ts`) adicionados.
  - [x] Layouts visualmente distintos no sistema *Caderno Técnico* (`NEW_FORMAT_SMELL_HITS=0`) e zero dados fabricados (`43/43` testes, build `74/74`, smoke test `FAILURES COUNT: 0`).
- **Notas / Evidências**: concluído e validado em `2026-12-24`; todos os 10 formatos editoriais de `content-experiences` estão ativos.

### NS-005 — Cadastro de links reais de afiliados e credenciais de provedores
- **Prioridade**: P1
- **Status**: PENDENTE DE DADOS / CREDENCIAIS (INFRAESTRUTURA E MAPA PRONTOS)
- **Dependências**: Contas aprovadas pelo proprietário (Mercado Livre, Shopee, Amazon Associados).
- **Skills recomendadas**: `affiliate-integrations`, `vercel-operations`
- **Arquivos relevantes**: `AFFILIATE_LINK_MAP.md`, `data/links-afiliados.ts`, `data/affiliate-links-template.csv`, `data/produtos.ts`, `data/lojas.ts`, `.env.example`, `ENV_SETUP_GUIDE.md`
- **Critérios de aceitação**:
  - [x] Mapa central simplificado (`data/links-afiliados.ts`), planilha CSV modelo (`141` linhas validadas) e guia `AFFILIATE_LINK_MAP.md` entregues (`2026-12-24`).
  - [ ] Links reais colados em `data/links-afiliados.ts` (ou importados via CSV) com `statusLink: "afiliado_configurado"`.
  - [ ] `auditarLinksAfiliados()` confirma cobertura atualizada e zero links inválidos.
  - [ ] Credenciais opcionais (`AMAZON_ASSOCIATE_TAG`, `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`, `SHOPEE_APP_ID`/`SECRET`) configuradas em `.env.local` / Vercel sem expor segredos.
- **Notas / Evidências**: atualmente `0/141` ofertas possuem `urlAfiliado` real; basta colar os links no arquivo único `data/links-afiliados.ts` e rodar `npm test`.

### NS-006 — Atualização controlada de segurança (`next` e `zod`)
- **Prioridade**: P1
- **Status**: CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma.
- **Skills recomendadas**: `quality-assurance`, `vercel-operations`
- **Arquivos relevantes**: `package.json`, `package-lock.json`, `VERCEL_DEPLOYMENT.md`
- **Critérios de aceitação**:
  - [x] Upgrade controlado executado: `next` (`16.2.4` → `16.5.3`), `eslint-config-next` (`16.2.4` → `16.5.3`) e `zod` (`4.3.6` → `4.6.7`).
  - [x] `npm audit --omit=dev` (`found 0 vulnerabilities`), `tsc` (`EXIT 0`), `lint` (`EXIT 0`), `npm test` (`43/43`) e `npm run build` (`74/74`) executados com evidências (`2026-12-24`).
  - [x] Nenhum upgrade `--force` cego.
- **Notas / Evidências**: `found 0 vulnerabilities` confirmado em `2026-12-24` (além de trazer correções upstream do Turbopack no Next.js `16.5.3`).

### NS-007 — Verificação oficial da marca no INPI e domínio no Registro.br
- **Prioridade**: P1
- **Status**: PENDENTE DE DADOS (verificação externa)
- **Dependências**: Ação manual do proprietário em `gov.br/inpi` e `registro.br`.
- **Skills recomendadas**: `project-continuity`
- **Arquivos relevantes**: `BRAND_IDENTITY.md`, `DECISIONS.md`, `lib/brand.ts`
- **Critérios de aceitação**:
  - [ ] Confirmação de viabilidade de **Crivo Certo** (ou escolha de alternativa, ex.: *Norte da Compra* / *Garimpo Certo*).
  - [ ] `D-006` atualizado com o resultado e domínio registrado.
- **Notas / Evidências**: `Veredito Certo` já foi descartado por conflito direto (`vereditocerto.com.br`).

### NS-008 — Preparação e publicação na Vercel + Google Search Console
- **Prioridade**: P2
- **Status**: PENDENTE (exige autorização explícita)
- **Dependências**: `NS-001`, `NS-007`, envs reais (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_*`, `CRON_SECRET`).
- **Skills recomendadas**: `vercel-operations`, `seo-editorial`, `quality-assurance`
- **Arquivos relevantes**: `VERCEL_DEPLOYMENT.md`, `ENV_SETUP_GUIDE.md`, `vercel.json`
- **Critérios de aceitação**:
  - [ ] Preflight completo aprovado antes do deploy.
  - [ ] Domínio próprio com HTTPS, `/sitemap.xml` submetido no Search Console e Rich Results Test validado.
  - [ ] `NEXT_PUBLIC_SITE_URL` definida **antes** do build de produção.
- **Notas / Evidências**: nenhum deploy nem `git push` autorizado até o momento.

### NS-009 — Solicitação e ativação do Google AdSense
- **Prioridade**: P2
- **Status**: PENDENTE DE APROVAÇÃO
- **Dependências**: `NS-008` (site publicado com domínio próprio, HTTPS, e-mail de contato real e conteúdo consolidado).
- **Skills recomendadas**: `adsense-monetization`, `vercel-operations`
- **Arquivos relevantes**: `ADSENSE_READINESS.md`, `MONETIZATION.md`, `lib/ads/config.ts`, `app/ads.txt/route.ts`
- **Critérios de aceitação**:
  - [ ] Site aprovado oficialmente pelo Google AdSense.
  - [ ] `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` e Slot IDs reais configurados com `NEXT_PUBLIC_ADSENSE_ENABLED=true`.
  - [ ] `/ads.txt` validado com linha oficial `google.com, pub-...` e In-Page Auto Ads mantido desligado.
- **Notas / Evidências**: nunca declarar aprovação sem confirmação oficial do Google.

### NS-010 — Expansão Universal do Catálogo (Taxonomia Flexível, Níveis Contextuais e Atributos Dinâmicos)
- **Prioridade**: P1
- **Status**: CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma.
- **Skills recomendadas**: `nextjs-architecture`, `seo-editorial`, `content-experiences`, `affiliate-integrations`, `quality-assurance`
- **Arquivos relevantes**: `PRODUCT_TAXONOMY.md`, `PRODUCT_CLASSIFICATION.md`, `PRODUCT_ATTRIBUTES.md`, `CATALOG_EXPANSION.md`, `lib/validators/taxonomia.ts`, `data/taxonomia.ts`, `data/classificacao-produtos.ts`, `lib/discovery.ts`, `components/discovery/CatalogExplorer.tsx`, `app/explorar/page.tsx`, `app/departamentos/`, `db/schema.sql`, `tests/taxonomia.test.ts`
- **Critérios de aceitação**:
  - [x] Taxonomia hierárquica flexível com 13 departamentos (3 ativos + 10 `em_expansao` sem páginas vazias) e 14 tipos de produto.
  - [x] Classificação multidimensional (6 eixos) + níveis contextuais por tipo + atributos dinâmicos validados para todos os 47 produtos (`50/50` testes).
  - [x] Filtros dinâmicos sem opções vazias e comparação inteligente contextual em `/explorar` (`noindex, follow` quando filtrado).
  - [x] Blueprint PostgreSQL (`db/schema.sql`), CSV com colunas de taxonomia e aba *Taxonomia & Expansão* no `/admin` (`POST /api/admin/taxonomy-blueprint`) validados (`build 80/80`, `smoke-test FAILURES COUNT: 0`).
- **Notas / Evidências**: ADR `D-016` registrado e validado em `2026-12-24`.

### NS-011 — Curadoria de Produtos Reais para Departamentos em Expansão
- **Prioridade**: P2
- **Status**: PENDENTE DE DADOS (CURADORIA EDITORIAL)
- **Dependências**: `NS-010` concluído; priorizar após lançamento inicial (`NS-005` + `NS-008`).
- **Skills recomendadas**: `content-experiences`, `seo-editorial`, `affiliate-integrations`
- **Arquivos relevantes**: `CATALOG_EXPANSION.md`, `data/taxonomia.ts`, `data/produtos.ts`, `data/classificacao-produtos.ts`, `data/links-afiliados.ts`
- **Critérios de aceitação**:
  - [ ] Selecionar o primeiro departamento `em_expansao` (ex.: `escritorio-e-estudos` com `cadeira-ergonomica`, ou `ferramentas-e-construcao` com `furadeira-parafusadeira`).
  - [ ] Cadastrar fichas técnicas 100% oficiais, classificação multidimensional, links afiliados e conteúdo editorial revisado antes de promover `status: "ativo"`.
  - [ ] Revalidar `npm test` (`validarIntegridadeCatalogo` + `validarIntegridadeTaxonomia`) e `npm run build`.
- **Notas / Evidências**: 5 schemas blueprint já estão prontos em `data/taxonomia.ts` sem exigir edição de código.
