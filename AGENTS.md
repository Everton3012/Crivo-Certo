<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Guia Central do Projeto Crivo Certo (ex-Afiliados ML)

> Este arquivo é a referência central para qualquer agente de IA ou desenvolvedor trabalhando no repositório **afiliado-ml** (nova marca editorial: **Crivo Certo**, configurável via `NEXT_PUBLIC_SITE_NAME`). `GEMINI.md` e `CLAUDE.md` complementam este documento e devem permanecer consistentes com ele.

## 1. Visão Geral

- **Marca editorial**: **Crivo Certo** (repositório `afiliado-ml`; verificação oficial INPI e Registro.br pendentes — detalhes em `BRAND_IDENTITY.md`)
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

- **Framework**: Next.js `16.5.3` (App Router, Turbopack, Server Components, SSG/ISR, Route Handlers, `proxy.ts`)
- **UI**: React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, shadcn/ui (`radix-nova`, `radix-ui`), Lucide React `1.11.0`
- **Validação e Formulários**: Zod `4.6.7`, React Hook Form `7.73.1`
- **Qualidade**: ESLint `9` (`eslint-config-next@16.5.3`), TypeScript strict, Node built-in test runner (`node --test`, **57 testes em 13 suítes**)
- **Persistência no MVP**: Módulos TypeScript versionados no Git em `data/`, validados em tempo de execução/testes por schemas Zod (`lib/validators/`). **Não** use filesystem local da Vercel para gravar dados em produção (armazenamento serverless é efêmero/somente leitura). Blueprint PostgreSQL futuro em `db/schema.sql`.

> Nota de compatibilidade Zod v4: use `z.record(z.string(), z.string())` (sempre 2 argumentos).

## 4. Estrutura Real de Diretórios

Não existe pasta `src/` neste repositório. A estrutura fica na raiz:

```text
.agents/skills/             # 15 Agent Skills (ver SKILLS_CATALOG.md)
app/                        # App Router (rotas públicas, institucionais, SEO, APIs e /admin)
  [categoria]/              # Hub de categoria (/casa-e-cozinha, /celulares, etc.)
    [slug]/                 # Páginas de rankings (/casa-e-cozinha/melhores-air-fryers, etc.)
  admin/                    # Painel administrativo protegido por autenticação server-side
  ads.txt/route.ts          # Endpoint dinâmico de ads.txt baseado em variável de ambiente
  api/                      # Route Handlers (health, busca de produtos, auth/validação admin)
  buscar/                   # Busca SSR no portal (noindex, follow)
  categorias/               # Diretório de categorias ativas
  departamentos/[slug]/     # Taxonomia universal: hubs SSG para departamentos ativos (404 para em_expansao)
  explorar/                 # Descoberta com filtros contextuais, atributos dinâmicos e comparador inteligente (noindex quando filtrado)
  comparativos/[slug]/      # Comparativos lado a lado (A vs B)
  comparar/[slug]/          # Comparações múltiplas (3–5 modelos)
  para/[slug]/              # Produtos por necessidade (use-case)
  orcamento/[slug]/         # Produtos por orçamento / patamares técnicos
  alternativas/[slug]/      # Alternativas a produtos populares (delta)
  analises/[slug]/          # Análises individuais técnicas (fichas oficiais)
  selecoes/[slug]/          # Seleções editoriais e sazonais (com validade)
  guias/[slug]/             # Guias de compra educativos
  rankings/                 # Diretório filtrável de rankings
  sobre/ contato/           # Páginas institucionais e legais (sem anúncios)
  politica-de-privacidade/
  politica-de-cookies/
  termos-de-uso/
  divulgacao-de-afiliados/
  politica-editorial/
  opengraph-image.tsx       # Imagem OG gerada via next/og (Crivo Certo)
  icon.tsx apple-icon.tsx   # Favicons PNG gerados via next/og
  manifest.ts               # Web App Manifest (/manifest.webmanifest)
  robots.ts                 # robots.txt programático
  sitemap.ts                # sitemap.xml programático
  not-found.tsx error.tsx   # Recuperação amigável (sem anúncios)
  globals.css layout.tsx page.tsx
components/
  admin/                    # Painel administrativo client-side e login
  ads/                      # AdSenseScript, AdSlot, AdBanner, AdInFeed, AdInArticle, AdSidebar
  affiliates/               # AffiliateButton, AffiliateDisclosureBanner
  analytics/                # GoogleAnalytics (Consent Mode v2)
  brand/                    # BrandLogo SVG (5 variantes: primary, horizontal, compact, mono, icon — Crivo Certo 5.0)
  layout/                   # SiteHeader (busca sempre visível com autocomplete + dropdown Departamentos), SiteFooter (marinho #0F172A)
  privacy/                  # CookieConsentManager (compacto mobile), CookiePreferencesButton
  products/                 # ProductVisual (next/image ou 5 temas pastel por categoria)
  rankings/                 # ProductRankingCard, ComparisonTable, RankingCard
  search/                   # SearchForm (empilhamento 320px), SearchOverlay (Ctrl+K)
  seo/                      # JsonLd, Breadcrumbs, FaqAccordion (unificado)
  ui/                       # Componentes base shadcn/ui (ex: button.tsx)
data/                       # Fonte de verdade do MVP (validada por Zod)
  categorias.ts classificacao-produtos.ts comparativos.ts experiencias.ts guias.ts links-afiliados.ts lojas.ts paginas.ts produtos.ts rankings.ts taxonomia.ts
  affiliate-links-template.csv # Planilha modelo de 1.500 ofertas (500 x 3 lojas base) para importação CSV
lib/
  ads/config.ts             # Configuração estrita e validação do AdSense
  affiliates/
    providers/              # Adaptadores oficiais: mercadolivre, shopee, amazon, magalu, registry
    link-manager.ts         # Auditoria e cobertura de links afiliados
    csv-importer.ts         # Importação/validação CSV (, ou ;) com colunas opcionais de taxonomia sem auto-publicação
  affiliates.ts             # Facade compatível com allowlist, URLs oficiais e resolução de links
  analytics/                # Configuração GA4 e helpers seguros de eventos
  auth/
    admin.ts                # Wrapper server-side (cookies) para /admin
    session.ts              # Criptografia/sessão HMAC-SHA256 fail-closed (testável no Node)
  brand.ts                  # Configuração central da marca (Crivo Certo + NEXT_PUBLIC_SITE_NAME)
  catalogo.ts               # Consultas, busca sem acentos e checagem de integridade
  discovery.ts              # Motor universal de taxonomia, filtros dinâmicos, comparação contextual e blueprints de expansão
  editorial-themes.ts       # 6 temas editoriais ativos canônicos (navegação progressiva e cobertura mínima >= 9 guias / >= 9 listas)
  integrations/             # Camada modular de APIs públicas (types, registry, google-apis, editorial-images)
  normalizers/produto.ts    # Normalização de payloads do Mercado Livre
  rankings/
    draft-builder.ts        # Construtor semiautomático de rascunhos + checklist SEO
  seo/site.ts jsonld.ts     # Canonical URLs e builders JSON-LD XSS-safe
  services/mercadolivre.ts  # Integração opcional ML com timeout e fallback seguro
  storage/types.ts          # Contrato futuro para Supabase/Neon PostgreSQL (incluindo taxonomia e queryCatalogo)
  utils.ts                  # Helper `cn()`
  validators/               # Schemas Zod (`produto.ts`, `catalogo.ts`, `taxonomia.ts`)
db/schema.sql               # Blueprint PostgreSQL opcional (P2)
public/                     # Assets estáticos (limpo de SVGs padrão não usados)
tests/                      # 13 suítes automatizadas (57 testes) com `node --test`
proxy.ts                    # Proxy Next.js 16 (X-Robots-Tag noindex em /admin e /api)
vercel.json                 # Vercel Cron diário (/api/cron/check-catalog)
PROJECT_STATE.md            # Estado atual, problemas conhecidos e evidências de teste
DECISIONS.md                # Registro de decisões arquiteturais (ADRs D-###)
NEXT_STEPS.md               # Backlog priorizado (NS-###) com critérios de aceitação
SKILLS_CATALOG.md           # Índice completo das 15 Skills e fronteiras de atuação
```

### Skills Especializadas (`.agents/skills/` — índice completo em `SKILLS_CATALOG.md`)

Fonte única em `.agents/skills/<nome>/SKILL.md` (não duplicar em `.claude/skills/`). Carregue apenas as Skills relevantes à tarefa:

| Skill | Quando utilizar |
| :--- | :--- |
| `project-context` | Onboarding rápido, leitura progressiva e mapa do código real. |
| `project-continuity` | Retomar sessão, registrar ADRs, bloqueios e handoff (`PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`). |
| `nextjs-architecture` | Rotas App Router, Server/Client, Route Handlers, revalidação, `proxy.ts` e compatibilidade Next.js. |
| `premium-product-design` | Direção de arte, crítica honesta e 3 direções visuais antes de qualquer redesign. |
| `frontend-design` | Implementação editorial em Next.js/React/Tailwind v4 após direção aprovada. |
| `design-system` | Tokens CSS, paleta, tipografia, primitivas, estados e contraste WCAG AA. |
| `responsive-design` | Mobile-first, breakpoints, tabelas, touch targets (`44px`) e `scroll-mt-*`. |
| `ui-ux-audit` | Auditoria visual/UX no navegador real (ou fallback estático documentado). |
| `content-experiences` | Estruturas e regras para 10 formatos editoriais distintos. |
| `seo-editorial` | Metadados, canonical, sitemap, robots, JSON-LD, clusters e anticanibalização. |
| `conversion-design` | Jornada de escolha, cards, CTAs multilojas, transparência e separação AdSense. |
| `affiliate-integrations` | Provedores oficiais (ML, Shopee, Amazon, Magalu), allowlist HTTPS e importação CSV. |
| `adsense-monetization` | Slots manuais, `ads.txt`, Consent Mode v2, CLS e políticas AdSense. |
| `quality-assurance` | Gates (`tsc`, `lint`, `test`, `build`, smoke test), acessibilidade, segurança e evidências. |
| `vercel-operations` | Preflight de deploy, env vars, Cron, logs, `npm audit` e rollback. |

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
3. Documentação atualizada apenas com recursos realmente implementados, incluindo `PROJECT_STATE.md`, `NEXT_STEPS.md` e `DECISIONS.md` quando houver mudanças ou decisões relevantes.

Processo de deploy (detalhes em `VERCEL_DEPLOYMENT.md`):
- Conectar repositório GitHub à Vercel (framework preset: Next.js).
- Configurar variáveis de ambiente conforme `.env.example`.
- Publicar sem usar disco local para persistência; novos conteúdos são adicionados/validados em `data/` via Git.
- Após publicação: configurar domínio próprio, Search Console (`sitemap.xml`) e, somente com conteúdo consolidado, solicitar análise do Google AdSense com `ads.txt` válido.

## 13. Protocolo de Continuidade entre Sessões

Detalhamento completo em `.agents/skills/project-continuity/SKILL.md`:

- **Ao iniciar**: (1) ler `AGENTS.md`; (2) identificar a tarefa; (3) consultar `PROJECT_STATE.md`; (4) consultar `NEXT_STEPS.md` e ADRs relevantes em `DECISIONS.md`; (5) carregar apenas as Skills pertinentes (`SKILLS_CATALOG.md`); (6) inspecionar os arquivos alvo; (7) confirmar o estado real do código/Git; (8) continuar incrementalmente.
- **Durante**: trabalhar em pequenos passos, registrar decisões (`D-###`), rodar testes, evitar regressões e registrar bloqueios com evidência.
- **Ao finalizar**: atualizar `PROJECT_STATE.md`, `NEXT_STEPS.md`, `DECISIONS.md` (se aplicável), listar arquivos alterados, testes executados (comando + resultado + data) e pendências externas.
- **Regra inegociável**: arquivos de continuidade **não substituem** o código nem os testes; nenhuma tarefa é marcada como concluída sem evidência real.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
