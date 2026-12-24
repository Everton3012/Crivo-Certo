# VISUAL_QA_REPORT.md — Auditoria Responsiva e Visual (NS-002 · Onda 1)

> **Data**: 2026-12-24 · **Decisão de referência**: [`DECISIONS.md` (`D-014`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md)  
> **Skills aplicadas**: `quality-assurance`, `ui-ux-audit`, `responsive-design`, `design-system`, `conversion-design`.

---

## 1. Status da Inspeção em Navegador Real (Honestidade Obrigatória)

- Checagem executada em `2026-12-24`:
  `Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` → **`False`**
- **Resultado**: a inspeção visual com screenshots reais em Chrome permanece **`BLOQUEADO`** neste ambiente porque o remote debugging não está ativado (`chrome://inspect/#remote-debugging`).
- **Nenhuma screenshot foi inventada ou simulada.** A validação abaixo combina auditoria estática de código/breakpoints (Procedimento B de `ui-ux-audit`) + smoke test em servidor de produção real (`next start -p 3015`).

---

## 2. Matriz de Validação por Resolução (Onda 1 — Estática + Runtime HTML)

| Resolução | Breakpoint | Arquitetura Onda 1 verificada em código | Status |
| :--- | :--- | :--- | :--- |
| **320px** | Small Mobile (`< sm`) | Header único `56px` (`BrandLogo compact` + botões `Busca` e `Menu` `44×44px`); drawer em 3 abas (`Categorias / Necessidades / Acervo`); `SearchForm` empilha verticalmente (`flex-col sm:flex-row`); `ComparisonTable` limita coluna sticky (`w-[144px] max-w-[152px]`) com fade lateral; `ComparisonMatrixAB` oferece seletor `A × B / Só A / Só B`; `CookieConsentManager` compacto em grade `2×2` | **VERIFICADO EM CÓDIGO** (aguarda navegador real) |
| **390px** | Mobile (`< sm`) | Zero `overflow-x` (body `overflow-x-clip`, tabelas em `overflow-x-auto`); alvos de toque `min-h-[44px]` em `AffiliateButton`, header, overlay e cookies; `ProductRankingCard` em fluxo aberto vertical sem caixas aninhadas | **VERIFICADO EM CÓDIGO** |
| **768px** | Tablet (`md`) | Header exibe `BrandLogo horizontal`, **`Explorar ▾`** (abre Mega-Painel de 3 colunas), `Rankings`, `Comparativos` e botão **`Buscar`** (abre `SearchOverlay`) — **zero gap de busca no tablet** | **VERIFICADO EM CÓDIGO** |
| **1023px** | Limite Tablet/Desktop | Mesma barra limpa `md` até `1023px`, com `Guias` acessível dentro de `Explorar` e promovido à barra principal em `1024px` (`lg:`) | **VERIFICADO EM CÓDIGO** |
| **1440px** | Desktop (`lg`/`xl`) | Capa assimétrica `8/4`, descoberta em grade `3×2` com filetes, rankings em índice tabular, Top 10 vs. Top 5 distintos, guias em `max-w-[65ch]` + `AdSidebar sticky top-24` (`96px` limpa o header de `56px` com `40px` de folga), âncoras `scroll-mt-24` | **VERIFICADO EM CÓDIGO** |

---

## 3. Tabela de Evidências Técnicas (2026-12-24 — Onda 1 + NS-004 + NS-006 + Expansão Universal D-016)

| Verificação | Comando / Método | Resultado Real | Data |
| :--- | :--- | :--- | :--- |
| Auditoria de segurança (produção) | `npm audit --omit=dev` (`next@16.5.3`, `zod@4.6.7`) | **`EXIT 0` (`found 0 vulnerabilities`)** | `2026-12-24` |
| TypeScript | `npx tsc --noEmit` | **`EXIT 0`** (0 erros) | `2026-12-24` |
| ESLint | `npm run lint` | **`EXIT 0`** (0 erros, 0 warnings) | `2026-12-24` |
| Testes automatizados | `npm test` (12 suítes, inclui `tests/taxonomia.test.ts` e `tests/experiencias.test.ts`) | **`50/50` pass** | `2026-12-24` |
| Build produção | `npm run build` (`Next.js 16.5.3`, `Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`) | **`EXIT 0` (`80/80` páginas estáticas/SSG)** | `2026-12-24` |
| Smoke test produção | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0`** (`45/45` 200, `10/10` 404 incl. `/departamentos/automotivo`, Cron `503`, `X-Robots-Tag`, `ads.txt`, `manifest`, zero `"Afiliados ML"`, zero `adsbygoogle` em `/sobre`) | `2026-12-24` |
| Limpeza visual ("card soup") | Contagem estática (Onda 1 + 6 formatos + `/explorar` + `/departamentos`) | **`0` `rounded-xl/2xl/full`, `0` gradientes decorativos, `0` sombras, `0` pills (`NEW_FORMAT_SMELL_HITS=0`, `DISCOVERY_SMELL_HITS=0`)** | `2026-12-24` |
| QA visual em Chrome real | `DevToolsActivePort` check | **`BLOQUEADO`** (`False` — habilitar em `chrome://inspect/#remote-debugging` ou validar via Preview Deploy) | `2026-12-24` |
