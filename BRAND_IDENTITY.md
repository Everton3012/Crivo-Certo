# BRAND_IDENTITY.md — Identidade de Marca e Naming (Missão 4.0)

> Data de referência: 24/12/2026  
> Status geral da marca: **RECOMENDAÇÃO IMPLEMENTADA VIA CONFIGURAÇÃO (`NEXT_PUBLIC_SITE_NAME`) · PENDENTE DE VERIFICAÇÃO OFICIAL INPI E REGISTRO.BR**

---

## 1. Pesquisa de Naming (Substituição de "Afiliados ML")

O nome temporário **Afiliados ML** vinculava o portal a um único marketplace (Mercado Livre) e transmitia foco comercial de afiliado em vez de autoridade editorial independente. Foram avaliadas **6 opções** com foco em originalidade, memorização, pronúncia, amplitude multicategoria e checagem preliminar de conflitos públicos:

| Candidato | Slogan sugerido | Conflitos / Ruído encontrado | Avaliação editorial | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Crivo Certo** | *"Boas escolhas passam pelo crivo."* | Nenhum portal consolidado de reviews encontrado com este nome exato na pesquisa preliminar web. | Forte, curto, memorável, sugere critério/filtro técnico (coerente com metodologia baseada em especificações oficiais sem alegar testes de laboratório). Escala para qualquer categoria. | **Recomendação principal (padrão em `lib/brand.ts`)** |
| **Garimpo Certo** | *"Boas escolhas começam aqui."* | Alto ruído de páginas informais de "achados"/promoções, brechós e pequenas vitrines em subdomínios gratuitos. | Popular e acessível, porém mais associado a caça-ofertas do que a portal editorial de referência. | **Alternativa secundária** |
| **Norte da Compra** | *"Decisões claras para cada compra."* | Baixo ruído aparente; nome mais descritivo e um pouco mais longo. | Neutro e confiável, boa opção caso **Crivo Certo** tenha colisão no INPI. | Alternativa viável |
| **Escolha Lúcida** | *"Menos dúvida, melhor escolha."* | Baixo ruído aparente; tom mais racional/acadêmico. | Bom posicionamento, menor apelo popular de boca a boca. | Alternativa viável |
| **Radar da Compra** | *"Compare com critério."* | Conflito parcial encontrado (`radardacompra.app` e canais no YouTube). | Risco de confusão em busca orgânica. | Não recomendada |
| **Compra Clara** | *"Compra sem dúvida."* | Sobreposição semântica com marca de cartão corporativo *Clara* (`clara.com`) e jargão financeiro. | Dificulta diferenciação de marca. | Não recomendada |
| **Veredito Certo** | — | **CONFLITO DIRETO**: `vereditocerto.com.br` já atua como site brasileiro de guias de compra e comparativos para Amazon e Mercado Livre. | Descartado por conflito direto no mesmo nicho. | **Rejeitada** |

> [!WARNING]
> **Pendência obrigatória antes de comprar domínio ou registrar marca**:  
> A verificação jurídica oficial no **INPI** (`gov.br/inpi`, classes relevantes como 35 e 41) e a disponibilidade exata de domínio no **Registro.br** (`crivocerto.com.br` / alternativas) **NÃO** puderam ser concluídas com garantia definitiva nesta sessão e permanecem como **PENDENTE DE VERIFICAÇÃO EXTERNA**.  
> Para trocar o nome sem alterar componentes, basta definir `NEXT_PUBLIC_SITE_NAME="Nome Escolhido"` no `.env.local` e na Vercel (ou editar `DEFAULT_BRAND_NAME` em `lib/brand.ts`).

---

## 2. Conceito Visual e Personalidade

- **Posicionamento**: Portal editorial brasileiro independente de recomendações, rankings e guias de compra.
- **Atributos**: Confiança · Clareza · Critério técnico · Independência · Modernidade acolhedora.
- **O que evitamos**: Estética de loja virtual tradicional (checkout/promoções agressivas), visual SaaS azul-padrão ou uso das cores dos marketplaces como identidade principal.

---

## 3. Paleta de Cores Oficial

| Token CSS | Nome | Hex | Uso principal | Contraste estimado sobre `#FFFFFF` / `#FAF8F4` |
| :--- | :--- | :--- | :--- | :--- |
| `--primary` | **Azul-Petróleo Profundo** | `#0F4C5C` | Botões primários, links ativos, ícones editoriais, cabeçalho do ícone | **> 8.8:1** (WCAG AAA) |
| `--color-petrol-dark` | Petróleo Escuro | `#0A3844` | Hover primário e facetas do emblema | **> 11.5:1** (WCAG AAA) |
| `--color-sage` | **Verde-Sálvia** | `#2D6A4F` | Critérios, prós, selos positivos e destaques editoriais | **> 6.2:1** (WCAG AA+) |
| `--background` | **Creme Quente** | `#FAF8F4` | Fundo principal editorial (substitui cinza frio) | Base clara |
| `--surface-subtle` | Linho Suave | `#F2EFE9` | Bandas alternadas, barra de categorias, cabeçalhos de tabela | Base neutra |
| `--card` | Papel Limpo | `#FFFFFF` | Cards de produto, rankings, modais e painéis | Base elevada |
| `--foreground` | **Grafite** | `#182026` | Títulos, corpo principal, rodapé e bloco de transparência | **> 15.8:1** (WCAG AAA) |
| `--muted-foreground` | Ardósia Escura | `#4B5762` | Metadados, legendas, placeholders | **> 7.0:1** (WCAG AAA) |
| `--color-coral` | **Coral Discreto** | `#C85A3A` | Acento editorial (`#1`, ponto do emblema, eyebrow de curadoria) | Uso de destaque / badge com texto branco |
| `--border` | Borda Quente | `#E5DFD5` | Divisórias e contornos sutis | Hairline |

---

## 4. Tipografia Editorial

Configurada via `next/font/google` em `app/layout.tsx` e mapeada em `app/globals.css`:

- **Display / Editorial (`--font-editorial`, `.font-editorial`)**: **`Source Serif 4`** (`600`, `700`) — autoridade editorial em títulos `h1`, `h2`, `h3` de cards e nomes de rankings.
- **UI e Corpo (`--font-sans-ui`)**: **`Plus Jakarta Sans`** — legibilidade moderna em menus, botões, especificações e parágrafos.
- **Dados / Código (`--font-geist-mono`)**: **`Geist Mono`** — códigos técnicos, preview de slots e painel administrativo.
- **Alinhamento numérico**: `tabular-nums` aplicado a posições `#1–#10`, datas, especificações e contadores.

---

## 5. Sistema de Logotipo (`components/brand/BrandLogo.tsx`)

Emblema geométrico original em SVG inline (sem carrinho de compras, sem emoji): **prisma hexagonal de precisão com faceta de verificação (check)** e **ponto coral editorial**.

| Variante | Prop | Aplicação |
| :--- | :--- | :--- |
| **Principal** | `variant="primary"` | Cabeçalho desktop (`sm+`) com subtítulo *"Rankings e Guias · Brasil"* |
| **Horizontal** | `variant="horizontal"` | Cabeçalhos compactos e seções editoriais |
| **Compacta** | `variant="compact"` | Cabeçalho mobile (`<640px`) |
| **Monocromática** | `variant="mono" tone="dark"` | Rodapé grafite (`#182026`), impressão ou fundos escuros |
| **Ícone isolado** | `variant="icon"` | Favicon, avatares e selos quadrados |

### Aplicações de Metadados Geradas pelo Next.js 16

- [`app/icon.tsx`](file:///c:/repositorios/afiliado-ml/app/icon.tsx): PNG `32×32` (`/icon`).
- [`app/apple-icon.tsx`](file:///c:/repositorios/afiliado-ml/app/apple-icon.tsx): PNG `180×180` (`/apple-icon`).
- [`app/manifest.ts`](file:///c:/repositorios/afiliado-ml/app/manifest.ts): Web App Manifest (`/manifest.webmanifest`, `theme_color: "#0F4C5C"`, `background_color: "#FAF8F4"`).
- [`app/opengraph-image.tsx`](file:///c:/repositorios/afiliado-ml/app/opengraph-image.tsx): Imagem OG `1200×630` com gradiente Grafite → Petróleo, barra coral superior e nome/monograma dinâmicos.

---

## 6. Compatibilidade Preservada

- O diretório do repositório (`afiliado-ml`), o `name` em `package.json`, as rotas existentes e a chave de consentimento `afiliados_ml_consent_v1` (para não resetar preferências de visitantes antigos) foram preservados intencionalmente.
- Nenhuma referência visível a `"Afiliados ML"` permanece na interface pública do usuário.
