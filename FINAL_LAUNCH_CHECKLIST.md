# FINAL_LAUNCH_CHECKLIST.md — Checklist Definitivo de Lançamento (Master 9.0)

> **Data**: 2026-12-26  
> **Legenda de status**: `PRONTO TECNICAMENTE` · `PRONTO PARA CONFIGURAÇÃO` · `PENDENTE DE APROVAÇÃO` · `PRONTO PARA PUBLICAÇÃO` · `MONETIZAÇÃO ATIVA`

---

## 1. Produto, Catálogo e Conteúdo (Preservados)

- [x] **Catálogo existente preservado** (`500` produtos reais, `18/18` departamentos, `23` categorias, `27` subcategorias, `63` `TipoProduto`) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Guias e rankings preservados** (`54` guias, `129` rankings publicados + 1 rascunho, `168` listas/experiências) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Rebranding preservado** (*Revista Noturna* Dark-First `D-019` + toggle Light) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Links de afiliados preservados** (`499/500` ML `crivocerto`, `0` duplicatas, `0` inválidos; Amazon/Magalu automáticas via env; Shopee oculta) — `MONETIZAÇÃO ATIVA` (no ambiente com envs) / `PRONTO PARA PUBLICAÇÃO`

## 2. Monetização Publicitária

- [x] **Monetização alternativa preparada** (**Adsterra** Display & Native em `lib/ads/engine.ts` com exclusividade mútua) — `PRONTO TECNICAMENTE`
- [ ] **Rede publicitária aprovada e código oficial configurado** (Adsterra ou AdSense) — `PENDENTE DE APROVAÇÃO`
- [x] **Formatos intrusivos desativados** (popunders, redirects, social bar/pop-ups e push bloqueados) — `PRONTO TECNICAMENTE`
- [x] **AdSense preparado** (`AdSenseScript` + 8 slots + consentimento LGPD) — `PRONTO PARA CONFIGURAÇÃO` / `PENDENTE DE APROVAÇÃO`
- [x] **`/ads.txt` validado** (dinâmico, IAB regex, deduplicação, zero IDs falsos) — `PRONTO PARA CONFIGURAÇÃO`

## 3. SEO, Indexação e Buscadores

- [x] **`/robots.txt` validado** (permite `/`, bloqueia `/admin`, `/api/`, `/buscar`, declara `Sitemap:`) — `PRONTO PARA PUBLICAÇÃO`
- [x] **`/sitemap.xml` validado** (`283` URLs, `lastmod` real, exclui draft/admin/api/buscar/indexnow-key) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Canonicals revisados** (`NEXT_PUBLIC_SITE_URL` antes do build na Vercel) — `PRONTO PARA CONFIGURAÇÃO`
- [x] **Dados estruturados validados** (`888` blocos JSON-LD em `283` HTMLs, `0` erros, `0` preços/ratings falsos) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Search Console preparado** (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) — `PRONTO PARA CONFIGURAÇÃO`
- [x] **Bing Webmaster preparado** (`NEXT_PUBLIC_BING_SITE_VERIFICATION` → `msvalidate.01`) — `PRONTO PARA CONFIGURAÇÃO`
- [x] **IndexNow configurado no código** (`lib/seo/indexnow.ts`, `/indexnow-key.txt`, `/api/admin/indexnow`, `npm run seo:indexnow`) — `PRONTO PARA CONFIGURAÇÃO`

## 4. Privacidade, Performance, Segurança e Deploy

- [x] **Privacidade revisada** (LGPD, Consent Mode v2, ACEITAR/REJEITAR/PERSONALIZAR, bloqueio real de scripts de anúncios sem consentimento) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Páginas institucionais íntegras** (7 páginas, sem anúncios, sem dados empresariais falsos) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Performance preparada** (`305/305` SSG, `min-h` reservado para CLS, zero scripts publicitários não consentidos; Lighthouse em produção pendente pós-deploy) — `PRONTO TECNICAMENTE`
- [x] **Build e testes aprovados** (`tsc EXIT 0`, `lint EXIT 0`, `npm test 64/64`, `npm audit 0`, `npm run build 305/305`) — `PRONTO PARA PUBLICAÇÃO`
- [x] **Nenhum erro crítico conhecido** — `PRONTO PARA PUBLICAÇÃO`
- [x] **Vercel preparada** (`vercel.json`, `.env.example` atualizado, zero escrita em disco) — `PRONTO PARA CONFIGURAÇÃO`
- [ ] **Verificação visual em browser (320–1440px, Dark/Light) + Lighthouse real + commit/push/deploy** — `PENDENTE AÇÃO DO PROPRIETÁRIO`
