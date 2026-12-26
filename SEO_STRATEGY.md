# SEO_STRATEGY.md — Estratégia de SEO Técnico e Editorial

O foco exclusivo de aquisição do **Crivo Certo** (ex-*Afiliados ML*) é tráfego orgânico no Google (sem campanhas pagas do Google Ads), priorizando palavras-chave com intenção comercial e informacional de fundo/meio de funil no Brasil (`pt-BR`).

---

## 1. Arquitetura de URLs

- `/` — Home editorial e hub de descoberta.
- `/rankings` — Diretório filtrável de todos os rankings publicados.
- `/categorias` — Diretório das categorias ativas (nenhuma categoria vazia).
- `/departamentos` e `/departamentos/[slug]` — Hubs SSG apenas para departamentos com `status: "ativo"` (`em_expansao` retorna HTTP 404 real e fica fora do sitemap).
- `/explorar` — Plataforma de descoberta com filtros dinâmicos (URL base indexável com canonical `/explorar`; qualquer combinação de filtros por query string emite `robots: noindex, follow` para evitar explosão de facetas duplicadas).
- `/[categoria]` — Hub temático (ex.: `/casa-e-cozinha`, `/celulares`).
- `/[categoria]/[slug]` — Rankings Top 10 / curados (ex.: `/casa-e-cozinha/melhores-air-fryers`).
- `/guias/[slug]` — Guias educativos de escolha.
- `/comparativos/[slug]` — Comparativos diretos lado a lado (A vs B).
- `/comparar/[slug]` — Comparações múltiplas (3 a 5 modelos lado a lado).
- `/para/[slug]` — Seleções por necessidade real (cenários de uso).
- `/orcamento/[slug]` — Seleções por patamar técnico (*Entrada → Intermediário → Avançado*, sem preços inventados).
- `/alternativas/[slug]` — Alternativas a modelos populares com tabela delta.
- `/analises/[slug]` — Análises individuais técnicas baseadas em especificações oficiais.
- `/selecoes/[slug]` — Seleções editoriais/sazonais com data de validade e revisão.
- `/buscar` — Busca interna SSR marcada como `noindex, follow`.
- `/admin` e `/api/*` — Marcados como `X-Robots-Tag: noindex, nofollow` via `proxy.ts` e bloqueados no `robots.txt`.

Rotas legadas preservadas sem quebra:
- `/teclados/melhor-teclado-ate-200`
- `/mouses/melhor-mouse-para-fps`
- `/headsets/melhor-headset-custo-beneficio`

---

## 2. Clusters de Conteúdo Implementados no MVP

| Cluster / Categoria | Ranking Principal | Guia / Comparativo Relacionado | Intenção |
| :--- | :--- | :--- | :--- |
| Casa e Cozinha | `/casa-e-cozinha/melhores-air-fryers` (Top 10) | `/guias/como-escolher-air-fryer` · `/comparativos/air-fryer-digital-ou-analogica` | Comercial + Comparação |
| Casa e Cozinha | `/casa-e-cozinha/melhores-cafeteiras` | Link cruzado com Casa e Cozinha | Comercial |
| Celulares | `/celulares/melhores-celulares-custo-beneficio` | `/guias/como-escolher-celular-custo-beneficio` | Comercial + Escolha |
| Informática | `/informatica/melhores-notebooks-para-estudar` | `/guias/como-escolher-notebook-para-estudar` | Comercial + Escolha |
| Tecnologia e Áudio | `/tecnologia/melhores-fones-bluetooth` | `/guias/como-escolher-fone-bluetooth` · `/comparativos/fone-intra-auricular-ou-over-ear` | Comercial + Comparação |
| Eletrodomésticos | `/eletrodomesticos/melhores-aspiradores-robo` | `/guias/como-escolher-aspirador-robo` | Comercial + Escolha |
| Teclados | `/teclados/melhor-teclado-ate-200` | `/comparativos/teclado-mecanico-ou-membrana` | Comercial (legado) |
| Mouses | `/mouses/melhor-mouse-para-fps` | Links cruzados com periféricos gamer | Comercial (legado) |
| Headsets | `/headsets/melhor-headset-custo-beneficio` | `/comparativos/fone-intra-auricular-ou-over-ear` | Comercial (legado) |

> **Regra anti-thin content**: cada página possui conteúdo original em português brasileiro, critérios de seleção claros, tabela comparativa, pontos positivos/de atenção e FAQ. Não há páginas geradas em massa nem conteúdo duplicado.
>
> **Cobertura atual (Missão Master 6.0 — `2026-12-26`)**: **18/18 departamentos ativos**, **23 categorias**, **27 subcategorias**, **63 `TipoProduto`**, **500 produtos reais**, **129 rankings publicados** (+1 rascunho excluído), **54 guias publicados** (9 por tema nos 6 temas editoriais de `lib/editorial-themes.ts` com navegação progressiva em `/guias`) e **168 listas/experiências**. O `sitemap.xml` publica exatamente **`283` URLs** (`draft=false`, `admin=false`, `api=false`, `buscar=false`). Detalhes em [`CONTENT_EXPANSION_REPORT.md`](file:///c:/repositorios/afiliado-ml/CONTENT_EXPANSION_REPORT.md).

---

## 3. SEO Técnico Implementado

- `title` único com template `%s | Crivo Certo` (dinâmico via `SITE_NAME` / `NEXT_PUBLIC_SITE_NAME`) e `meta description` dedicada em todas as páginas públicas.
- `alternates.canonical` consistente com `NEXT_PUBLIC_SITE_URL` (`metadataBase` em `app/layout.tsx`).
- Open Graph (`pt_BR`) + Twitter cards + imagem OG programática (`app/opengraph-image.tsx`) + favicons (`app/icon.tsx`, `app/apple-icon.tsx`) + `app/manifest.ts`.
- Breadcrumbs visíveis + `BreadcrumbList` JSON-LD em categorias, rankings, guias, comparativos e páginas institucionais.
- `sitemap.xml` programático (`app/sitemap.ts`) listando apenas conteúdos com `status: "publicado"` (exclui rascunhos, `/admin`, `/api`, `/buscar`).
- `robots.txt` programático (`app/robots.ts`) permitindo `/` e bloqueando `/admin`, `/api/` e `/buscar`.
- HTTP 404 real (`notFound()`) para slugs inexistentes e conteúdos não publicados (ex.: rascunho `melhores-smartwatches-custo-beneficio`).
- Geração estática (SSG) via `generateStaticParams()` em categorias, rankings, guias e comparativos.

---

## 4. Dados Estruturados (JSON-LD)

Implementados em `lib/seo/jsonld.ts` com serialização XSS-safe (`serializeJsonLd()` escapando `<` como `\u003c`):

- `Organization` e `WebSite` (com `SearchAction`) na Home.
- `BreadcrumbList` nas páginas internas.
- `Article` em rankings, guias e comparativos (com `datePublished` e `dateModified`).
- `ItemList` + `Product` (nome, marca, modelo, descrição) nos rankings e nos novos formatos de seleção/comparação múltipla — **estritamente sem** `offers.price`, `review` ou `aggregateRating` inventados.
- `Product` técnico + `Article` nas análises individuais (`/analises/[slug]`) — também sem `offers.price`, `review` ou `aggregateRating`.
- `FAQPage` nas seções de perguntas frequentes.

---

## 5. Preparação para Google Search Console

1. Após publicar o domínio final na Vercel, configure `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` com o token HTML do Search Console (ou valide via DNS).
2. Envie a URL `https://seu-dominio/sitemap.xml`.
3. Inspecione uma página de ranking (ex.: `/casa-e-cozinha/melhores-air-fryers`) com o **Rich Results Test** do Google e valide ausência de erros de schema.
4. Acompanhe cobertura de indexação, consultas orgânicas e Core Web Vitals reais ao longo das primeiras semanas.
