# BRAND_IDENTITY.md — Identidade de Marca (Crivo Certo · Revista Noturna)

> **Decisão vigente**: `D-019` (Direção C — *Revista Noturna*, Dark Mode padrão + alternador Claro, mantendo o nome **Crivo Certo**)  
> **Última atualização**: `2026-12-25`

---

## 1. Nome, Slogan e Posicionamento

- **Nome editorial**: **Crivo Certo** (configurável via `NEXT_PUBLIC_SITE_NAME` em [`lib/brand.ts`](file:///c:/repositorios/afiliado-ml/lib/brand.ts); já ativo na Amazon `crivocerto06-20`, Parceiro Magalu `magazinecrivocerto`, Mercado Livre `CrivoCerto` e GitHub `Everton3012/Crivo-Certo`).
- **Status jurídico**: consulta oficial no **INPI** e registro definitivo no **Registro.br** permanecem **pendentes** (`NS-007`).
- **Slogan**: *"Descubra, compare e escolha sem complicação."*
- **Subtítulo curto**: *"Crivo Editorial · Brasil"*
- **Personalidade**: editorial contemporânea, direta, confiável, noturna por padrão (confortável para pesquisa no celular e desktop), original e livre de estética genérica de SaaS azul ou templates de IA.

---

## 2. Logotipo e Assets Gerados

Implementação central em [`components/brand/BrandLogo.tsx`](file:///c:/repositorios/afiliado-ml/components/brand/BrandLogo.tsx):
- **Emblema**: quadrado editorial em Carvão (`#18181B` com borda `#2E2E36`) com corte geométrico de crivo em **Coral Brasa (`#FF6B4A`)** e ponto de precisão em **Dourado Quente (`#FBBF24`)**.
- **Wordmark**: *Crivo* (`text-foreground`) + *Certo* (`text-primary`, Coral Brasa), composto em **Space Grotesk** negrito com subtítulo mono opcional.
- **Variantes**: `primary`, `horizontal`, `compact`, `mono` e `icon` (com `tone="auto"` por padrão, adaptando-se automaticamente ao Modo Escuro e ao Modo Claro).
- **Assets gerados dinamicamente**:
  - [`app/icon.tsx`](file:///c:/repositorios/afiliado-ml/app/icon.tsx) (`32×32`, Carvão + Coral Brasa + Dourado)
  - [`app/apple-icon.tsx`](file:///c:/repositorios/afiliado-ml/app/apple-icon.tsx) (`180×180`)
  - [`app/opengraph-image.tsx`](file:///c:/repositorios/afiliado-ml/app/opengraph-image.tsx) (`1200×630`, Dark-First com Mercado Livre, Amazon e Magalu)
  - [`app/manifest.ts`](file:///c:/repositorios/afiliado-ml/app/manifest.ts) (`background_color: #111113`, `theme_color: #FF6B4A`)

---

## 3. Paleta da Marca (`BRAND_COLORS` & `app/globals.css`)

| Papel | Dark (Padrão) | Light (Toggle) | Uso principal |
| :--- | :--- | :--- | :--- |
| Canvas | `#111113` (Carvão Quente) | `#FAF9F7` (Papel Quente) | Fundo principal da página |
| Superfície sutil | `#16161A` | `#F2EFEA` | Faixas editoriais, cabeçalhos de tabela e rodapé |
| Card | `#19191D` | `#FFFFFF` | Cards de produto, rankings, modais e filtros |
| Elevado | `#232329` | `#FFFFFF` | Hover states, dropdowns, badges neutros |
| Borda hairline | `#2E2E36` | `#E4E1DA` | Separação estrutural de `1px` sem sombras pesadas |
| Texto Principal | `#F4F4F5` *(~17:1)* | `#18181B` *(~17:1)* | Títulos e texto principal |
| Texto Secundário | `#A1A1AA` *(~7,2:1)* | `#52525B` *(~7,1:1)* | Descrições, metadados e legendas |
| Assinatura (`--primary`) | `#FF6B4A` (texto `#111113` *~6,9:1*) | `#D9482B` (texto `#FFFFFF` *~4,85:1*) | Logo, CTAs primários, links ativos e foco |
| Positivo (`--positive`) | `#4ADE80` | `#15803D` | Prós, barra máxima comparativa e confirmação |
| Destaque (`--warning`) | `#FBBF24` | `#A16207` | Selos `#1`, guias e sinalizadores |
| Atenção (`--attention`) | `#FB923C` | `#C2410C` | Pontos de atenção e kits/presentes |

---

## 4. Tipografia (`next/font/google`)

- **Títulos / Display (`--font-display`)**: **Space Grotesk** (`500`, `600`, `700`).
- **Corpo / Interface (`--font-sans-ui`)**: **DM Sans**.
- **Dados / Fichas / Posições (`--font-mono-tech`)**: **JetBrains Mono** (`400`, `500`, `600`) com `tabular-nums`.
