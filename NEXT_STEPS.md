# NEXT_STEPS.md — Próximos Passos Priorizados (Crivo Certo)

> **Próxima tarefa recomendada**: **`NS-005`** (colar seus links reais de afiliado em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts) seguindo [`AFFILIATE_LINK_MAP.md`](file:///c:/repositorios/afiliado-ml/AFFILIATE_LINK_MAP.md)), acompanhada da conferência visual no navegador (`NS-003`) e verificação INPI/Registro.br (`NS-007`) antes do deploy em produção na Vercel (`NS-008`).

---

### NS-012 — Rebranding Completo e Expansão Universal Crivo Certo 5.0 (`D-017`) + Commit & Sync
- **Prioridade**: P0
- **Status**: CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma.
- **Arquivos relevantes**: `MARKET_UX_RESEARCH.md`, `INFORMATION_ARCHITECTURE.md`, `BRAND_IDENTITY.md`, `DESIGN_SYSTEM.md`, `DECISIONS.md`, `lib/brand.ts`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`, `components/discovery/CatalogExplorer.tsx`, `data/taxonomia.ts`, `data/classificacao-produtos.ts`, `data/experiencias.ts`, `lib/discovery.ts`, `tests/taxonomia.test.ts`
- **Critérios de aceitação**:
  - [x] `D-014` formalmente substituída por `D-017` em `DECISIONS.md`.
  - [x] Nova identidade amigável/popular (`#2563EB` / `#16A34A` / `#FACC15` / `#F97360`, `Plus Jakarta Sans` + `Nunito Sans`) aplicada em 100% de `app/` e `components/` (`LEFTOVER_COUNT: 0`).
  - [x] Busca sempre visível com autocomplete em Desktop/Tablet/Mobile + nova Home + filtros com barra de chips ativos + 18 departamentos + 20 tipos de produto + `intensidadeUso` + Top 3 e Guia de Presentes.
  - [x] Gates verdes: `tsc EXIT 0`, `lint EXIT 0`, `npm test 51/51`, `npm run build 82/82`, `smoke-test.ps1 FAILURES COUNT: 0` (`2026-12-25`).
  - [x] Commit e sync com `origin/master` autorizados pelo usuário.

### NS-005 — Ativação de credenciais reais de afiliados (Amazon/Magalu/Shopee) e lote Mercado Livre
- **Prioridade**: P1
- **Status**: QUASE CONCLUÍDO (`ML 46/47` GRAVADOS; AMAZON & MAGALU PRONTOS PARA `.env`/VERCEL)
- **Dependências**: Contas aprovadas pelo proprietário (Mercado Livre, Amazon Associados e Parceiro Magalu já aprovados; Shopee Open API após aprovação).
- **Arquivos relevantes**: `AFFILIATE_LINK_MAP.md`, `ENV_SETUP_GUIDE.md`, `data/links-afiliados.ts`, `lib/affiliates/batch-workflow.ts`, `scripts/affiliates-*.ts`, `data/affiliate-links-template.csv`
- **Critérios de aceitação**:
  - [x] Automação oficial pronta (`D-018`): Amazon (`AMAZON_ASSOCIATE_TAG` + `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`), Magalu (`NEXT_PUBLIC_MAGALU_STORE_SLUG`), Shopee CLI (`npm run affiliates:sync-shopee`) e lote ML (`npm run affiliates:ml-export` / `npm run affiliates:ml-import` + `/admin`).
  - [x] **46/47 links curtos oficiais do Mercado Livre (`https://meli.la/...`)** gerados no Link Builder oficial (`moev56898`), validados e gravados em `data/links-afiliados.ts` (`motorola-moto-g54-5g` mantido em busca oficial por não haver anúncio novo elegível no ML).
  - [ ] Configurar as 3 variáveis de Amazon (`crivocerto06-20`) e Magalu (`magazinecrivocerto`) em `.env.local` e na Vercel (+ Redeploy).
  - [x] `auditarLinksAfiliados()` confirma `46` links diretos configurados e `0` links inválidos.

### NS-003 — QA visual real em navegador (`320px`, `390px`, `768px`, `1023px`, `1440px` — Dark + Light)
- **Prioridade**: P1
- **Status**: PENDENTE (aguardando conferência no navegador / Preview Deploy)
- **Dependências**: Abrir `npm run dev` no navegador ou Preview Deploy da Vercel.
- **Arquivos relevantes**: `VISUAL_QA_REPORT.md`, `REDESIGN_REPORT.md`
- **Critérios de aceitação**:
  - [ ] Conferência visual real da nova identidade **Revista Noturna (`D-019`)** em **Modo Escuro (padrão)** e **Modo Claro (via botão `ThemeToggle`)** nas 5 resoluções (Home, Ranking, Explorar, Departamentos, Comparativos, Guias, `/sobre`).
  - [ ] Confirmação visual de `scrollWidth <= innerWidth`, header mobile com busca persistente + `ThemeToggle`, dropdown de departamentos e separação AdSense/CTA.

### NS-007 — Verificação oficial da marca no INPI e domínio no Registro.br
- **Prioridade**: P1
- **Status**: PENDENTE DE DADOS (verificação externa)
- **Dependências**: Ação manual do proprietário em `gov.br/inpi` e `registro.br`.
- **Arquivos relevantes**: `BRAND_IDENTITY.md`, `DECISIONS.md`, `lib/brand.ts`
- **Critérios de aceitação**:
  - [ ] Confirmação de viabilidade de **Crivo Certo** (ou escolha de alternativa configurável em `NEXT_PUBLIC_SITE_NAME`).
  - [ ] Domínio registrado.

### NS-008 — Preparação e publicação na Vercel + Google Search Console
- **Prioridade**: P2
- **Status**: PENDENTE (exige envs reais e configuração do projeto na Vercel)
- **Dependências**: `NS-007`, envs reais (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_*`, `CRON_SECRET`).
- **Arquivos relevantes**: `VERCEL_DEPLOYMENT.md`, `ENV_SETUP_GUIDE.md`, `vercel.json`
- **Critérios de aceitação**:
  - [ ] Projeto conectado à Vercel com variáveis de ambiente configuradas **antes** do build de produção.
  - [ ] Domínio próprio com HTTPS, `/sitemap.xml` submetido no Search Console e Rich Results Test validado.

### NS-009 — Solicitação e ativação do Google AdSense
- **Prioridade**: P2
- **Status**: PENDENTE DE APROVAÇÃO
- **Dependências**: `NS-008` (site publicado com domínio próprio, HTTPS, e-mail de contato real e tráfego/conteúdo consolidado).
- **Arquivos relevantes**: `ADSENSE_READINESS.md`, `MONETIZATION.md`, `lib/ads/config.ts`, `app/ads.txt/route.ts`
- **Critérios de aceitação**:
  - [ ] Site aprovado oficialmente pelo Google AdSense.
  - [ ] `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` e Slot IDs reais configurados com `NEXT_PUBLIC_ADSENSE_ENABLED=true`.
  - [ ] `/ads.txt` validado com linha oficial `google.com, pub-...` e In-Page Auto Ads mantido desligado.

### NS-011 — Curadoria de Produtos Reais para Departamentos em Expansão
- **Prioridade**: P2
- **Status**: PENDENTE DE DADOS (CURADORIA EDITORIAL)
- **Dependências**: Priorizar após links reais (`NS-005`) e lançamento (`NS-008`).
- **Arquivos relevantes**: `CATALOG_EXPANSION.md`, `data/taxonomia.ts`, `data/produtos.ts`, `data/classificacao-produtos.ts`, `data/links-afiliados.ts`
- **Critérios de aceitação**:
  - [ ] Escolher próximos departamentos `em_expansao` (ex.: `escritorio-e-estudos`, `casa-decoracao-e-moveis`, `pets`, `ferramentas-e-construcao`) utilizando os 11 blueprints de `TipoProduto` já prontos.
  - [ ] Cadastrar apenas produtos reais com ficha técnica oficial verificada antes de promover `status: "ativo"`.

---

### Tarefas Concluídas Anteriormente (Referência)
- `NS-001` — Checkpoint Git inicial (`21fbdf6`) — **CONCLUÍDO**
- `NS-002` — Redesign anterior *Caderno Técnico* (`D-014`) — **SUBSTITUÍDO POR `D-017` (`NS-012`)**
- `NS-004` — 6 novos formatos editoriais (`D-015`) — **CONCLUÍDO**
- `NS-006` — Atualização de segurança `next@16.5.3` + `zod@4.6.7` (`0` vulnerabilidades) — **CONCLUÍDO**
- `NS-010` — Plataforma universal de descoberta (`D-016`, ampliada em `D-017`) — **CONCLUÍDO**
