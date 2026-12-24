@AGENTS.md

# CLAUDE.md — Guia para Agentes Claude

Este arquivo referencia diretamente `AGENTS.md` (fonte única de verdade). Siga rigorosamente todas as regras lá definidas.

## Skills e Continuidade

- **Fonte única**: as **15 Skills** ficam em `.agents/skills/<nome>/SKILL.md` (não existem cópias em `.claude/skills/` — ver `D-010`). Consulte `SKILLS_CATALOG.md` e leia por caminho **apenas** os `SKILL.md` relevantes à tarefa.
- **Início de sessão**: leia `AGENTS.md` → `PROJECT_STATE.md` → `NEXT_STEPS.md` (e ADRs pertinentes em `DECISIONS.md`) → Skills relevantes → confirme o estado real no código/Git antes de editar.
- **Fim de sessão**: atualize `PROJECT_STATE.md`, `NEXT_STEPS.md` e (quando houver decisão) `DECISIONS.md` com evidências reais de testes e pendências abertas.

## Resumo Rápido de Execução

- **Marca editorial**: **Crivo Certo** (configurável via `NEXT_PUBLIC_SITE_NAME`, fonte em `lib/brand.ts` e `components/brand/BrandLogo.tsx`; verificação oficial INPI/Registro.br pendente).
- **Arquitetura**: Next.js `16.5.3` App Router na raiz (`app/`, `components/`, `data/`, `lib/`, `db/`, `public/`, `tests/` — sem `src/`), React `19.2.4`, TypeScript strict, Tailwind CSS `v4`, shadcn/ui (`radix-nova` em `devDependencies`), Zod `4.6.7`.
- **Design editorial (`D-014` — *Caderno Técnico*)**: `Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`, modo editorial claro único (`#F7F5F0` Papel Algodão / `#EDEAE2` Pedra / `#111111` Nanquim / `#141413` Tinta Profunda / `#D6D1C7` filetes / `#A63429` Vermelho-Lacre), cantos vivos (`0–2px`), header em 1 faixa (`56px`) + Mega-Painel *Explorar* + `SearchOverlay`, `FaqAccordion` unificado, `ProductVisual` Prancheta Técnica e botões multilojas equilibrados (`>= 44px`).
- **10 formatos editoriais (`D-015`) + Plataforma Universal de Descoberta (`D-016`)**: Top 10, Top 5 (`/[categoria]/[slug]`), A vs B (`/comparativos/[slug]`), Guia de Compra (`/guias/[slug]`), Comparação Múltipla (`/comparar/[slug]`), Por Necessidade (`/para/[slug]`), Por Orçamento (`/orcamento/[slug]`), Alternativas (`/alternativas/[slug]`), Análise Individual Técnica (`/analises/[slug]`), Seleções Sazonais (`/selecoes/[slug]`), Departamentos (`/departamentos`, `/departamentos/[slug]` — 13 modelados, somente ativos indexados) e Explorador com Filtros Dinâmicos (`/explorar` — `noindex, follow` quando filtrado, zero filtros vazios, comparação contextual segura).
- **Automação de afiliados & APIs**: mapa central `data/links-afiliados.ts` + template `data/affiliate-links-template.csv` + guia `AFFILIATE_LINK_MAP.md`, adaptadores em `lib/affiliates/providers/` (`mercadolivre`, `shopee`, `amazon`, `magalu`), `link-manager.ts`, `csv-importer.ts`, `lib/rankings/draft-builder.ts`, camada modular de APIs públicas em `lib/integrations/` (`google-apis.ts`, `editorial-images.ts`, `registry.ts`), `vercel.json` (`/api/cron/check-catalog` protegido por `CRON_SECRET`) e revalidação via `/api/admin/revalidate`.
- **APIs Next.js 16**: consulte `node_modules/next/dist/docs/` antes de editar convenções do framework; `params`/`searchParams` são `Promise`; use `proxy.ts` (não `middleware.ts`).
- **Dados e persistência**: catálogo e conteúdo editorial validados por Zod em `data/`. Não use disco efêmero da Vercel para escrita em produção.
- **Monetização**: afiliados multilojas (`Mercado Livre`, `Shopee`, `Amazon`, `Magalu`) + **Google AdSense** (sem campanhas pagas do Google Ads).
- **Honestidade editorial**: nunca invente preços, descontos, estoque, estrelas, reviews, testes físicos, URLs de afiliados, IDs do AdSense/GA4 ou dados empresariais.
- **SEO**: `generateMetadata` com canonical/OG, `sitemap.ts` apenas com `status: "publicado"`, `robots.ts` bloqueando `/admin`, `/api`, `/buscar`, JSON-LD via `serializeJsonLd()`, e `notFound()` (HTTP 404 real) para rotas inexistentes.
- **Segurança & LGPD**: `/admin` e `/api/admin/*` fail-closed com HMAC-SHA256 + `timingSafeEqual`; cabeçalhos de segurança em `next.config.ts`; `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api` via `proxy.ts`; Consent Mode v2 (`denied` por padrão) + gerenciamento de cookies.
- **Performance**: Server Components por padrão, SSG para páginas editoriais, altura mínima nos slots AdSense (CLS ≤ 0,1), `next/image` quando houver imagens autorizadas.
- **Testes e validação**:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test`
  - `npm run build`
- **Sem deploy automático**: não faça deploy nem `git push` sem autorização explícita.
