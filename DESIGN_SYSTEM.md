# DESIGN_SYSTEM.md — Sistema Visual do Crivo Certo

> Referência de marca e naming: [`BRAND_IDENTITY.md`](file:///c:/repositorios/afiliado-ml/BRAND_IDENTITY.md)  
> Fonte de runtime: [`app/globals.css`](file:///c:/repositorios/afiliado-ml/app/globals.css) (Tailwind CSS v4) + shadcn/ui `radix-nova` (`components/ui/button.tsx`).

---

## 1. Estratégia de Tema

- **Modo Editorial Claro explícito (`color-scheme: light`)**: após a auditoria da Fase 4, o bloco `.dark` órfão em `app/globals.css` e as variantes `dark:` inoperantes em `components/ui/button.tsx` foram removidos para eliminar contradições com os cards e superfícies claras.

---

## 2. Paleta de Cores e Tokens Semânticos

| Token CSS | Valor Hex | Função |
| :--- | :--- | :--- |
| `--background` (`cream`) | `#FAF8F4` | Fundo principal editorial quente |
| `--surface-subtle` (`linen`) | `#F2EFE9` | Bandas secundárias, barra de categorias, cabeçalhos de tabela |
| `--card` / `--popover` | `#FFFFFF` | Cards de produto, rankings, painéis e modais |
| `--foreground` (`graphite`) | `#182026` | Títulos, texto forte, rodapé e bloco de transparência |
| `--muted-foreground` | `#4B5762` | Metadados, datas, fontes e legendas (**>= 7.0:1**) |
| `--primary` (`petrol`) | `#0F4C5C` | Cor principal da marca (CTAs internos, links, foco, destaques) |
| `--color-petrol-dark` | `#0A3844` | Hover de controles primários |
| `--accent` | `#ECF4F0` | Fundo verde-sálvia suave para selos positivos/critérios |
| `--accent-foreground` | `#1F4E3A` | Texto sobre `--accent` |
| `--color-sage` | `#2D6A4F` | Verde-sálvia editorial (prós, critérios, selos) |
| `--editorial-accent` (`coral`) | `#C85A3A` | Acento editorial discreto (posição `#1`, emblema, eyebrows) |
| `--brand-tint` | `#E8F2F4` | Destaque suave azul-petróleo (navegação ativa, notas editoriais) |
| `--border` | `#E5DFD5` | Divisórias e bordas quentes |
| `--input` | `#C9C1B4` | Contornos de campos de formulário |
| `--destructive` | `#B91C1C` | Erros de formulário e alertas críticos |

### Botões Multilojas Equilibrados (`data/lojas.ts` + `AffiliateButton.tsx`)

Para evitar o efeito "semáforo" (amarelo saturado + laranja + preto), cada loja usa base equilibrada com **ponto colorido identificador** e contraste WCAG AA+:

- **Mercado Livre**: fundo `#FEF9E7`, texto `#182026`, borda `#DFC05B`, ponto `#D99B00`
- **Shopee**: fundo `#FFF3EE`, texto `#9A3412`, borda `#EFA585`, ponto `#EA580C`
- **Amazon Brasil**: fundo `#182026`, texto `#FFFFFF`, borda `#182026`, ponto `#F59E0B`
- **Magazine Luiza (stand-by)**: fundo `#EEF5FF`, texto `#1E40AF`, borda `#93C5FD`, ponto `#2563EB`

### Separação de Publicidade (AdSense)
- Container neutro `bg-[#F2EFE9]/65 border-[#E5DFD5]` com rótulo uppercase `"Publicidade"` em `text-[#4B5762]`, wrapper `#ad-container-*` em **todos** os slots e margem vertical `my-8` afastando anúncios de botões de compra.

---

## 3. Tipografia Editorial

- **Headings / Editorial (`--font-editorial`, `.font-editorial`)**: **`Source Serif 4`** (`600`, `700`, `next/font/google`).
- **UI e Corpo (`--font-sans-ui`)**: **`Plus Jakarta Sans`** (`next/font/google`).
- **Monoespaçada (`--font-geist-mono`)**: **`Geist Mono`** (dados técnicos e `/admin`).
- **Alinhamento numérico**: `tabular-nums` em posições, datas, contagens e tabelas.
- **Medida de leitura**: `.editorial-prose` limitada a `max-w-[68ch]`, `text-[15px] leading-7 text-[#2C363F]`.

---

## 4. `ProductVisual` Diferenciado por Categoria

Quando não há foto oficial autorizada (`produto.imagem`), `components/products/ProductVisual.tsx` renderiza **5 temas técnicos distintos** (sempre rotulados como *"Ilustração técnica · Dados do fabricante"*):
1. **Cozinha** (`casa-e-cozinha`): creme/terracota suave + coral `#C85A3A`.
2. **Casa** (`eletrodomesticos`): verde-sálvia suave + `#2D6A4F`.
3. **Tecnologia** (`celulares`, `informatica`, `tecnologia`): blueprint azul-petróleo + `#0F4C5C`.
4. **Periféricos** (`teclados`, `mouses`, `headsets`): grafite técnico `#182026` + texto claro.
5. **Ferramentas** (`ferramentas`, futuro): areia industrial + ocre `#8A5A12`.

---

## 5. Ergonomia, Acessibilidade e Estados Interativos

- **Alvos de toque mobile**: `min-h-[44px]` em controles primários (`AffiliateButton`, botões de busca/menu no `SiteHeader`, `SearchForm size="lg"`, `CookieConsentManager`).
- **Âncoras sob cabeçalho sticky**: `scroll-mt-32` (`128px`) em rankings e guias; `AdSidebar` em `sticky top-32`.
- **Rota ativa**: `aria-current="page"` e destaque visual no `SiteHeader`.
- **Foco visível**: `focus-visible:ring-2 focus-visible:ring-[#0F4C5C]` em links, botões e `FaqAccordion`.
- **Contraste WCAG AA**: nenhum uso de `text-slate-400` ou `placeholder:text-slate-400` em texto legível sobre fundos claros.

---

## 6. Componentes Base Padronizados

- Marca: `BrandLogo` (`primary`, `horizontal`, `compact`, `mono`, `icon`)
- Layout: `SiteHeader` (2 camadas + gaveta tablet de busca), `SiteFooter` (grafite `#182026`), `SearchForm`, `Breadcrumbs`
- Editorial e Rankings: `RankingCard`, `ProductRankingCard`, `ProductVisual`, `ComparisonTable`, `FaqAccordion`
- Monetização e Privacidade: `AffiliateButton`, `AffiliateDisclosureBanner`, `AdSlot`, `AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`, `CookieConsentManager`
