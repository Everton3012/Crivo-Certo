# DESIGN_SYSTEM.md — Design System Crivo Certo 5.0 (`D-017`)

> **Status**: Implementado e validado em gates técnicos (`2026-12-25`) — substitui integralmente o antigo sistema *Caderno Técnico* (`D-014`).  
> **Tokens CSS**: [`app/globals.css`](file:///c:/repositorios/afiliado-ml/app/globals.css) · **Cores JS**: [`lib/brand.ts`](file:///c:/repositorios/afiliado-ml/lib/brand.ts)

---

## 1. Tipografia (`next/font/google` em `app/layout.tsx`)

Apenas **2 famílias tipográficas** (fontes variáveis sem array manual de pesos, garantindo compatibilidade total com Turbopack no Next.js `16.5.3`):

1. **Plus Jakarta Sans** (`--font-display`, classe `.font-heading`): títulos, logotipo, subtítulos de cards e destaques.
2. **Nunito Sans** (`--font-sans-ui`, padrão do `body`): corpo de texto, botões, formulários, tabelas, filtros e rodapé.

---

## 2. Cores Semânticas e Contraste WCAG AA

| Token / Uso | Cor | Contraste e Regra |
| :--- | :--- | :--- |
| Fundo (`--background`) | `#F8FAFC` | Canvas leve que destaca cards brancos |
| Superfície (`--card`) | `#FFFFFF` | Bordas `border-slate-200` (`#E2E8F0`), `shadow-2xs` |
| Texto principal (`--foreground`) | `#1F2937` | Contraste > 13:1 em `#FFFFFF` e `#F8FAFC` |
| Texto secundário (`--muted-foreground`) | `#475569` | Contraste > 7:1 em `#FFFFFF` |
| Primária (`--primary`) | `#2563EB` (`hover #1D4ED8`) | Texto branco `#FFFFFF` (> 4.5:1) |
| Sucesso / Positivo | `#16A34A` (texto `#15803D` em `#F0FDF4`) | Evitar texto verde claro sobre branco |
| Destaque / Selo `#1` | `#FACC15` (texto `#1F2937` ou `#854D0E` em `#FEFCE8`) | **Nunca** usar texto branco sobre amarelo |
| Acento / Atenção / Kits | `#F97360` (texto `#C2410C` em `#FFF1EE`) | Contraste AA garantido com `#C2410C` |
| Rodapé | `#0F172A` | Texto `#FFFFFF` / `slate-300` + destaques `#FACC15` |

---

## 3. Raios, Elevação e Espaçamento

- **Cards e contêineres**: `rounded-2xl` (`16px`) ou `rounded-3xl` em banners hero/destaque, com borda leve `border-slate-200` e sombra discreta `shadow-2xs` (`hover:shadow-md`).
- **Botões e inputs**: `rounded-xl` (`12px`), altura mínima de toque `min-h-[44px]` em ações principais e mobile.
- **Pílulas e chips de filtro**: `rounded-full` com `min-h-[34px]`–`min-h-[40px]`.
- **Prose editorial**: classe `.guide-prose` em `app/globals.css` para guias e páginas institucionais (legibilidade `1.75` line-height, links em `#2563EB`).
- **Âncoras sob header sticky**: `scroll-mt-32` em todos os `#produto-*`, `#criterios`, `#comparativo`, `#faq`, `#patamar-*` e `#grupo-*` (acomoda com folga o header mobile com busca sempre visível).

---

## 4. Primitivas e Separação Monetária

- **Botões de Afiliados** (`components/affiliates/AffiliateButton.tsx`): `rounded-xl`, `min-h-[44px]`, ênfase primária azul (`#2563EB`) ou secundária branca com indicador de cor da loja (Mercado Livre, Shopee, Amazon, Magalu), sempre com `rel="noopener noreferrer nofollow sponsored"` e ícone externo.
- **Blocos Google AdSense** (`components/ads/AdSlot.tsx`): fundo neutro `slate-100`, borda pontilhada `border-slate-300`, rótulo explícito *"Publicidade"* e altura mínima reservada para proteger CLS ≤ 0,1 — visualmente inconfundível frente aos botões de afiliados. Retorna `null` em produção sem env válida.
- **Cartão Visual de Produto** (`components/products/ProductVisual.tsx`): 5 temas pastel por categoria, ícone ilustrativo, selo `#1` amarelo e legenda honesta *"Resumo da ficha oficial"* quando não há foto autorizada.
- **Zero resíduos do sistema anterior**: auditoria estática confirmou `LEFTOVER_COUNT: 0` para tokens antigos (`#F7F5F0`, `#EDEAE2`, `#A63429`, `#141413`, `font-editorial`, `rubric`, `font-mono-tech`, `editorial-prose`) em `app/` e `components/`.
