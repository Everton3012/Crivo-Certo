<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — Guia Central do Projeto Afiliados ML

> Este arquivo é a referência central para qualquer agente de IA ou desenvolvedor trabalhando no repositório **Afiliados ML**. `GEMINI.md` e `CLAUDE.md` complementam este documento e devem permanecer consistentes com ele.

## 1. Visão Geral

- **Nome**: Afiliados ML
- **Mercado**: Brasil (`pt-BR`, moeda `BRL`)
- **Hospedagem alvo**: Vercel
- **Natureza**: Portal editorial de recomendações de produtos, rankings Top 10/curados, comparativos e guias de compra orientados a tráfego orgânico no Google.

## 2. Objetivos Comerciais e Modelo de Monetização

As únicas fontes de receita planejadas são:
1. **Programas de Afiliados** (Mercado Livre, Shopee, Amazon Brasil e outros parceiros autorizados como Magazine Luiza).
2. **Google AdSense** (exibição de anúncios de terceiros *dentro* do portal).

**Restrição explícita**: **NÃO** implemente campanhas pagas do Google Ads, gestão de orçamento publicitário, lances ou métricas de tráfego pago. O foco é SEO orgânico + conversão via afiliados + espaços AdSense.

Priorize sempre nesta ordem:
- **P0**: Funcionamento, build, segurança, correção de bugs críticos e monetização básica.
- **P1**: Conteúdo editorial indexável, SEO técnico, rankings multilojas, páginas institucionais/LGPD, preparação AdSense e prontidão Vercel.
- **P2**: Melhorias pós-lançamento (automação de catálogo, novos clusters, analytics avançado).
- **P3**: Funcionalidades futuras (contas de usuário, newsletter, dashboards externos).

## 3. Stack Tecnológica Real

- **Framework**: Next.js `16.2.4` (App Router, Turbopack, Server Components, SSG/ISR, Route Handlers, `proxy.ts`)
- **UI**: React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, shadcn/ui (`radix-nova`, `radix-ui`), Lucide React `1.11.0`
- **Validação e Formulários**: Zod `4.3.6`, React Hook Form `7.73.1`
- **Qualidade**: ESLint `9` (`eslint-config-next@16.2.4`), TypeScript strict, Node built-in test runner (`node --test`, 29 testes em 7 suítes)
- **Persistência no MVP**: Módulos TypeScript versionados no Git em `data/`, validados em tempo de execução/testes por schemas Zod (`lib/validators/`). **Não** use filesystem local da Vercel para gravar dados em produção (armazenamento serverless é efêmero/somente leitura). Blueprint PostgreSQL futuro em `db/schema.sql`.

> Nota de compatibilidade Zod v4: use `z.record(z.string(), z.string())` (sempre 2 argumentos).

## 4. Estrutura Real de Diretórios

Não existe pasta `src/` neste repositório. A estrutura fica na raiz:

```text
.agents/skills/             # 5 Skills especializadas de design, UX, responsividade e conversão
app/                        # App Router (rotas públicas, institucionais, SEO, APIs e /admin)
  [categoria]/              # Hub de categoria (/casa-e-cozinha, /celulares, etc.)
    [slug]/                 # Páginas de rankings (/casa-e-cozinha/melhores-air-fryers, etc.)
  admin/                    # Painel administrativo protegido por autenticação server-side
  ads.txt/route.ts          # Endpoint dinâmico de ads.txt baseado em variável de ambiente
  api/                      # Route Handlers (health, busca de produtos, auth/validação admin)
  buscar/                   # Busca SSR no portal (noindex, follow)
  categorias/               # Diretório de categorias ativas
  comparativos/[slug]/      # Comparativos lado a lado
  guias/[slug]/             # Guias de compra educativos
  rankings/                 # Diretório filtrável de rankings
  sobre/ contato/           # Páginas institucionais e legais (sem anúncios)
  politica-de-privacidade/
  politica-de-cookies/
  termos-de-uso/
  divulgacao-de-afiliados/
  politica-editorial/
  opengraph-image.tsx       # Imagem OG gerada via next/og
  robots.ts                 # robots.txt programático
  sitemap.ts                # sitemap.xml programático
  not-found.tsx error.tsx   # Recuperação amigável (sem anúncios)
  globals.css layout.tsx page.tsx
components/
  admin/                    # Painel administrativo client-side e login
  ads/                      # AdSenseScript, AdSlot, AdBanner, AdInFeed, AdInArticle, AdSidebar
  affiliates/               # AffiliateButton, AffiliateDisclosureBanner
  analytics/                # GoogleAnalytics (Consent Mode v2)
  layout/                   # SiteHeader, SiteFooter
  privacy/                  # CookieConsentManager, CookiePreferencesButton
  products/                 # ProductVisual (next/image ou card editorial zero-CLS)
  rankings/                 # ProductRankingCard, ComparisonTable, RankingCard
  search/                   # SearchForm
  seo/                      # JsonLd, Breadcrumbs
  ui/                       # Componentes base shadcn/ui (ex: button.tsx)
data/                       # Fonte de verdade do MVP (validada por Zod)
  categorias.ts comparativos.ts guias.ts lojas.ts paginas.ts produtos.ts rankings.ts
lib/
  ads/config.ts             # Configuração estrita e validação do AdSense
  affiliates/
    providers/              # Adaptadores oficiais: mercadolivre, shopee, amazon, magalu, registry
    link-manager.ts         # Auditoria e cobertura de links afiliados
    csv-importer.ts         # Importação/validação CSV (, ou ;) sem auto-publicação
  affiliates.ts             # Facade compatível com allowlist, URLs oficiais e resolução de links
  analytics/                # Configuração GA4 e helpers seguros de eventos
  auth/
    admin.ts                # Wrapper server-side (cookies) para /admin
    session.ts              # Criptografia/sessão HMAC-SHA256 fail-closed (testável no Node)
  catalogo.ts               # Consultas, busca sem acentos e checagem de integridade
  normalizers/produto.ts    # Normalização de payloads do Mercado Livre
  rankings/
    draft-builder.ts        # Construtor semiautomático de rascunhos + checklist SEO
  seo/site.ts jsonld.ts     # Canonical URLs e builders JSON-LD XSS-safe
  services/mercadolivre.ts  # Integração opcional ML com timeout e fallback seguro
  storage/types.ts          # Contrato futuro para Supabase/Neon PostgreSQL
  utils.ts                  # Helper `cn()`
  validators/               # Schemas Zod (`produto.ts`, `catalogo.ts`)
db/schema.sql               # Blueprint PostgreSQL opcional (P2)
public/                     # Assets estáticos (limpo de SVGs padrão não usados)
tests/                      # 7 suítes automatizadas (29 testes) com `node --test`
proxy.ts                    # Proxy Next.js 16 (X-Robots-Tag noindex em /admin e /api)
vercel.json                 # Vercel Cron diário (/api/cron/check-catalog)
```

### Skills Especializadas (`.agents/skills/`)

As 5 Skills abaixo são descobertas automaticamente pelo Antigravity via *progressive disclosure* e complementam este guia sem duplicar regras:

| Skill | Arquivo | Quando utilizar |
| :--- | :--- | :--- |
| `frontend-design` | `.agents/skills/frontend-design/SKILL.md` | Criar ou refatorar páginas, layouts editoriais, cards de produtos, rankings Top 10, comparativos e componentes React/Tailwind v4. |
| `ui-ux-audit` | `.agents/skills/ui-ux-audit/SKILL.md` | Auditar páginas reais no navegador (ou fallback estático documentado), navegação, acessibilidade, hierarquia e clareza de botões. |
| `responsive-design` | `.agents/skills/responsive-design/SKILL.md` | Validar e corrigir layouts mobile-first, menus, tabelas comparativas, alvos de toque, `scroll-mt-*` e slots AdSense em `320px`, `390px`, `768px` e `1440px`. |
| `conversion-design` | `.agents/skills/conversion-design/SKILL.md` | Otimizar jornada de escolha, cards de produto, CTAs multilojas, transparência comercial e separação rígida entre anúncios AdSense e botões de afiliados. |
| `design-system` | `.agents/skills/design-system/SKILL.md` | Definir, padronizar ou auditar tokens CSS, paleta, contraste WCAG AA, tipografia, raios, componentes reutilizáveis e estados interativos. |

## 5. Convenções de Código e Componentes

- **Server Components por padrão**: use `"use client"` apenas para interatividade real (menu mobile, botões de afiliados com evento GA4, slots AdSense, banner/modal de cookies, formulário/painel admin).
- **APIs assíncronas do Next.js 16**: `params` e `searchParams` em pages/layouts/metadata são `Promise` — sempre faça `await params` / `await searchParams`.
- **Middleware -> Proxy**: use `proxy.ts` na raiz (nunca `middleware.ts`).
- **Navegação e imagens**: prefira `next/link` para links internos e `next/image` quando houver URL de imagem autorizada e confiável.
- **Imports internos**: use alias `@/*` em `app/`, `components/`, `lib/` e `data/`. Em `tests/*.test.ts`, use imports relativos para execução direta com `node --test`.
- **Preservação**: nunca quebre rotas existentes (`/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`) nem exports legados de `data/paginas.ts`, `lib/validators/produto.ts`, `lib/normalizers/produto.ts` e `lib/services/mercadolivre.ts`.

## 6. Regras Editoriais e de SEO (Tolerância Zero a Fabricação)

- **Proibido inventar**: preços, descontos, estoque, disponibilidade, avaliações/estrelas (`aggregateRating`), comentários de usuários, testes físicos de laboratório, dados empresariais (CNPJ, endereço, telefone) ou personas fictícias.
- **Transparência metodológica**: deixe explícito que os rankings avaliam especificações oficiais de fabricantes, recursos, compatibilidade e critérios práticos de compra — não testes físicos em laboratório.
- **SEO técnico obrigatório**:
  - `title` único e `description` objetiva em cada página pública.
  - `alternates.canonical` consistente com `NEXT_PUBLIC_SITE_URL`.
  - Open Graph e Twitter cards em páginas indexáveis.
  - Hierarquia semântica correta (um único `<h1>` por página).
  - Breadcrumbs + `BreadcrumbList` JSON-LD em categorias, rankings, guias e comparativos.
  - `JSON-LD` sempre serializado com `serializeJsonLd()` (escapando `<` como `\u003c`).
  - `ItemList` sem `offers.price`, `review` ou `aggregateRating` inventados.
  - `sitemap.ts` inclui somente páginas públicas com `status: "publicado"` (exclui `rascunho`, `em_revisao`, `arquivado`, `/admin`, `/api`, `/buscar`).
  - Categorias vazias não devem ser publicadas nem listadas no sitemap.
  - Conteúdo inválido retorna `notFound()` (HTTP 404 real), nunca HTTP 200.

## 7. Regras de Afiliados Multilojas

- Todos os links externos de compra devem usar `rel="noopener noreferrer nofollow sponsored"` e `target="_blank"`.
- Nunca use cloaking, redirecionamento enganoso ou scraping proibido.
- Valide URLs de afiliados com `validarUrlLoja()` (exige `https://` e hostname na allowlist da loja em `data/lojas.ts`).
- Nunca invente shortlinks de afiliados: se `urlAfiliado` não estiver configurada, use `construirUrlBuscaOficial()` (link transparente de busca oficial na loja).
- Exiba divulgação de afiliados em páginas de ranking/comparação e mantenha `/divulgacao-de-afiliados` acessível no rodapé.
- Cliques em botões de afiliados **não** são vendas nem receita confirmada.

## 8. Regras do Google AdSense

- Carregue `adsbygoogle.js` e renderize anúncios reais **apenas** quando `NEXT_PUBLIC_ADSENSE_ENABLED=true` e `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` seguir `/^ca-pub-\d{16}$/`.
- Cada slot deve validar seu ID numérico (`/^\d{6,20}$/`). Sem configuração válida, `AdSlot` retorna `null` em produção (nenhum anúncio fictício).
- Prévia visual de desenvolvimento só ocorre se `NEXT_PUBLIC_ADSENSE_DEV_PREVIEW=true` fora de produção.
- `/ads.txt` reflete exclusivamente o `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` configurado (nunca publique IDs falsos).
- Reserve altura mínima (`min-h`) nos slots para proteger CLS ≤ 0,1.
- Rotule claramente com `"Publicidade"` e mantenha separação visual total dos botões de compra de afiliados.
- **Nunca** exiba anúncios em páginas institucionais, `/admin`, `/buscar`, `404` ou `error`.
- **Nunca** incentive cliques, gere tráfego artificial ou declare aprovação do AdSense sem confirmação oficial do Google.

## 9. Regras de Segurança e LGPD

- Nunca exponha segredos (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `MERCADOLIVRE_ACCESS_TOKEN`) no bundle client-side ou em logs.
- `/admin` e `/api/admin/*` operam em modo **fail-closed**: sem credenciais configuradas, login fica desativado (HTTP 503).
- Sessão admin assinada com HMAC-SHA256, `HttpOnly`, `SameSite=Lax`, `Secure` em produção e comparação em tempo constante (`crypto.timingSafeEqual`).
- Valide entradas externas/usuário com Zod; nunca faça `fetch` arbitrário de URLs fornecidas por usuários (prevenção de SSRF).
- Cabeçalhos de segurança configurados em `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) e `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api` via `proxy.ts`.
- LGPD: mantenha Política de Privacidade, Política de Cookies, Consent Mode v2 (`denied` por padrão) e `CookieConsentManager` acessível a qualquer momento para alterar preferências.

## 10. Performance e Acessibilidade

- Metas de referência (percentil 75 dos Core Web Vitals): **LCP ≤ 2,5s**, **INP ≤ 200ms**, **CLS ≤ 0,1**.
- Prefira geração estática (SSG) para rankings, categorias, guias, comparativos e páginas institucionais.
- Garanta mobile-first, contraste adequado, foco visível, `aria-label` em ícones/botões externos, link "Ir para o conteúdo principal" e tabelas comparativas roláveis em telas pequenas.
- Não afirme resultados de Core Web Vitals ou Lighthouse sem medição real.

## 11. Comandos Oficiais

```bash
npm ci              # Instalar dependências exatamente conforme package-lock.json
npm run dev         # Servidor de desenvolvimento local
npx tsc --noEmit    # Verificação de tipos TypeScript
npm run lint        # Verificação ESLint
npm test            # Testes unitários/integridade (node --test)
npm run build       # Build de produção
npm run start       # Executar build de produção localmente
```

## 12. Critérios de Conclusão e Processo de Deploy (Vercel)

Antes de considerar qualquer mudança concluída:
1. `npx tsc --noEmit`, `npm run lint`, `npm test` e `npm run build` devem passar sem erros.
2. Rotas alteradas validadas em runtime local (HTTP esperado, 404 real para slugs inválidos).
3. Documentação atualizada apenas com recursos realmente implementados.

Processo de deploy (detalhes em `VERCEL_DEPLOYMENT.md`):
- Conectar repositório GitHub à Vercel (framework preset: Next.js).
- Configurar variáveis de ambiente conforme `.env.example`.
- Publicar sem usar disco local para persistência; novos conteúdos são adicionados/validados em `data/` via Git.
- Após publicação: configurar domínio próprio, Search Console (`sitemap.xml`) e, somente com conteúdo consolidado, solicitar análise do Google AdSense com `ads.txt` válido.
