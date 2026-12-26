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
- **Design System vigente (`D-019` — Revista Noturna, Dark-First)**: Modo Escuro como padrão (`#111113` Carvão Quente, `#19191D` Card, `#232329` Elevado, `#2E2E36` Borda, `#F4F4F5` / `#A1A1AA` Texto, assinatura **Coral Brasa `#FF6B4A`**, Menta `#4ADE80`, Dourado `#FBBF24`) + alternador `ThemeToggle` para Modo Claro (`#FAF9F7` / `#FFFFFF` / `#18181B` / `#D9482B`) com zero FOUC; fontes `Space Grotesk` + `DM Sans` + `JetBrains Mono`. Substituiu visualmente `D-017`.
- **Formatos editoriais (`D-015`) + Plataforma Universal (`D-016` / `D-017` / `D-020`)**: Top 10, Top 5 (`/[categoria]/[slug]`), A vs B (`/comparativos/[slug]`), Guia de Compra (`/guias/[slug]` — **54 guias**, 9 por tema nos 6 temas de `lib/editorial-themes.ts`), Comparação Múltipla (`/comparar/[slug]`), Por Necessidade (`/para/[slug]`), Por Orçamento (`/orcamento/[slug]`), Alternativas (`/alternativas/[slug]`), Análise Individual (`/analises/[slug]`), Kits & Presentes (`/selecoes/[slug]`), Departamentos (`/departamentos`, `/departamentos/[slug]` — **18/18 ativos**), **23 categorias**, **27 subcategorias**, **63 `TipoProduto`**, **500 produtos reais** (`100%` em rankings publicados), **129 rankings publicados** (+1 rascunho), **168 listas/experiências** e Explorador dinâmico (`/explorar` — `noindex, follow` quando filtrado).
- **Automação de afiliados & APIs**: mapa central `data/links-afiliados.ts` (`121/500` ML ativos sob etiqueta **`crivocerto`**) + template `data/affiliate-links-template.csv` (`1.500` linhas) + `data/ml-lote-pendentes.txt` (`379` pendentes) + `AFFILIATE_LINK_MIGRATION.md`, adaptadores em `lib/affiliates/providers/` (`mercadolivre`, `shopee` em stand-by, `amazon`, `magalu`), `batch-workflow.ts` (incl. `--all`), `link-manager.ts`, `csv-importer.ts`, `lib/rankings/draft-builder.ts`, camada modular de APIs públicas em `lib/integrations/` (`google-apis.ts`, `editorial-images.ts`, `registry.ts`), `vercel.json` (`/api/cron/check-catalog` protegido por `CRON_SECRET`) e revalidação via `/api/admin/revalidate`.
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
