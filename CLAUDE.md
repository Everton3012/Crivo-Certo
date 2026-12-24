@AGENTS.md

# CLAUDE.md — Guia para Agentes Claude

Este arquivo referencia diretamente `AGENTS.md` (fonte única de verdade). Siga rigorosamente todas as regras lá definidas.

## Resumo Rápido de Execução

- **Arquitetura**: Next.js `16.2.4` App Router na raiz (`app/`, `components/`, `data/`, `lib/`, `db/`, `public/`, `tests/` — sem `src/`), React `19.2.4`, TypeScript strict, Tailwind CSS `v4`, shadcn/ui (`radix-nova` em `devDependencies`), Zod `4.3.6`.
- **Automação de afiliados**: adaptadores em `lib/affiliates/providers/` (`mercadolivre`, `shopee`, `amazon`, `magalu`), `link-manager.ts`, `csv-importer.ts`, `lib/rankings/draft-builder.ts`, `vercel.json` (`/api/cron/check-catalog` protegido por `CRON_SECRET`) e revalidação via `/api/admin/revalidate`.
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
