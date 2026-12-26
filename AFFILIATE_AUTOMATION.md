# AFFILIATE_AUTOMATION.md — Arquitetura de Automação de Afiliados

Este documento descreve a arquitetura modular implementada em `lib/affiliates/` e `lib/rankings/`, diferenciando claramente o que é **oficial e automático**, o que é **semiautomático/manual** e o que **aguarda credenciais ou elegibilidade externa**.

---

## 1. Realidade Oficial de Cada Programa no Brasil

| Programa | API Oficial de Afiliados? | Geração de Links | Busca de Produtos | Status no Código |
| :--- | :--- | :--- | :--- | :--- |
| **Mercado Livre** | **Não** (apenas portal web oficial) | Manual em `mercadolivre.com.br/afiliados` (`meli.la` / `/sec/`) | API comercial OAuth (`api.mercadolibre.com`, sujeita a `PolicyAgent`/403) | `IMPLEMENTADO` (`MercadoLivreProvider`) · `PENDENTE DE CREDENCIAIS` (OAuth opcional) |
| **Shopee Brasil** | **Sim** (GraphQL Open API) | Automática via mutação `generateShortLink` | Automática via query `productOfferV2` | `IMPLEMENTADO` (`ShopeeProvider`) · `PENDENTE DE CREDENCIAIS` (`SHOPEE_APP_ID` + `SHOPEE_APP_SECRET`) |
| **Amazon Brasil** | **Sim** (**Creators API**, sucessora da PA-API 5.0) | Tag oficial `?tag=` por ASIN (e links SiteStripe `amzn.to`) | Creators API exige **10 vendas qualificadas nos últimos 30 dias** | `IMPLEMENTADO` (`AmazonProvider` tag/ASIN) · `PENDENTE DE CREDENCIAIS` (Creators API aguarda elegibilidade) |
| **Magazine Luiza** | Não no MVP | Manual via Parceiro Magalu (`magazinevoce.com.br`) | Não habilitada | `IMPLEMENTADO` em stand-by (`MagaluProvider`, `ativo: false`) |

> **Compromisso de conformidade**: não utilizamos scraping proibido, engenharia reversa, APIs privadas ou parâmetros de rastreio não documentados.

---

## 2. Arquitetura de Adaptadores (`lib/affiliates/providers/`)

Todos os provedores implementam a interface `AffiliateProvider` ([types.ts](file:///c:/repositorios/afiliado-ml/lib/affiliates/providers/types.ts)):
- `getConfigStatus(env?)` — audita variáveis presentes/ausentes sem expor segredos.
- `validateAffiliateUrl(url)` — valida protocolo `https://`, ausência de credenciais embutidas e allowlist de domínios preservando parâmetros de tracking.
- `buildOfficialSearchUrl(termoBusca, env?)` — gera fallback transparente de busca oficial na loja.
- `searchProducts(query, limit, env?)` — consulta API oficial somente quando credenciais existem.
- `generateAffiliateLink(originUrl, options?)` — gera link oficial quando suportado ou informa `manual_required` / `pending_credentials`.

### Detalhe Shopee Open API (`shopee.ts`)
- Endpoint oficial: `https://open-api.affiliate.shopee.com.br/graphql`
- Assinatura SHA-256 testada em `tests/providers.test.ts`:
  ```text
  Authorization: SHA256 Credential={AppId}, Timestamp={Timestamp}, Signature={SHA256(AppId + Timestamp + Payload + Secret)}
  ```

### Detalhe Amazon Brasil (`amazon.ts`)
- Extrai ASIN (`/dp/{ASIN}` ou `/gp/product/{ASIN}`) e aplica `?tag={AMAZON_ASSOCIATE_TAG}` sem cloaking.
- Preserva links curtos oficiais `amzn.to`.

---

## 3. Gerenciador Centralizado de Links (`lib/affiliates/link-manager.ts`)

- `listarLinksAfiliados(filtro?)` lista todas as ofertas (**`1.500`** no catálogo base atual: `500 × 3`, além da oferta dinâmica Magalu quando configurada) com produto, ranking, loja, status, tipo resolvido (`afiliado_direto` vs `busca_oficial`), validade e data de verificação.
- `auditarLinksAfiliados()` calcula cobertura percentual por loja e sinaliza links inválidos.
- **Migração ML (`D-020`, `2026-12-26`)**: `gerarLoteMigracaoLoja()` / `npm run affiliates:ml-export -- --all` exporta todos os produtos para migração segura de etiqueta sem apagar links antigos. **`121/500`** links curtos oficiais `meli.la/...` já estão ativos sob a etiqueta **`crivocerto`** (`46` migrados + `75` novos); **`379` pendentes** prontos em `data/ml-lote-pendentes.txt` (16 blocos). Detalhes em [`AFFILIATE_LINK_MIGRATION.md`](file:///c:/repositorios/afiliado-ml/AFFILIATE_LINK_MIGRATION.md).
- Integrado na aba **Gerenciador de Links** de `/admin`.

---

## 4. Importação em Massa via CSV e Expansão de Taxonomia (`lib/affiliates/csv-importer.ts`)

- Parser RFC-4180 sem dependências externas (aceita `,` e `;`, compatível com Excel brasileiro e células entre aspas).
- Valida cada linha com Zod, com a allowlist do provedor correspondente **e com as colunas opcionais de taxonomia universal** (`departamentoSlug`, `tipoProdutoSlug`, `nivelContextualSlug` — bloqueando níveis que não pertençam à escala do tipo informado).
- Detecta duplicações `(produtoId, lojaId)`, identifica campos faltantes e **nunca** publica automaticamente (`statusPublicacao: "rascunho"`).
- Planilha modelo completa (141 linhas) em [`data/affiliate-links-template.csv`](file:///c:/repositorios/afiliado-ml/data/affiliate-links-template.csv), mapa simplificado em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts) e guia operacional em [`AFFILIATE_LINK_MAP.md`](file:///c:/repositorios/afiliado-ml/AFFILIATE_LINK_MAP.md).
- Disponível em `/admin` → **Importação CSV** e via `POST /api/admin/import-csv` (autenticado). Novos tipos de produto são validados em `/admin` → **Taxonomia & Expansão** (`POST /api/admin/taxonomy-blueprint`).

---

## 5. Construtor Semiautomático de Rankings (`lib/rankings/draft-builder.ts`)

Fluxo de 9 etapas integrado em `/admin` → **Construtor de Ranking** e `POST /api/admin/ranking-draft`:
1. Selecionar categoria.
2. Selecionar produtos existentes em `data/produtos.ts`.
3. Definir ordem das posições.
4. Informar critérios de seleção (mín. 3).
5. Gerar estrutura editorial completa em `status: "rascunho"` com nota metodológica honesta.
6. Associar/checar cobertura de links afiliados.
7. Revisar informações manualmente (zero testes/preços/avaliações inventadas).
8. Validar checklist SEO automático (título, meta description, palavra-chave, mínimo de itens, links).
9. Commitar em `data/rankings.ts` e publicar após revisão humana.

---

## 6. Automação de Atualizações (`vercel.json` + Cron + Revalidação)

- **`vercel.json`**: agenda execução diária única (`0 6 * * *`) em `GET /api/cron/check-catalog`.
- **Segurança fail-closed**: exige `Authorization: Bearer ${CRON_SECRET}` (mín. 16 chars) comparado via `timingSafeEqual` (HTTP 503 sem `CRON_SECRET`, HTTP 401 com token inválido).
- **Escopo seguro**: executa `validarIntegridadeCatalogo()`, `validarIntegridadeTaxonomia()`, `auditarLinksAfiliados()` e `getProvidersStatusReport()` — sem scraping nem chamadas excessivas.
- **Revalidação on-demand**: `POST /api/admin/revalidate` (autenticado) aciona `revalidatePath()` apenas em rotas públicas da allowlist (incluindo `/explorar` e `/departamentos`).

---

## 7. Integração com a Camada Modular de APIs (`lib/integrations/`)

Na Missão Master 4.0, os adaptadores de afiliados passaram a ser consolidados junto ao Google AdSense, Google Search Console API, GA4 Data API v1 e APIs opcionais de mídia editorial em [`lib/integrations/registry.ts`](file:///c:/repositorios/afiliado-ml/lib/integrations/registry.ts) — exibidos diretamente na aba **Visão Geral & Provedores** do painel `/admin`. Detalhes completos de cotas, custos e permissões em [`API_INTEGRATIONS.md`](file:///c:/repositorios/afiliado-ml/API_INTEGRATIONS.md).
