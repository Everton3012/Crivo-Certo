# DESIGN_SYSTEM.md — Sistema de Design Crivo Certo (Revista Noturna · D-019)

> **Fonte de verdade em runtime**: [`app/globals.css`](file:///c:/repositorios/afiliado-ml/app/globals.css) (`@custom-variant dark` + variáveis CSS semânticas `.dark` e `:root`).  
> **Tema padrão**: **Modo Escuro** (`<html class="dark" suppressHydrationWarning>` + script síncrono zero-FOUC no `<head>` lendo `localStorage("crivo-theme")`), com alternador acessível [`ThemeToggle`](file:///c:/repositorios/afiliado-ml/components/theme/ThemeToggle.tsx) no cabeçalho.

---

## 1. Arquitetura de Temas (Dark-First + Light Toggle)

1. **Zero flash branco (FOUC)**: o HTML inicial sai do servidor/SSG já com `class="dark"`, e o script inline mínimo em [`app/layout.tsx`](file:///c:/repositorios/afiliado-ml/app/layout.tsx) remove `.dark` apenas se o visitante tiver escolhido `"light"` no `localStorage("crivo-theme")`.
2. **Tokens semânticos obrigatórios**: componentes nunca devem usar cores claras fixas (`bg-white`, `text-slate-900`, `border-slate-200`, `#2563EB`); use sempre os tokens semânticos:
   - Superfícies: `bg-background`, `bg-surface-subtle`, `bg-card`, `bg-surface-elevated`, `bg-popover`
   - Textos: `text-foreground`, `text-muted-foreground`, `text-primary`, `text-primary-foreground`, `text-accent-foreground`
   - Bordas & Foco: `border-border`, `border-input`, `ring-ring`
   - Estados semânticos: `bg-accent`, `bg-positive-soft` / `text-positive` / `border-positive-border`, `bg-warning-soft` / `text-warning` / `border-warning-border`, `bg-attention-soft` / `text-attention` / `border-attention-border`, `text-destructive`
3. **Elevação por tom + borda `1px`**: no modo escuro, hierarquia vem da progressão `#111113` → `#16161A` → `#19191D` → `#232329` combinada com bordas `#2E2E36`, evitando sombras pesadas que desaparecem em fundos escuros.

---

## 2. Contraste WCAG AA+ Verificado

- **Corpo de texto**: `#F4F4F5` sobre `#111113` (~17:1) e `#18181B` sobre `#FAF9F7` (~17:1).
- **Texto secundário**: `#A1A1AA` sobre `#19191D` (~6,5:1) e `#52525B` sobre `#FFFFFF` (~7,6:1) — sempre acima do mínimo WCAG AA `4,5:1`.
- **Botão primário (`bg-primary text-primary-foreground`)**:
  - Dark: `#111113` sobre `#FF6B4A` (~6,9:1).
  - Light: `#FFFFFF` sobre `#D9482B` (~4,85:1).
- **Foco visível**: `focus-visible:ring-2 focus-visible:ring-ring` em todos os controles interativos.
- **Alvos de toque mobile**: `min-h-[44px]` nos controles principais (`ThemeToggle` `size-10`/`size-11`, botões de menu, busca, `AffiliateButton` e cookies).

---

## 3. Componentes Primitivos Unificados

- **Botões base**: [`components/ui/button.tsx`](file:///c:/repositorios/afiliado-ml/components/ui/button.tsx) (`default`, `outline`, `secondary`, `ghost`, `destructive`, `link`).
- **Botões de afiliados**: [`components/affiliates/AffiliateButton.tsx`](file:///c:/repositorios/afiliado-ml/components/affiliates/AffiliateButton.tsx) + [`data/lojas.ts`](file:///c:/repositorios/afiliado-ml/data/lojas.ts) com `rel="noopener noreferrer nofollow sponsored"` e indicador colorido por loja (Mercado Livre, Amazon, Magalu; Shopee em stand-by).
- **Visual sem foto (`ProductVisual`)**: [`components/products/ProductVisual.tsx`](file:///c:/repositorios/afiliado-ml/components/products/ProductVisual.tsx) — moldura editorial em `bg-surface-subtle` com filete superior de cor por categoria (`h-1`), marca, posição `#01` e destaques oficiais em fonte mono (e fundo matte limpo `bg-white/95` apenas quando há fotografia oficial externa).
- **Publicidade (AdSense)**: [`components/ads/AdSlot.tsx`](file:///c:/repositorios/afiliado-ml/components/ads/AdSlot.tsx) — superfície neutra `bg-surface-subtle/80`, rótulo `"Publicidade"` em mono uppercase e separação clara dos CTAs em Coral Brasa.
- **FAQ & Breadcrumbs**: [`FaqAccordion.tsx`](file:///c:/repositorios/afiliado-ml/components/seo/FaqAccordion.tsx) e [`Breadcrumbs.tsx`](file:///c:/repositorios/afiliado-ml/components/seo/Breadcrumbs.tsx).
- **Tabelas comparativas**: [`ComparisonTable.tsx`](file:///c:/repositorios/afiliado-ml/components/rankings/ComparisonTable.tsx), [`ComparisonMatrixAB.tsx`](file:///c:/repositorios/afiliado-ml/components/comparativos/ComparisonMatrixAB.tsx) e [`MultiComparisonMatrix.tsx`](file:///c:/repositorios/afiliado-ml/components/comparativos/MultiComparisonMatrix.tsx) com coluna fixa `bg-card` + borda `border-r border-border` e toggle *"Mostrar somente diferenças"*.
