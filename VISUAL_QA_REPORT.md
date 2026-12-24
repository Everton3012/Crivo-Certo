# VISUAL_QA_REPORT.md — Auditoria Responsiva e Visual (Missão 4.0)

> Data de referência: 24/12/2026  
> Metodologia aplicada: Skills [`ui-ux-audit`](file:///c:/repositorios/afiliado-ml/.agents/skills/ui-ux-audit/SKILL.md), [`responsive-design`](file:///c:/repositorios/afiliado-ml/.agents/skills/responsive-design/SKILL.md), [`design-system`](file:///c:/repositorios/afiliado-ml/.agents/skills/design-system/SKILL.md) e [`conversion-design`](file:///c:/repositorios/afiliado-ml/.agents/skills/conversion-design/SKILL.md).

---

## 1. Status da Inspeção em Navegador Real (Transparência Total)

- Verificação executada:
  `Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` → **`False`**
- **Resultado**: a captura visual automatizada no Chrome (screenshots reais) permanece **BLOQUEADA / NÃO EXECUTADA** neste ambiente porque o remote debugging não está habilitado no Chrome do usuário.
- **Nenhuma screenshot foi fabricada ou simulada.**
- **Como habilitar em 1 passo para inspeção visual real**: abra `chrome://inspect/#remote-debugging` no Chrome, ative o remote debugging e reexecute a auditoria com `node node_modules\next\dist\bin\next start -p 3005`.

Conforme o **Procedimento B (Fallback Estático Documentado)** da Skill `ui-ux-audit`, foi executada auditoria estática completa do JSX/Tailwind/CSS + verificação de HTML e cabeçalhos em servidor de produção real (`next start -p 3015`).

---

## 2. Matriz de Auditoria por Resolução (Estática + Runtime HTML)

| Resolução | Faixa / Breakpoint | Problemas P0/P1 anteriores | Correção aplicada na Missão 4.0 | Status |
| :--- | :--- | :--- | :--- | :--- |
| **320px** | Small Mobile (`< sm`) | Input de busca espremido; coluna sticky sem limite na tabela comparativa; banner de cookies alto; CTAs `compact` ~34px | `SearchForm size="lg"` empilha `flex-col sm:flex-row` (`w-full min-h-[44px]`); `ComparisonTable` limita coluna fixa (`w-[136px] max-w-[144px]`) + aviso de rolagem + fade lateral; `CookieConsentManager` compacto em grade `2×2`; `AffiliateButton` e controles do header em `min-h-[44px]` / `size-11` | **CORRIGIDO EM CÓDIGO** (aguarda confirmação visual em browser real) |
| **390px** | Mobile (`< sm`) | Alvos de toque abaixo de 44px; FAQ inconsistente; excesso de cores competindo nos botões | `SiteHeader` com `BrandLogo compact`, ícones `size-11`, categorias `min-h-[38px]` + fade direito; `FaqAccordion` unificado (`min-h-[48px]`); botões multilojas com ponto identificador da loja e altura `44px`; `ProductVisual` com 5 temas por categoria | **CORRIGIDO EM CÓDIGO** |
| **768px** | Tablet (`md`) | **P0-1: Busca completamente oculta** entre `768px` e `1023px` | Adicionado botão **Buscar** (`hidden md:inline-flex lg:hidden min-h-[44px]`) que abre gaveta inline `#tablet-search-drawer` com `SearchForm autoFocus` | **CORRIGIDO EM CÓDIGO** |
| **1023px** | Limite Tablet/Desktop | Mesmo vão `md:hidden` vs `hidden lg:block` | Gaveta de busca visível até `1023px`; em `1024px` (`lg:`) assume a barra inline no header | **CORRIGIDO EM CÓDIGO** |
| **1440px** | Desktop (`lg`/`xl`) | `AdSidebar` `top-24` próximo ao header sticky; `.dark` órfão; falta de hierarquia editorial | `Source Serif 4 + Plus Jakarta Sans`, bandas alternadas `#FAF8F4` / `#FFFFFF` / `#182026`, `AdSidebar` em `sticky top-32`, âncoras `scroll-mt-32`, `#ad-container-*` em todos os slots com `my-8` | **CORRIGIDO EM CÓDIGO** |

---

## 3. Checklist de Qualidade e Acessibilidade Verificado

- [x] **Âncoras sob cabeçalho sticky (P0-2)**: todas as seções `#id` em Rankings e Guias usam `scroll-mt-32` (`128px`), acima da altura do header de 2 camadas (~`108px`).
- [x] **Rota ativa e wayfinding**: `SiteHeader` usa `usePathname()` e aplica `aria-current="page"` em links principais e categorias ativas.
- [x] **Contraste WCAG AA**: `text-slate-400` / `placeholder:text-slate-400` eliminados de `SearchForm`, `Breadcrumbs` e `AdSlot`; `--muted-foreground: #4B5762` (> 7:1 em branco e creme).
- [x] **Separação Anúncios vs. Afiliados**: todos os slots AdSense possuem `#ad-container-*`, rótulo `"Publicidade"`, borda neutra e `my-8`. Zero `adsbygoogle` em `/sobre` e páginas institucionais.
- [x] **Limpeza de `.dark`**: bloco `.dark` órfão removido de `app/globals.css` e classes `dark:*` removidas de `components/ui/button.tsx`; `color-scheme: light` explícito.
- [x] **Runtime Smoke Test (porta `3015`)**:
  - `27/27` rotas públicas/técnicas retornaram HTTP `200` (incluindo `/icon`, `/apple-icon`, `/opengraph-image`, `/manifest.webmanifest`, `/sitemap.xml`, `/robots.txt`, `/ads.txt`).
  - `2/2` rotas inválidas/rascunho retornaram HTTP `404` real.
  - `/api/cron/check-catalog` retornou HTTP `503` (fail-closed sem `CRON_SECRET`).
  - `/admin` e `/api/health` confirmaram `X-Robots-Tag: noindex, nofollow`.
  - HTML de `/`, `/sobre` e `/casa-e-cozinha/melhores-air-fryers` confirmou **`Crivo Certo`**, zero vazamento de **`Afiliados ML`**, `rel="noopener noreferrer nofollow sponsored"`, checklist pré-compra e aviso mobile de rolagem da tabela.
- [ ] **Screenshots reais em `320/390/768/1023/1440px` + métricas Lighthouse/CWV reais**: **PENDENTE** (depende de Chrome com remote debugging ativo ou Preview Deploy na Vercel).
