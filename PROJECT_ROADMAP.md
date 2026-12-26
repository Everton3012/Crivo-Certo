# PROJECT_ROADMAP.md — Roadmap Comercial Crivo Certo (ex-Afiliados ML)

Este documento separa o que foi **implementado e testado** no MVP comercial (P0 e P1) das melhorias planejadas para pós-lançamento (P2 e P3).

---

## P0 — Funcionamento, Segurança, Build e Base de Monetização (Concluído tecnicamente)

- [x] Correção da fonte circular `--font-sans` em `app/globals.css`.
- [x] Blindagem de `lib/services/mercadolivre.ts` (`buscarProdutosMlSeguro` com token OAuth opcional e timeout de 5s) para impedir HTTP 500 por bloqueios 403/PolicyAgent da API pública do Mercado Livre.
- [x] Retorno real de HTTP 404 (`notFound()`) em rotas inválidas e rascunhos não publicados.
- [x] Remoção de preços/textos de debug legados em páginas de ranking e preservação das 3 rotas antigas (`/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`).
- [x] Painel `/admin` e rotas `/api/admin/*` operando em modo **fail-closed** com HMAC-SHA256 e comparação em tempo constante (`timingSafeEqual`).
- [x] Cabeçalhos de segurança em `next.config.ts` e `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api` via `proxy.ts`.
- [x] Verificação de tipos (`tsc`), ESLint, testes automatizados (`20/20`), build de produção (`48/48` páginas) e smoke test local aprovados.

> **Pendência de segurança antes de escalar**: revisar advisories do `npm audit --omit=dev` (detalhado em `VERCEL_DEPLOYMENT.md` e `FINAL_PROJECT_REPORT.md`), incluindo atualização minor sugerida de `next@16.2.4` → `16.5.3`, `zod@4.3.6` → `>=4.6.6` e movimentação de `shadcn` para `devDependencies`.

---

## P1 — MVP Comercial, SEO Técnico, Afiliados e Preparação AdSense (Concluído tecnicamente)

- [x] Criação e alinhamento de `AGENTS.md`, `GEMINI.md` e `CLAUDE.md`.
- [x] Home editorial profissional com busca, rankings populares, categorias, guias, comparativos e bloco de metodologia transparente.
- [x] Sistema de rankings Top 10 / curados multilojas (47 produtos reais, 9 rankings publicados + 1 rascunho de validação).
- [x] Motor multilojas (`lib/affiliates.ts`) com allowlist de domínios HTTPS (`Mercado Livre`, `Shopee`, `Amazon`, `Magalu` em stand-by) e fallback transparente para busca oficial.
- [x] 8 categorias ativas (zero categorias vazias), 5 guias de compra, 3 comparativos e busca SSR (`/buscar`).
- [x] SEO técnico completo: `generateMetadata` com canonical e OG, `sitemap.ts` (exclui rascunhos e `/admin`), `robots.ts`, `opengraph-image.tsx`, breadcrumbs e JSON-LD XSS-safe (`Organization`, `WebSite`, `BreadcrumbList`, `Article`, `ItemList` sem preços/avaliações fictícias, `FAQPage`).
- [x] 7 páginas institucionais e LGPD (sem anúncios) + `CookieConsentManager` + Consent Mode v2 (`denied` por padrão).
- [x] Arquitetura Google AdSense completa (`AdSenseScript`, `AdSlot`, `AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`) com **8 slots** (incluindo `category_mid`) + estratégia híbrida documentada + endpoint `/ads.txt` dinâmico sem IDs fictícios.
- [x] Missão Master 2.0: pesquisa de concorrentes (`COMPETITOR_RESEARCH.md`), estratégia Modelo C (`PRODUCT_STRATEGY.md`), design system (`DESIGN_SYSTEM.md`), redesign completo (header 2 camadas, home editorial com destaques e conteúdos recentes, rankings com Top 3 Spotlight + tabela comparativa acima da lista + guia integrado).
- [x] Limpeza segura: 5 SVGs obsoletos do starter removidos de `public/`, dependência não usada `next-seo` removida, `shadcn` movido para `devDependencies`, `!.env.example` liberado no `.gitignore`.
- [x] Arquitetura modular de afiliados (`lib/affiliates/providers/*` para ML, Shopee Open API GraphQL, Amazon ASIN/tag + Creators API e Magalu), Gerenciador de Links, Importador CSV (`;` / `,`), Construtor semiautomático de rankings com checklist SEO, Vercel Cron diário fail-closed (`vercel.json` + `/api/cron/check-catalog`), revalidação on-demand (`/api/admin/revalidate`) e blueprint SQL (`db/schema.sql`).
- [x] Missão Master 4.0: rebranding configurável (`Crivo Certo` em `lib/brand.ts`, `BrandLogo` SVG 5 variantes, `/icon`, `/apple-icon`, `/manifest.webmanifest`, `/opengraph-image`), 5 correções P0 e padronizações P1 (`FaqAccordion`, rota ativa, contraste WCAG AA, cookies compactos mobile, `#ad-container-*` + `my-8`), redesign editorial completo (`Source Serif 4 + Plus Jakarta Sans`, paleta quente `#FAF8F4`/`#0F4C5C`/`#2D6A4F`/`#182026`/`#C85A3A`), `ProductVisual` com 5 temas por categoria, limpeza do `.dark` órfão e camada modular `lib/integrations/` (GSC API, GA4 Data API, Pexels/Unsplash opcionais editoriais).
- [x] Documentação operacional completa (19 documentos sincronizados com código real, incluindo `BRAND_IDENTITY.md`, `REDESIGN_REPORT.md`, `VISUAL_QA_REPORT.md` e `API_INTEGRATIONS.md`).
- [x] Missão Master 6.0 (`D-020`, `2026-12-26`): catálogo escalado para **500 produtos reais verificáveis**, **18/18 departamentos ativos**, **23 categorias**, **27 subcategorias**, **63 `TipoProduto`**, **129 rankings publicados** (+1 rascunho), **54 guias de compra** (9 por tema nos 6 temas de `lib/editorial-themes.ts`), **168 listas/experiências**, **121/500** links curtos oficiais Mercado Livre sob etiqueta **`crivocerto`** (`46` migrados + `75` novos; `379` pendentes em 16 blocos), `1.500`-row CSV, `57/57` testes, `npm audit --omit=dev: 0 vulnerabilities`, `304/304` rotas SSG e `smoke-test.ps1 FAILURES COUNT: 0`. Relatórios em `LAUNCH_EXECUTION_TRACKER.md`, `CATALOG_EXPANSION_REPORT.md`, `AFFILIATE_LINK_MIGRATION.md`, `CONTENT_EXPANSION_REPORT.md` e `LAUNCH_READINESS_REPORT.md`.

### Pendências Externas para Lançamento (P1 do Proprietário)

- [ ] Definir domínio próprio e publicar o repositório na Vercel.
- [ ] Configurar variáveis de ambiente reais (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`).
- [ ] Verificar propriedade no Google Search Console e enviar `/sitemap.xml`.
- [ ] Cadastrar credenciais reais quando disponíveis (`SHOPEE_APP_ID`, `SHOPEE_APP_SECRET`, `AMAZON_ASSOCIATE_TAG`, e futuramente Creators API após 10 vendas/30 dias).
- [ ] Executar inspeção visual manual/Chrome DevTools em `1440px`, `768px`, `390px` e `320px` (bloqueada neste ambiente por ausência de remote debugging ativo no Chrome).
- [ ] Solicitar aprovação do Google AdSense somente após publicação e consolidação de conteúdo/tráfego, configurando `NEXT_PUBLIC_ADSENSE_ENABLED=true`, `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` e Slot IDs reais.

---

## P2 — Melhorias Pós-Lançamento (Não iniciadas)

- Novos clusters comerciais (ex.: smartwatches, monitores, cafeteiras italianas/moedores, microfones USB, cadeiras ergonômicas, pets e ferramentas).
- Substituição progressiva de cards tipográficos por imagens oficiais licenciadas/autorizadas com `next/image`.
- Automação de auditoria de links quebrados e checagem periódica de especificações.
- Integração com **Vercel Analytics** / relatórios customizados no GA4 (funil de cliques por loja e ranking).
- Migração opcional do catálogo para CMS headless ou banco gerenciado (ex.: Postgres/Supabase) caso o volume de editores ultrapasse o fluxo Git.
- Revisão de dependências (`next`, `zod`, `shadcn` em `devDependencies`) e eventual upgrade para `type: "module"` no `package.json` para remover aviso cosmético do Node.

---

## P3 — Funcionalidades Futuras (Fora do escopo do MVP)

- Histórico de preços reais (somente se houver API oficial autorizada de parceiros).
- Contas de usuário, listas de favoritos e alertas.
- Newsletter editorial com double opt-in (LGPD).
- Dashboard externo consolidando receitas reais importadas de relatórios oficiais dos programas de afiliados e AdSense.
