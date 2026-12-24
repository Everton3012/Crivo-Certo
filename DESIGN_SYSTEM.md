# DESIGN_SYSTEM.md — Sistema Visual do Afiliados ML

Define os padrões visuais aplicados no portal editorial **Afiliados ML** (Tailwind CSS v4 + tokens CSS em [globals.css](file:///c:/repositorios/afiliado-ml/app/globals.css) + shadcn/ui `radix-nova`).

---

## 1. Paleta de Cores

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--background` | `#f6f8fa` | Fundo principal de página (papel claro confortável) |
| `--card` | `#ffffff` | Cards de produto, rankings, resumo, tabelas e formulários |
| `--foreground` | `#0f172a` | Texto principal (alto contraste) |
| `--ink-strong` | `#020617` | Títulos H1/H2 de destaque e bloco institucional escuro |
| `--muted-foreground` | `#475569` | Textos secundários, datas, fontes e legendas |
| `--primary` | `#0f766e` | Cor de marca (confiança editorial, links, foco, destaques) |
| `--accent` / `--brand-tint` | `#ecfdf5` | Fundo suave de selos editoriais e notas |
| `--border` | `#e2e8f0` | Bordas discretas entre seções e cards |
| `--destructive` | `#dc2626` | Erros de formulário e alertas críticos |

### Cores semânticas de botões de lojas (`data/lojas.ts`)
- **Mercado Livre**: `bg-amber-400 text-slate-950 hover:bg-amber-300`
- **Shopee**: `bg-orange-600 text-white hover:bg-orange-500`
- **Amazon Brasil**: `bg-slate-900 text-white hover:bg-slate-800`
- **Magazine Luiza (stand-by)**: `bg-blue-600 text-white hover:bg-blue-500`

### Cores semânticas editoriais
- **Pontos positivos**: `bg-emerald-50/40 border-emerald-200/70` + ícone `text-emerald-600`.
- **Pontos de atenção**: `bg-amber-50/40 border-amber-200/70` + ícone `text-amber-600`.
- **Publicidade (AdSense)**: neutro `bg-slate-50/70 border-slate-200/80` com rótulo `"Publicidade"` em `text-slate-500` (nunca imita botões de compra).

---

## 2. Tipografia

- **Família principal (`--font-sans`)**: `Geist` (`next/font/google`, subsets `latin`), fallback `ui-sans-serif, system-ui, sans-serif`.
- **Monoespaçada (`--font-mono`)**: `Geist Mono`, usada apenas em códigos técnicos, IDs e painel `/admin`.
- **Números tabulares**: classe `tabular-nums` aplicada em posições (`#1`), contagens, datas e especificações em tabelas.
- **Escala**:
  - H1 Hero: `text-3xl sm:text-5xl font-extrabold tracking-tight`
  - H1 Página interna: `text-3xl sm:text-4xl font-extrabold tracking-tight`
  - H2 Seção: `text-2xl font-extrabold tracking-tight`
  - Corpo editorial (`.editorial-prose p`): `text-[15px] leading-7 text-slate-700`

---

## 3. Espaçamento, Bordas e Elevação

- Containers principais: `max-w-6xl` (Home, categorias, guias, admin) e `max-w-5xl` (Rankings e busca), com `px-4 sm:px-6`.
- Raios padronizados: `rounded-2xl` para seções/cards principais, `rounded-xl` para blocos internos e botões de busca, `rounded-lg` para badges numéricos e inputs.
- Sombras discretas: `shadow-2xs` / `shadow-xs` em repouso e `hover:shadow-md` em cards clicáveis.
- Fundo técnico sutil `.visual-grid-bg` nos cards `ProductVisual` quando não há foto oficial autorizada.
- Zero animações excessivas (apenas transições sutis de cor/hover e `animate-spin` no botão manual de revalidação).

---

## 4. Responsividade e Breakpoints

- **Mobile-first**: `320px`–`639px` (1 coluna, header com menu hambúrguer, barra de categorias e barra de salto roláveis internamente com `.no-scrollbar`).
- **`sm` (≥640px)** / **`md` (≥768px)**: grids de 2 colunas e layout split no card de produto (`md:grid-cols-[248px_1fr]`).
- **`lg` (≥1024px)**: grids de 3–4 colunas, busca integrada na barra superior do header e `AdSidebar` sticky em guias e comparativos.
- **Proteção contra overflow**: `body` com `overflow-x-clip`; `ComparisonTable` com `overflow-x-auto` interno e coluna `# / Modelo` fixa (`sticky left-0`).

---

## 5. Componentes Base Padronizados

- `SiteHeader` (2 camadas), `SiteFooter`, `SearchForm`, `Breadcrumbs`
- `RankingCard`, `ProductRankingCard`, `ProductVisual`, `ComparisonTable`
- `AffiliateButton`, `AffiliateDisclosureBanner`
- `AdSlot`, `AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`
- `Button` (shadcn/ui `radix-nova`), `CookieConsentManager`
