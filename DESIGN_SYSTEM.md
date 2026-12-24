# DESIGN_SYSTEM.md — Sistema Visual do Crivo Certo (Caderno Técnico · D-014)

> Decisão arquitetural: [`DECISIONS.md` (`D-014`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md) · Direções originais: [`PREMIUM_DESIGN_DIRECTIONS.md`](file:///c:/repositorios/afiliado-ml/PREMIUM_DESIGN_DIRECTIONS.md)  
> Fonte de runtime: [`app/globals.css`](file:///c:/repositorios/afiliado-ml/app/globals.css) (Tailwind CSS v4) + [`app/layout.tsx`](file:///c:/repositorios/afiliado-ml/app/layout.tsx) + [`components/ui/button.tsx`](file:///c:/repositorios/afiliado-ml/components/ui/button.tsx).

---

## 1. Filosofia Visual (*Caderno Técnico* + Descoberta + Comparação Objetiva)

- **Modo Editorial Claro único (`color-scheme: light`)**: papel e tinta com alto contraste, sem tema escuro órfão.
- **Geometria de cantos vivos (`0–2px`)**: abolição de `rounded-2xl`, `rounded-full` em excesso, gradientes decorativos e sombras desnecessárias. A hierarquia nasce da **tipografia**, do **espaço em branco** e de **filetes estruturais (`1px` `#D6D1C7` e `2px` `#111111`)**.
- **Distinção estrutural entre *matéria* e *objeto***: prosa e índices fluem em papel aberto (`#F7F5F0` / `#EDEAE2`); produtos aparecem em **Prancheta Técnica (`ProductVisual`)** com moldura branca `1px` `#111111`.

---

## 2. Paleta Oficial

| Token CSS | Nome | Hex | Uso | Contraste |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`paper`) | **Papel Algodão** | `#F7F5F0` | Fundo principal editorial | Base |
| `--surface-subtle` (`stone`) | **Pedra** | `#EDEAE2` | Bandas de descoberta, checklists, zonas de anúncio | Base alternada |
| `--card` | **Branco Puro** | `#FFFFFF` | Prancheta de produto, matrizes comparativas, inputs | Superfície de dados |
| `--foreground` (`ink`) | **Nanquim** | `#111111` | Títulos, regras fortes `2px`, CTAs primários | `> 17:1` (AAA) |
| `--color-deep-ink` | **Tinta Profunda** | `#141413` | Manifesto editorial, placar A × B, rodapé expediente | Fundo escuro |
| `--muted-foreground` (`graphite`) | **Grafite Editorial** | `#52504B` | Metadados, rubricas, legendas, fontes | `> 7.4:1` (AAA) |
| `--border` (`rule`) | **Filete** | `#D6D1C7` | Divisórias horizontais e verticais `1px` | Hairline |
| `--editorial-accent` (`seal`) | **Vermelho-Lacre** | `#A63429` | Acento editorial único (`#01`, vereditos, foco, rubrica principal) | `> 6.2:1` (AA+) |
| Positivo técnico | **Verde Editorial** | `#1B5E43` | Marcadores `+ Pontos fortes` e status ativo | `> 7.3:1` (AAA) |

### Botões Multilojas (`data/lojas.ts` + `AffiliateButton.tsx`)
- Ações monocromáticas limpas (`bg-white border-[#111111]/[#B8B2A6] text-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]`), `rounded-[2px]`, `min-h-[44px]` no mobile, micro-quadrado identificador de `6px` por loja e seta `↗`. Zero competição visual de botões coloridos gritantes.

### Separação Publicidade (Google AdSense)
- `AdSlot.tsx`: faixa neutra delimitada por filetes (`border-y border-[#D6D1C7] bg-[#EDEAE2]/55 my-10 py-4`), rótulo `"PUBLICIDADE"` em `IBM Plex Mono` `10px` uppercase e `min-h` reservado.

---

## 3. Tipografia (`next/font/google`)

- **Display & Títulos (`.font-editorial`)**: **`Newsreader`** (`400`, `500`, `600`, `700`, normal e *itálico* para vereditos e citações).
- **UI & Corpo (`--font-sans`)**: **`IBM Plex Sans`** (`400`, `500`, `600`, `700`).
- **Rubricas, Specs, Índices & Unidades (`.font-mono-tech`, `.rubric`)**: **`IBM Plex Mono`** (`400`, `500`, `600`, `tabular-nums`, `11px` uppercase tracking `0.1em`).
- **Largura de leitura (`.editorial-prose`)**: `max-w-[65ch]`, `16px`, `leading-[1.78]`, `h2` com filete superior `1px` `#111111`.

---

## 4. Componentes Base da Onda 1

- **Marca**: `BrandLogo` (`primary`, `horizontal`, `compact`, `mono`, `icon`), `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/opengraph-image.tsx`.
- **Navegação**: `SiteHeader` (1 linha `56px` + Mega-Painel *Explorar* + drawer mobile em 3 abas), `SearchOverlay` (`Ctrl K` + busca instantânea + atalhos por necessidade), `SiteFooter` (expediente `#141413`).
- **Comparação e Produtos**: `ProductVisual` (Prancheta Técnica sem gradientes), `ComparisonTable` (toggle *"Mostrar somente diferenças"*, seleção de até 4 finalistas e barras proporcionais factuais via `lib/rankings/spec-scales.ts`), `ComparisonMatrixAB` (toggle *"Mostrar somente diferenças"* + seletor mobile `A × B / Só A / Só B`), `ProductRankingCard` (`detailed` para Top 10 e `compact` para Top 5), `RankingCard`.
- **SEO, Monetização e LGPD**: `Breadcrumbs` (trilha mono `/`), `FaqAccordion` (filetes sem cards), `AffiliateButton`, `AffiliateDisclosureBanner`, `AdSlot` + wrappers (`AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar sticky top-24`), `CookieConsentManager`.
