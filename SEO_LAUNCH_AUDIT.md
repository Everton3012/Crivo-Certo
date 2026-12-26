# SEO_LAUNCH_AUDIT.md — Auditoria Técnica de SEO e Indexabilidade (Master 9.0)

> **Data**: 2026-12-26  
> **Escopo**: inspeção real de `.next/server/app/` (`283` HTMLs gerados + `sitemap.xml.body` + `robots.txt.body`).

---

## 1. Métricas Reais Verificadas no Build

| Item | Resultado Verificado | Status |
| :--- | :--- | :---: |
| Páginas estáticas / SSG geradas (`npm run build`) | **`305 / 305`** (em 15,4s) | `PASS` |
| HTMLs públicos auditados | **`283`** | `PASS` |
| URLs no `/sitemap.xml` | **`283`** | `PASS` |
| Rascunhos no sitemap (`melhores-smartwatches-custo-beneficio`) | **`false`** (HTTP 404 real) | `PASS` |
| Rotas privadas/utility no sitemap (`/admin`, `/api/`, `/buscar`, `/indexnow-key.txt`) | **Todas `false`** | `PASS` |
| Blocos JSON-LD auditados em 283 HTMLs | **`888` blocos** | `PASS` |
| Erros de parsing JSON-LD | **`0`** | `PASS` |
| Preços ou `offers` inventados em JSON-LD | **`0`** | `PASS` |
| `aggregateRating` ou `reviewRating` inventados | **`0`** | `PASS` |
| Scripts publicitários não consentidos no HTML estático | **`0`** | `PASS` |
| Botões `"Ver na Shopee"` em produtos/rankings | **`0`** (apenas menção em `divulgacao-de-afiliados.html`) | `PASS` |

---

## 2. `robots.txt` e `sitemap.xml`

- **`/robots.txt`** (`app/robots.ts`):
  ```text
  User-Agent: *
  Allow: /
  Disallow: /admin
  Disallow: /admin/
  Disallow: /api/
  Disallow: /buscar

  Sitemap: https://<NEXT_PUBLIC_SITE_URL>/sitemap.xml
  ```
  *(No build local sem env, renderiza `http://localhost:3000/sitemap.xml`. Defina `NEXT_PUBLIC_SITE_URL` na Vercel **antes** do build de produção!)*
  - **Não bloqueia** CSS, JS, fontes, imagens, páginas comerciais nem `/indexnow-key.txt`.
  - **Proteção real**: `/admin` e `/api/admin/*` usam autenticação HMAC-SHA256 + `X-Robots-Tag: noindex, nofollow` via `proxy.ts`.
- **`/sitemap.xml`** (`app/sitemap.ts`):
  - Inclui Home, `/rankings`, `/categorias`, `/departamentos`, `/departamentos/[slug]` (18 ativos), `/explorar` (URL base canônica), `/guias` + 54 guias, `/comparativos` + 6, `/comparar` + 6, `/para` + 6, `/orcamento` + 5, `/alternativas` + 5, `/analises` + 5, `/selecoes` + 6, 23 categorias, 129 rankings publicados e 7 páginas institucionais.
  - **`lastmod` real**: corrigido para usar a data máxima real entre rankings, guias e comparativos.

---

## 3. Compatibilidade com Buscadores Tradicionais e Buscas com IA

- **Google, Bing, DuckDuckGo, Yahoo, Brave Search**: HTML 100% SSR/SSG sem depender de JS para conteúdo principal, canonicals absolutos, breadcrumbs, `Organization`, `WebSite` (`SearchAction`), `BreadcrumbList`, `Article`, `ItemList`, `Product` (sem ofertas falsas) e `FAQPage`.
- **Buscas generativas / IA**: estrutura semântica clara (`<main>`, `<article>`, `<section>`, `<table>`), datas reais de publicação/atualização, fontes oficiais de especificações, nota metodológica transparente e links internos bidirecionais.
- **Metadados sociais**: Open Graph (`pt_BR`), Twitter Card `summary_large_image`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx` e `manifest.ts`.
- **Imagens**: `next.config.ts` habilita AVIF/WebP; `ProductVisual` renderiza ilustrações técnicas acessíveis (sem fingir serem fotos reais de produto) e `next/image` é usado quando houver URL autorizada.
- **Páginas institucionais**: `/sobre`, `/contato`, `/politica-de-privacidade`, `/politica-de-cookies`, `/termos-de-uso`, `/divulgacao-de-afiliados` e `/politica-editorial` acessíveis no rodapé e livres de anúncios.
