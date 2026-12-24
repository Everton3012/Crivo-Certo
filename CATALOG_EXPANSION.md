# CATALOG_EXPANSION.md — Fluxo de Expansão, Escalabilidade (100 → 50.000+) e Governança

> **Decisão arquitetural**: [`DECISIONS.md` (`D-016`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md)  
> **Arquivos operacionais**: [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts), [`data/classificacao-produtos.ts`](file:///c:/repositorios/afiliado-ml/data/classificacao-produtos.ts), [`db/schema.sql`](file:///c:/repositorios/afiliado-ml/db/schema.sql), [`lib/storage/types.ts`](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts), [`app/api/admin/taxonomy-blueprint/route.ts`](file:///c:/repositorios/afiliado-ml/app/api/admin/taxonomy-blueprint/route.ts)

---

## 1. Fluxo Padronizado em 10 Etapas para Adicionar um Novo Tipo de Produto ou Departamento

Sem necessidade de alterar componentes React, layouts de página ou rotas de filtragem:

1. **Associar departamento**: escolha um dos 13 departamentos em `data/taxonomia.ts` (ou cadastre novo `Departamento` com `status: "em_expansao"`).
2. **Definir categoria** (se nova): crie em `data/categorias.ts` verificando que o slug não colide com nenhum prefixo reservado (`explorar`, `departamentos`, `comparar`, `para`, `orcamento`, `alternativas`, `analises`, `selecoes`).
3. **Definir atributos específicos**: use `/admin` → aba **Taxonomia & Expansão** → *Gerar Blueprint de Expansão* (valida via Zod e `POST /api/admin/taxonomy-blueprint`) para gerar o objeto `TipoProduto` com `atributosDefinidos`.
4. **Definir escala contextual de níveis**: configure 2 a 6 níveis próprios daquele domínio com `criterioVerificavel`.
5. **Definir critérios de comparação**: preencha `criteriosComparacao` (usados no hub de departamento e nos rascunhos editoriais).
6. **Associar produtos reais verificados**: adicione em `data/produtos.ts` (com `fonteEspecificacoes` oficial) e sua classificação multidimensional + atributos estruturados em `data/classificacao-produtos.ts` (ou valide lote via `/admin` → **Importação CSV** com colunas opcionais `departamentoSlug`, `tipoProdutoSlug`, `nivelContextualSlug`).
7. **Vincular links de afiliados oficiais**: cole as URLs em `data/links-afiliados.ts` (ou importe via CSV) passando pela allowlist HTTPS do provedor oficial (`MercadoLivreProvider`, `ShopeeProvider`, `AmazonProvider`, `MagaluProvider`).
8. **Preparar conteúdo editorial**: crie ranking/guia/comparativo em `status: "rascunho"` (usando o Construtor de Ranking do `/admin`), revise manualmente e promova para `"publicado"`.
9. **Ativar departamento/tipo**: somente quando houver produtos verificados e conteúdo publicado, promova `TipoProduto.status` e `Departamento.status` de `"em_expansao"` para `"ativo"` — o `/departamentos/[slug]`, `/explorar` e `sitemap.xml` passam a incluí-los automaticamente.
10. **Validar e publicar**: execute `npx tsc --noEmit`, `npm run lint`, `npm test` (inclui `tests/taxonomia.test.ts`), `npm run build` e smoke test antes do deploy na Vercel.

---

## 2. Arquitetura de Escalabilidade por Patamar de Volume

| Volume de Produtos | Backend Recomendado | Estratégia de Renderização & Cache | Índices / Busca | Custo Operacional Estimado |
| :--- | :--- | :--- | :--- | :--- |
| **Até ~500 produtos** *(Atual: 47)* | Módulos TypeScript + Zod em `data/` via Git (`git_ts_modules`) | SSG (`generateStaticParams`) + ISR on-demand (`/api/admin/revalidate`) | Filtragem em memória sub-milissegundo + paginação (`limite`/`pagina`) | Zero custo de banco |
| **500 a 5.000 produtos** | PostgreSQL (Supabase / Neon) implementando `CatalogRepository` (`lib/storage/types.ts`) usando `db/schema.sql` | ISR (`revalidate`) em categorias/departamentos + SSR paginado com cache em `/explorar` | Índices B-Tree (`departamento_slug`, `tipo_produto_slug`, `nivel_contextual_slug`) + GIN em `atributos_estruturados`, `perfis_uso`, `finalidades` | Tier gratuito / inicial gerenciado |
| **5.000 a 50.000+ produtos** | PostgreSQL com particionamento/read replica + tabela normalizada `atributos_produto` e full-text `tsvector` (`portuguese`) | SSG apenas em páginas editoriais prioritárias + ISR sob demanda + Edge/CDN cache para APIs de facetas | Consultas paginadas por cursor/offset, facetas pré-agregadas e **proibição de gerar SSG para combinações de filtros** | Escala linear sem explosão de build na Vercel |

---

## 3. Proteções Contra Regressão, Thin Content e Custos na Vercel

- **Zero explosão de build**: `/explorar` é renderizado sob demanda com `robots: noindex, follow` quando filtros estiverem ativos; não gera páginas estáticas para combinações de filtros.
- **Zero páginas vazias**: departamentos e tipos em `em_expansao` retornam HTTP 404 em `/departamentos/[slug]` e ficam fora do `sitemap.xml`.
- **Zero escrita em disco serverless**: tanto a importação CSV quanto o gerador de blueprint de taxonomia em `/admin` operam 100% em memória e devolvem JSON/TS validado para revisão humana e commit (ou futura escrita em PostgreSQL na Fase P2).
- **Auditoria diária automática**: `GET /api/cron/check-catalog` (Vercel Cron em `vercel.json`) executa `validarIntegridadeCatalogo()`, `validarIntegridadeTaxonomia()` e `auditarLinksAfiliados()`.

---

## 4. Pendências Externas para Expansão Real de Novos Departamentos

1. **Curadoria humana de novos nichos**: preencher produtos reais (ex.: cadeiras ergonômicas NR-17, furadeiras/parafusadeiras, tênis de corrida, secadores, malas ANAC) exclusivamente com fichas técnicas oficiais de fabricantes.
2. **Links de afiliados e credenciais**: preencher `data/links-afiliados.ts` e configurar `AMAZON_ASSOCIATE_TAG` / `SHOPEE_APP_ID`+`SECRET` (ver `AFFILIATE_LINK_MAP.md`).
3. **Banco de dados PostgreSQL (Fase P2)**: provisionar Supabase ou Neon apenas quando o catálogo ultrapassar algumas centenas de itens ou demandar múltiplos editores simultâneos.
