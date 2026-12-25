# BRAND_IDENTITY.md — Identidade de Marca (Crivo Certo 5.0)

> **Decisão vigente**: `D-017` (substituindo a direção editorial elitista de `D-014`)  
> **Última atualização**: `2026-12-25`

---

## 1. Nome, Slogan e Posicionamento

- **Nome editorial (provisório até validação jurídica)**: **Crivo Certo** (configurável via `NEXT_PUBLIC_SITE_NAME` em [`lib/brand.ts`](file:///c:/repositorios/afiliado-ml/lib/brand.ts)).
- **Status jurídico**: verificação oficial no **INPI** e disponibilidade definitiva no **Registro.br** permanecem **pendentes** (`NS-007`). Não afirmamos disponibilidade sem consulta oficial.
- **Slogan**: *"Descubra, compare e escolha sem complicação."*
- **Subtítulo curto**: *"Descubra & Compare · Brasil"*
- **Personalidade**: próxima, amigável, clara, popular, confiável, acolhedora e útil — acessível para pessoas de diferentes idades, rendas e níveis de familiaridade técnica, sem infantilizar a experiência nem soar elitista.

---

## 2. Logotipo e Assets Gerados

Implementação central em [`components/brand/BrandLogo.tsx`](file:///c:/repositorios/afiliado-ml/components/brand/BrandLogo.tsx):
- **Emblema**: selo arredondado em Azul Confiança (`#2563EB`) com check branco limpo e ponto de destaque em Amarelo Quente (`#FACC15`), transmitindo escolha acertada e facilidade.
- **Wordmark**: *Crivo* em `#1F2937` (ou `#FFFFFF` em fundo escuro) + *Certo* em `#2563EB` (ou `#FACC15` em fundo escuro), composto em **Plus Jakarta Sans** negrito.
- **Variantes**: `primary`, `horizontal`, `compact`, `mono` e `icon` (suporte `tone="light"` e `tone="dark"`).
- **Assets gerados dinamicamente**:
  - [`app/icon.tsx`](file:///c:/repositorios/afiliado-ml/app/icon.tsx) (`32×32`)
  - [`app/apple-icon.tsx`](file:///c:/repositorios/afiliado-ml/app/apple-icon.tsx) (`180×180`)
  - [`app/opengraph-image.tsx`](file:///c:/repositorios/afiliado-ml/app/opengraph-image.tsx) (`1200×630`)
  - [`app/manifest.ts`](file:///c:/repositorios/afiliado-ml/app/manifest.ts) (`/manifest.webmanifest`, `theme_color: #2563EB`, `background_color: #F8FAFC`)

---

## 3. Paleta da Marca (`BRAND_COLORS` em `lib/brand.ts`)

| Papel | Nome | Hex | Uso principal |
| :--- | :--- | :--- | :--- |
| Primária / Ação | Azul Confiança | `#2563EB` (`hover #1D4ED8`) | CTAs principais, links ativos, ícones e foco |
| Suporte Primário | Azul Suave | `#EFF6FF` | Pílulas, banners de aviso, fundo suave do hero |
| Positivo / Validação | Verde Acerto | `#16A34A` (texto `#15803D`) | Pontos positivos, selos de confirmação, barras de destaque |
| Destaque / #1 | Amarelo Quente | `#FACC15` (texto `#1F2937` / `#854D0E`) | Selo `#1`, alertas úteis (sempre com texto escuro!) |
| Acento Amigável | Coral Energia | `#F97360` (texto `#C2410C`) | Pontos de atenção, categorias de casa, kits e presentes |
| Fundo da Página | Gelo Limpo | `#F8FAFC` | Canvas principal |
| Superfície | Branco Puro | `#FFFFFF` | Cards, tabelas e modais |
| Texto Principal | Grafite Escuro | `#1F2937` | Títulos e corpo de texto |
| Texto Secundário | Ardósia | `#475569` | Descrições, metadados e legendas |
| Rodapé | Marinho Profundo | `#0F172A` | Footer institucional com texto claro |

---

## 4. Tom de Voz

- **Simples e direto**: prefira *"O que muda na prática"* em vez de jargão excessivamente técnico.
- **Honesto sempre**: nunca invente preços, descontos, estrelas, notas ou testes físicos em laboratório.
- **Transparente na monetização**: informe com clareza que links para Mercado Livre, Shopee, Amazon e Magalu podem gerar comissão sem custo extra, e rotule blocos AdSense como *"Publicidade"*.
