# Crivo Certo (ex-Afiliados ML)

> Nova marca editorial recomendada (**Crivo Certo**, configurável via `NEXT_PUBLIC_SITE_NAME`). Verificação jurídica oficial no INPI e disponibilidade de domínio no Registro.br permanecem **pendentes** antes do registro definitivo — detalhes em [`BRAND_IDENTITY.md`](./BRAND_IDENTITY.md).

Portal editorial brasileiro (`pt-BR`, `BRL`) de recomendações de produtos, rankings Top 10/curados, comparativos lado a lado e guias de compra, construído com **Next.js 16 (App Router)** e preparado para hospedagem na **Vercel**.

O modelo de receita é baseado exclusivamente em:
1. **Programas de Afiliados** (Mercado Livre, Shopee, Amazon Brasil e outros parceiros autorizados como Magazine Luiza).
2. **Google AdSense** (exibição de anúncios de terceiros *dentro* do portal).

> Não há campanhas pagas do Google Ads, gestão de orçamento ou lances neste projeto.

---

## Stack Tecnológica Real

- **Framework**: Next.js `16.5.3` (App Router, Turbopack, Server Components, SSG/SSR, Route Handlers, `proxy.ts`)
- **UI**: React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, shadcn/ui (`radix-nova`, `radix-ui`), Lucide React `1.11.0`
- **Validação e Formulários**: Zod `4.6.7`, React Hook Form `7.73.1`
- **Testes**: Node built-in test runner (`node --test`) com resolver ESM em `tests/register-alias.mjs` (`43` testes em `11` suítes)
- **Lint**: ESLint `9` (`eslint-config-next@16.5.3`)
- **Persistência no MVP**: Módulos TypeScript versionados no Git em `data/` e validados por Zod (`lib/validators/`). Sem escrita em disco efêmero da Vercel.

---

## Estrutura de Diretórios

Não existe pasta `src/` neste repositório — os diretórios ficam diretamente na raiz:

```text
app/                        # Rotas App Router (públicas, institucionais, SEO, APIs e /admin)
  [categoria]/              # Hubs de categoria (SSG)
    [slug]/                 # Rankings Top 10 / curados (SSG)
  admin/                    # Painel administrativo fail-closed (noindex)
  ads.txt/route.ts          # Endpoint dinâmico de ads.txt
  api/                      # health, produtos/buscar, admin/login, logout, validate-url
  buscar/                   # Busca SSR no portal (noindex, follow)
  categorias/               # Diretório de categorias ativas
  comparativos/             # Índice e detalhes de comparativos (SSG)
  guias/                    # Índice e detalhes de guias de compra (SSG)
  rankings/                 # Diretório filtrável de rankings
  sobre/ contato/           # Páginas institucionais e legais (sem anúncios)
  politica-de-privacidade/
  politica-de-cookies/
  termos-de-uso/
  divulgacao-de-afiliados/
  politica-editorial/
  opengraph-image.tsx       # Imagem OG via next/og (Crivo Certo)
  icon.tsx apple-icon.tsx   # Favicons PNG gerados via next/og
  manifest.ts               # Web App Manifest (/manifest.webmanifest)
  robots.ts sitemap.ts
  not-found.tsx error.tsx
components/                 # UI modular (ads, affiliates, analytics, brand, icons, layout, privacy, products, rankings, search, seo, admin, ui)
data/                       # Catálogo e conteúdo editorial (categorias, comparativos, guias, lojas, paginas, produtos, rankings)
lib/                        # Regras de negócio (ads, affiliates, analytics, auth, brand, catalogo, integrations, normalizers, rankings, seo, services, storage, validators, utils)
public/                     # Assets estáticos (limpo)
tests/                      # 9 suítes automatizadas (34 testes) + register-alias.mjs
proxy.ts                    # Proxy Next.js 16 (X-Robots-Tag noindex em /admin e /api)
vercel.json                 # Vercel Cron diário (/api/cron/check-catalog)
```

---

## Conteúdo Inicial Validado (MVP)

- **8 categorias ativas** (zero categorias vazias): Casa e Cozinha, Celulares, Informática, Tecnologia e Áudio, Eletrodomésticos, Teclados, Mouses e Headsets.
- **47 produtos reais** com especificações oficiais de fabricantes (sem preços, estoques, descontos ou avaliações inventadas).
- **9 rankings publicados** (incluindo Top 10 Air Fryers e as 3 rotas legadas preservadas) + **1 rascunho** interno para validar estados editoriais (`rascunho`, `em_revisao`, `publicado`, `arquivado`).
- **5 guias de compra** e **3 comparativos diretos (A vs B)**.
- **6 novos formatos editoriais (`D-015` — 12 páginas publicadas + 6 índices)**: Comparações Múltiplas (`/comparar`), Por Necessidade (`/para`), Por Orçamento (`/orcamento`), Alternativas (`/alternativas`), Análises Individuais Técnicas (`/analises`) e Seleções Sazonais (`/selecoes`).
- **Mapa central de afiliados**: [`data/links-afiliados.ts`](./data/links-afiliados.ts), [`data/affiliate-links-template.csv`](./data/affiliate-links-template.csv) e guia passo a passo [`AFFILIATE_LINK_MAP.md`](./AFFILIATE_LINK_MAP.md).
- **7 páginas institucionais/legais** (Sobre, Contato, Política de Privacidade, Política de Cookies, Termos de Uso, Divulgação de Afiliados e Política Editorial).

---

## Como Executar Localmente

```bash
# 1. Instalar dependências exatamente como no lockfile
npm ci

# 2. Copiar variáveis de ambiente de exemplo (opcional para desenvolvimento)
cp .env.example .env.local

# 3. Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

### Comandos de Validação

```bash
npx tsc --noEmit    # Verificação de tipos TypeScript
npm run lint        # ESLint
npm test            # Testes unitários e de integridade (9 suítes, 34 testes)
npm run build       # Build de produção
npm run start       # Servidor de produção local
```

---

## Variáveis de Ambiente

Todas as variáveis estão documentadas em `.env.example` (nenhum ID fictício é ativado em produção):

- `NEXT_PUBLIC_SITE_URL` — URL canônica final do portal (configure **antes** do build na Vercel para canonical/sitemap/robots).
- `NEXT_PUBLIC_CONTACT_EMAIL` — E-mail oficial exibido em `/contato`.
- `NEXT_PUBLIC_ADSENSE_ENABLED`, `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` e `NEXT_PUBLIC_ADSENSE_SLOT_*` — Google AdSense.
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` — Google Analytics 4 (Consent Mode v2 `denied` por padrão).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Meta tag de verificação do Google Search Console.
- `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` — Tag opcional do Associados Amazon Brasil.
- `MERCADOLIVRE_ACCESS_TOKEN` — Token OAuth opcional (somente servidor) para enriquecer `/api/produtos/buscar?live=1`.
- `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` — Habilitam o login em `/admin` (modo fail-closed).

---

## Ecossistema de Skills e Continuidade

Para facilitar o desenvolvimento contínuo entre sessões e agentes (Claude, Gemini, Antigravity), o repositório mantém **15 Agent Skills** em `.agents/skills/` (fonte única) e arquivos de continuidade versionados na raiz:

- [`SKILLS_CATALOG.md`](./SKILLS_CATALOG.md) — Índice das 15 Skills, quando usar cada uma e fronteiras de delegação.
- [`PROJECT_STATE.md`](./PROJECT_STATE.md) — Estado operacional atual, problemas conhecidos e últimas evidências de validação.
- [`DECISIONS.md`](./DECISIONS.md) — Registro de decisões arquiteturais e de produto (ADRs `D-###`).
- [`NEXT_STEPS.md`](./NEXT_STEPS.md) — Backlog priorizado (`NS-###`) com dependências e critérios de aceitação.

---

## Documentação Adicional

- [`AGENTS.md`](./AGENTS.md), [`GEMINI.md`](./GEMINI.md), [`CLAUDE.md`](./CLAUDE.md) — Guias para agentes e desenvolvimento.
- [`COMPETITOR_RESEARCH.md`](./COMPETITOR_RESEARCH.md) — Pesquisa de referências (Wirecutter, RTINGS, TechTudo, Canaltech, Escolha Segura, Zoom/Buscapé, Promobit, Tecnoblog).
- [`PRODUCT_STRATEGY.md`](./PRODUCT_STRATEGY.md) — Escolha do Modelo C e avaliação de banco de dados (`db/schema.sql`).
- [`BRAND_IDENTITY.md`](./BRAND_IDENTITY.md) — Pesquisa de naming (`Crivo Certo` vs `Garimpo Certo` + alternativas), paleta e logotipo SVG.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Tokens visuais, tipografia (`Source Serif 4 + Plus Jakarta Sans`), cards e estados.
- [`REDESIGN_REPORT.md`](./REDESIGN_REPORT.md) — Resumo antes/depois do redesign editorial e limpeza segura.
- [`VISUAL_QA_REPORT.md`](./VISUAL_QA_REPORT.md) — Auditoria responsiva (`320px–1440px`) e status honesto do navegador.
- [`PRODUCT_TAXONOMY.md`](./PRODUCT_TAXONOMY.md) — Taxonomia universal (13 departamentos, profundidade flexível, SEO anti-páginas vazias).
- [`PRODUCT_CLASSIFICATION.md`](./PRODUCT_CLASSIFICATION.md) — Classificação multidimensional (6 eixos) e escalas contextuais por tipo de produto.
- [`PRODUCT_ATTRIBUTES.md`](./PRODUCT_ATTRIBUTES.md) — Atributos dinâmicos por tipo, filtros sem opções vazias e comparação inteligente.
- [`CATALOG_EXPANSION.md`](./CATALOG_EXPANSION.md) — Fluxo de expansão em 10 etapas e arquitetura de escalabilidade (`100` → `50.000+` produtos).
- [`AFFILIATE_LINK_MAP.md`](./AFFILIATE_LINK_MAP.md) — Mapa completo dos 47 produtos e passo a passo para colar seus links de afiliado.
- [`AFFILIATE_AUTOMATION.md`](./AFFILIATE_AUTOMATION.md) — Adaptadores de afiliados, link manager, CSV, construtor de rankings e Vercel Cron.
- [`API_INTEGRATIONS.md`](./API_INTEGRATIONS.md) — Pesquisa de APIs públicas (afiliados, GSC, GA4 Data, Pexels/Unsplash) e camada `lib/integrations/`.
- [`ENV_SETUP_GUIDE.md`](./ENV_SETUP_GUIDE.md) — Guia completo de variáveis de ambiente públicas e privadas.
- [`PROJECT_ROADMAP.md`](./PROJECT_ROADMAP.md) — Classificação P0/P1/P2/P3.
- [`SEO_STRATEGY.md`](./SEO_STRATEGY.md) — Estratégia de clusters, URLs e dados estruturados.
- [`MONETIZATION.md`](./MONETIZATION.md) — Afiliados multilojas e Google AdSense (estratégia híbrida).
- [`ADSENSE_READINESS.md`](./ADSENSE_READINESS.md) — Auditoria técnica e etapas para aprovação do AdSense.
- [`VERCEL_DEPLOYMENT.md`](./VERCEL_DEPLOYMENT.md) — Guia passo a passo de publicação na Vercel.
- [`FINAL_PROJECT_REPORT.md`](./FINAL_PROJECT_REPORT.md) — Relatório completo da entrega (Missão 2.0) e pendências externas.

---

## Licença

MIT
