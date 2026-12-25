# VISUAL_QA_REPORT.md — Auditoria Visual, Técnica e Responsiva (Crivo Certo 5.0)

> **Data**: `2026-12-25` · **Versão auditada**: Crivo Certo 5.0 (`D-017` — Next.js `16.5.3`)  
> **Política de honestidade**: nenhuma captura de navegador ou métrica Lighthouse foi inventada. O estado do ambiente de inspeção é registrado exatamente como verificado.

---

## 1. Gates Técnicos e Runtime Executados

| Gate | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| Limpeza de tokens `D-014` | `Select-String` em `app/` e `components/` | **`LEFTOVER_COUNT: 0`** | `2026-12-25` |
| TypeScript strict | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-25` |
| ESLint (`eslint-config-next@16.5.3`) | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-25` |
| Testes automatizados (12 suítes) | `npm test` | **`51/51` pass (`0` fail)** | `2026-12-25` |
| Build de produção | `npm run build` | **`EXIT 0` (`82/82` páginas estáticas/SSG)** | `2026-12-25` |
| Smoke test em runtime (`next start -p 3015`) | `.agents/skills/quality-assurance/scripts/smoke-test.ps1 -Port 3015 -BrandName "Crivo Certo"` | **`FAILURES COUNT: 0` (`47×200`, `11×404`, Cron `503`)** | `2026-12-25` |

---

## 2. Inspeção Visual em Navegador Real (`320px`, `390px`, `768px`, `1023px`, `1440px`)

- **Status**: **`BLOQUEADO` (fallback estático executado)**
- **Motivo verificado**: `Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` retornou **`False`** em `2026-12-25`.
- **Verificações estáticas confirmadas no código (fallback)**:
  - **Busca visível em 100% das larguras**: `md+` integrada na linha principal do `SiteHeader`; `< md` (`320px–767px`) em faixa dedicada logo abaixo do topo, evitando busca oculta no mobile.
  - **Alvos táteis**: botões primários, menu mobile, `AffiliateButton`, `SearchForm` e `FaqAccordion` com `min-h-[44px]` / `size-11`.
  - **Proteção de âncoras sob header sticky**: `scroll-mt-32` aplicado em `#produto-*`, `#resumo`, `#criterios`, `#comparativo`, `#lista`, `#faq`, `#conclusao`, `#patamar-*`, `#grupo-*` e seções de guias.
  - **Tabelas responsivas sem quebra em `320px`**: `ComparisonTable` com scroll horizontal + coluna fixa esquerda + indicador mobile; `ComparisonMatrixAB` com seletor `A vs B / Só A / Só B`; `MultiComparisonMatrix` com seletor de par no mobile (`< sm`).
  - **Contraste WCAG AA**: `#FACC15` sempre pareado com texto escuro (`#1F2937` / `#854D0E`), nunca texto branco; `#15803D` e `#C2410C` para textos em pílulas verde/coral; `#2563EB` com branco nos CTAs.
  - **Separação AdSense vs. Afiliados**: `AdSlot` em superfície neutra `slate-100` com rótulo explícito *"Publicidade"* e ausência total em páginas institucionais (`/sobre`, etc.), `/admin`, `/buscar`, `404` e `error` (validado no smoke test).

---

## 3. Como Desbloquear a Inspeção Visual Real (`NS-003`)

Abra o portal localmente com `npm run dev` (ou no Preview Deploy da Vercel após sincronizar o Git) e inspecione visualmente nas larguras `320px`, `390px`, `768px`, `1023px` e `1440px` — ou habilite `chrome://inspect/#remote-debugging` no Chrome para captura automatizada pelo agente.
