# REDESIGN_REPORT.md — Relatório da Onda 1 (NS-002 · Caderno Técnico)

> **Data**: 2026-12-24 · **Decisão registrada**: [`DECISIONS.md` (`D-014`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md)  
> **Escopo executado**: Onda 1 completa (Design System, Navegação 1 faixa + Explorar + Busca Overlay, Nova Home, Top 10 vs. Top 5 distintos, Guia de Compra, Comparação A vs B). Ondas 2 e 3 (novos formatos/rotas) preservadas para próxima etapa.

---

## 1. Comparação Quantitativa — Eliminação da "Sopa de Cards"

| Arquivo | Antes (`rounded-xl/2xl/full` / grad / sombras / pills) | Depois — Onda 1 (`D-014`) |
| :--- | :---: | :---: |
| `app/page.tsx` | `8` rounded · `1` grad · `2` shadows · `2` pills | **`0` · `0` · `0` · `0`** |
| `app/[categoria]/[slug]/page.tsx` | `11` rounded · `0` grad · `1` shadow · `3` pills | **`0` · `0` · `0` · `0`** |
| `app/guias/[slug]/page.tsx` | `7` rounded · `0` grad · `0` shadow · `2` pills | **`0` · `0` · `0` · `0`** |
| `app/comparativos/[slug]/page.tsx` | `11` rounded · `1` grad · `3` shadows · `3` pills | **`0` · `0` · `0` · `0`** |
| `components/layout/SiteHeader.tsx` | `0` rounded · `1` grad · `3` shadows · 2 barras (`108px`) | **`0` · `0` · `0` · 1 barra (`56px`) + Mega-Painel + Overlay** |
| `components/rankings/ProductRankingCard.tsx` | `6` rounded · `17` borders (~12 caixas aninhadas/item) | **`0` rounded · capítulo aberto em filetes** |
| `components/products/ProductVisual.tsx` | `8` rounded · `5` gradientes · `5` pills | **`0` · `0` · `0` · Prancheta Técnica `1px`** |
| `components/rankings/ComparisonTable.tsx` | `2` rounded · `3` shadows · estática | **`0` rounded · `0` shadows · interativa (diff + escalas)** |

*(O único gradiente remanescente na tabela é o fade funcional lateral direito no mobile para indicar rolagem horizontal em `ComparisonTable.tsx`.)*

---

## 2. Principais Mudanças Estruturais

1. **Identidade *Caderno Técnico* (`D-014`)**: `Newsreader` (com itálico editorial) + `IBM Plex Sans` + `IBM Plex Mono`, paleta Papel Algodão (`#F7F5F0`), Nanquim (`#111111`), Pedra (`#EDEAE2`), Filetes (`#D6D1C7`) e Vermelho-Lacre (`#A63429`). `BrandLogo`, `/icon`, `/apple-icon`, `/manifest.webmanifest` e `/opengraph-image` atualizados em sintonia.
2. **Navegação Enxuta + Descoberta**: cabeçalho reduzido de `108px` (2 faixas) para **`56px` (1 faixa)** com **Mega-Painel *Explorar*** (3 colunas: *Por Categoria*, *Por Necessidade*, *Formatos & Acervo*), drawer mobile em 3 abas e **Busca Overlay** (`Ctrl K` + busca instantânea em 25 itens do índice + fallback para `/buscar`).
3. **Home Assimétrica sem Hero SaaS**: expediente editorial → capa de jornal (`8/4`) com destaque de objeto `#01` separado da prosa editorial + *Índice da Edição* em filetes → faixa Pedra **"Comece pelo que você precisa resolver"** (6 cenários) → índice tabular de rankings → duelos A vs B + guias → diretório por categoria em filetes → manifesto editorial escuro `#141413`.
4. **Top 10 vs. Top 5 com Layouts Distintos**:
   - **Top 10 (`itens.length > 5`)**: Quadro de Veredito Top 3 em 3 colunas de filete + introdução/critérios em 2 colunas + matriz comparativa interativa + capítulos detalhados (`ProductRankingCard variant="detailed"`).
   - **Top 5 (`itens.length <= 5`)**: Panorama Imediato de todos os 5 modelos acima da dobra + faixa de critérios em Pedra + matriz interativa + dossiês condensados (`variant="compact"`).
5. **Comparação Objetiva (Direção C)**:
   - Novo módulo testado [`lib/rankings/spec-scales.ts`](file:///c:/repositorios/afiliado-ml/lib/rankings/spec-scales.ts) gerando **barras proporcionais factuais** apenas para especificações oficiais com mesma unidade física e variação real (zero notas inventadas).
   - Toggle **"Mostrar somente diferenças"** e seleção de até 4 finalistas em `ComparisonTable.tsx`.
   - Novo [`ComparisonMatrixAB.tsx`](file:///c:/repositorios/afiliado-ml/components/comparativos/ComparisonMatrixAB.tsx) em `/comparativos/[slug]` com placar escuro frente a frente (`Opção A × Opção B`), toggle **"Mostrar somente diferenças"** e seletor mobile `A × B / Só A / Só B`.
6. **Guia de Compra como Ensaio Editorial**: `max-w-[65ch]`, sumário lateral sticky limpo, seções com filete `1px` `#111111` e checklist numerado em Pedra.
7. **Preservação Integral**: SEO, JSON-LD XSS-safe, `sitemap.xml`, `robots.txt`, rotas legadas, 47 produtos, links afiliados com `nofollow sponsored`, 8 slots AdSense (`null` sem env) e segurança fail-closed intactos.
