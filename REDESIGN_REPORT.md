# REDESIGN_REPORT.md — Relatório de Redesign Editorial (Missão 4.0)

> Status: **IMPLEMENTADO E VALIDADO EM BUILD/CÓDIGO**  
> Referência de marca e tokens: [`BRAND_IDENTITY.md`](file:///c:/repositorios/afiliado-ml/BRAND_IDENTITY.md) · [`DESIGN_SYSTEM.md`](file:///c:/repositorios/afiliado-ml/DESIGN_SYSTEM.md)

---

## 1. Resumo da Transformação

O redesign não se limitou a uma troca de cores: reestruturou tipografia, ritmo de bandas tonais, hierarquia de botões multilojas, diferenciação visual por categoria, ergonomia mobile/tablet e consistência de componentes reutilizáveis.

| Área | Antes | Depois (Missão 4.0) |
| :--- | :--- | :--- |
| **Marca** | `"Afiliados ML"` hardcoded em 15+ arquivos; monograma `"AM"` em div simples | **`Crivo Certo`** configurável via `NEXT_PUBLIC_SITE_NAME` + emblema SVG `BrandLogo` (5 variantes) + `/icon`, `/apple-icon`, `/manifest.webmanifest`, `/opengraph-image` |
| **Tipografia** | `Geist` único (estética neutra de app/SaaS) | **`Source Serif 4`** (títulos editoriais) + **`Plus Jakarta Sans`** (UI/leitura) + **`Geist Mono`** (dados técnicos) |
| **Paleta e Superfícies** | Cinza frio `#f6f8fa` + teal genérico; caixas brancas repetitivas | **Creme quente `#FAF8F4`**, **Linho `#F2EFE9`**, **Papel `#FFFFFF`**, **Petróleo `#0F4C5C`**, **Sálvia `#2D6A4F`**, **Grafite `#182026`**, **Coral `#C85A3A`** |
| **Temas (`.dark`)** | Bloco `.dark` morto/contraditório em `globals.css` enquanto páginas fixavam `bg-white` | **Modo Editorial Claro explícito** (`color-scheme: light`); bloco `.dark` órfão e variantes `dark:` não usadas removidos de `globals.css` e `components/ui/button.tsx` |
| **Cabeçalho (`SiteHeader`)** | Busca sumia entre `768px–1023px`; sem rota ativa; botões `36px` | Gaveta de busca dedicada para tablet (`768–1023px`), alvos mobile **`44×44px`**, destaque de rota/categoria ativa com `aria-current="page"`, fade de rolagem horizontal |
| **Busca (`SearchForm`)** | Lado a lado espremia input em `320px`; ícone/placeholder `text-slate-400` | Empilhamento vertical `flex-col sm:flex-row` no tamanho `lg`, `min-h-[44px]`, contraste WCAG AA+ (`#4B5762` / `#5B6773`) |
| **Tabela Comparativa** | Coluna fixa sem limite em `320px` e sem dica visual de rolagem | Coluna fixa limitada (`w-[136px] max-w-[144px] sm:w-auto`), aviso mobile de rolagem + fade lateral direito (tanto em `ComparisonTable` quanto em `/comparativos/[slug]`) |
| **FAQ** | 3 implementações `<details>` diferentes | Componente unificado [`FaqAccordion.tsx`](file:///c:/repositorios/afiliado-ml/components/seo/FaqAccordion.tsx) em Rankings, Guias e Comparativos |
| **Cookies Mobile** | Banner vertical ocupando excesso de tela | Layout compacto em grade `2×2` (`Recusar` / `Aceitar todos` `44px`, `Personalizar` compacto) preservando `STORAGE_KEY` |
| **AdSense** | Apenas `AdBanner` possuía `#ad-container-*`; `AdSidebar` `top-24` | Todos os wrappers padronizados (`#ad-container-*`), respiro `my-8` afastando anúncios dos CTAs, `AdSidebar` em `sticky top-32`, contraste corrigido no preview dev |
| **`ProductVisual`** | 47 produtos com fundo azul/branco quase idêntico | **5 temas visuais por categoria** (`Cozinha`, `Casa`, `Tecnologia`, `Periféricos`, `Ferramentas`) + selo transparente *"Ilustração técnica · Dados do fabricante"* |
| **Botões Multilojas** | Competição visual forte ("semáforo" amarelo + laranja + preto) | Botões equilibrados com ponto identificador da loja, contraste AAA, **`min-h-[44px]`** no mobile e Top 3 Spotlight exibindo até 2 lojas + link transparente para o total |
| **Cards de Ranking** | Sem lembrete prático pré-compra | Título em serifa editorial, badge `#1` coral, bloco *"O que conferir antes de comprar"* contextual por categoria (sem inventar dados) |

---

## 2. Limpeza Segura Executada

- **Removidos**:
  - Bloco CSS `.dark { ... }` órfão e `@custom-variant dark` de `app/globals.css`.
  - Classes `dark:*` inoperantes em `components/ui/button.tsx`.
  - Ocorrências visíveis de `"Afiliados ML"` em 15 arquivos de interface/metadados (substituídas por `SITE_NAME`).
  - Ocorrências de baixo contraste `text-slate-400` / `placeholder:text-slate-400` em `SearchForm.tsx`, `Breadcrumbs.tsx` e `AdSlot.tsx`.
- **Preservados intencionalmente**:
  - Todas as rotas legadas (`/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`).
  - Exports de `data/paginas.ts`, `lib/validators/produto.ts`, `lib/normalizers/produto.ts`, `lib/services/mercadolivre.ts` e `lib/affiliates.ts`.
  - Chave de consentimento `afiliados_ml_consent_v1` e eventos DOM em `CookieConsentManager.tsx` para não invalidar escolhas já salvas.
  - Nenhum dado real, link de afiliado ou credencial foi excluído ou alterado.

---

## 3. Componentes e Arquivos Criados/Redesenhados

- **Novos**: `lib/brand.ts`, `components/brand/BrandLogo.tsx`, `components/seo/FaqAccordion.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`.
- **Redesenhados**: `app/layout.tsx`, `app/globals.css`, `app/opengraph-image.tsx`, `app/page.tsx`, `app/[categoria]/[slug]/page.tsx`, `app/guias/[slug]/page.tsx`, `app/comparativos/[slug]/page.tsx`, `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`, `components/search/SearchForm.tsx`, `components/rankings/ComparisonTable.tsx`, `components/rankings/ProductRankingCard.tsx`, `components/rankings/RankingCard.tsx`, `components/products/ProductVisual.tsx`, `components/affiliates/AffiliateButton.tsx`, `components/affiliates/AffiliateDisclosureBanner.tsx`, `components/privacy/CookieConsentManager.tsx`, `components/ads/AdSlot.tsx`, `components/ads/AdInFeed.tsx`, `components/ads/AdInArticle.tsx`, `components/ads/AdSidebar.tsx`, `components/seo/Breadcrumbs.tsx`, `components/icons/CategoryIcon.tsx`, `data/lojas.ts`.
