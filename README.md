# Afiliados ML

Portal editorial brasileiro (`pt-BR`, `BRL`) de recomendações de produtos, rankings Top 10/curados, comparativos lado a lado e guias de compra, construído com **Next.js 16 (App Router)** e preparado para hospedagem na **Vercel**.

O modelo de receita é baseado exclusivamente em:
1. **Programas de Afiliados** (Mercado Livre, Shopee, Amazon Brasil e outros parceiros autorizados como Magazine Luiza).
2. **Google AdSense** (exibição de anúncios de terceiros *dentro* do portal).

> Não há campanhas pagas do Google Ads, gestão de orçamento ou lances neste projeto.

---

## Stack Tecnológica Real

- **Framework**: Next.js `16.2.4` (App Router, Turbopack, Server Components, SSG/SSR, Route Handlers, `proxy.ts`)
- **UI**: React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, shadcn/ui (`radix-nova`, `radix-ui`), Lucide React `1.11.0`
- **Validação e Formulários**: Zod `4.3.6`, React Hook Form `7.73.1`
- **Testes**: Node built-in test runner (`node --test`) com resolver ESM em `tests/register-alias.mjs`
- **Lint**: ESLint `9` (`eslint-config-next@16.2.4`)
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
  opengraph-image.tsx       # Imagem OG via next/og
  robots.ts sitemap.ts
  not-found.tsx error.tsx
components/                 # UI modular (ads, affiliates, analytics, icons, layout, privacy, products, rankings, search, seo, admin, ui)
data/                       # Catálogo e conteúdo editorial (categorias, comparativos, guias, lojas, paginas, produtos, rankings)
lib/                        # Regras de negócio (ads, affiliates, analytics, auth, catalogo, normalizers, seo, services, validators, utils)
public/                     # Assets estáticos
tests/                      # 5 suítes automatizadas (20 testes) + register-alias.mjs
proxy.ts                    # Proxy Next.js 16 (X-Robots-Tag noindex em /admin e /api)
```

---

## Conteúdo Inicial Validado (MVP)

- **8 categorias ativas** (zero categorias vazias): Casa e Cozinha, Celulares, Informática, Tecnologia e Áudio, Eletrodomésticos, Teclados, Mouses e Headsets.
- **47 produtos reais** com especificações oficiais de fabricantes (sem preços, estoques, descontos ou avaliações inventadas).
- **9 rankings publicados** (incluindo Top 10 Air Fryers e as 3 rotas legadas preservadas) + **1 rascunho** interno para validar estados editoriais (`rascunho`, `em_revisao`, `publicado`, `arquivado`).
- **5 guias de compra** e **3 comparativos diretos**.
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
npm test            # Testes unitários e de integridade (20 testes)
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

## Documentação Adicional

- [`AGENTS.md`](./AGENTS.md), [`GEMINI.md`](./GEMINI.md), [`CLAUDE.md`](./CLAUDE.md) — Guias para agentes e desenvolvimento.
- [`COMPETITOR_RESEARCH.md`](./COMPETITOR_RESEARCH.md) — Pesquisa de referências (Wirecutter, RTINGS, TechTudo, Canaltech, Escolha Segura, Zoom/Buscapé, Promobit, Tecnoblog).
- [`PRODUCT_STRATEGY.md`](./PRODUCT_STRATEGY.md) — Escolha do Modelo C e avaliação de banco de dados (`db/schema.sql`).
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Tokens visuais, tipografia, cards, responsividade e componentes base.
- [`AFFILIATE_AUTOMATION.md`](./AFFILIATE_AUTOMATION.md) — Adaptadores de afiliados, link manager, CSV, construtor de rankings e Vercel Cron.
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
