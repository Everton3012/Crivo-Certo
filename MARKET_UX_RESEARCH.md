# MARKET_UX_RESEARCH.md — Pesquisa de Mercado, UX e Usabilidade (Missão 5.0)

> **Data**: 2026-12-25 · **Objetivo**: fundamentar o rebranding popular/amigável e a nova arquitetura de informação do **Crivo Certo** (`DECISIONS.md` — `D-017`), abandonando a estética elitista de jornal (*Caderno Técnico*).

---

## 1. Plataformas Analisadas (Brasil e Exterior)

### A) Marketplaces Brasileiros
| Plataforma | Pontos Fortes de UX/Organização | O Que Evitar no Crivo Certo | Princípio Aproveitado |
| :--- | :--- | :--- | :--- |
| **Mercado Livre** | Barra de busca sempre visível no topo; atalhos rápidos com ícones amigáveis na Home; tolerância a termos informais do dia a dia; filtros granulares no mobile em gaveta clara. | Densidade excessiva de banners promocionais e elementos de checkout/frete que não existem em portal de recomendação. | Busca sempre visível no header + atalhos visuais limpos na Home + filtros mobile fáceis de abrir e limpar. |
| **Amazon Brasil** | Taxonomia ampla e previsível de departamentos; padronização de fichas e variantes (voltagem, capacidade, cor); clareza no escopo da busca. | Poluição de carrosséis intermináveis na Home e excesso de micro-blocos patrocinados. | Hierarquia clara *Departamento → Categoria → Tipo → Variantes* com divulgação progressiva. |
| **Magalu** | Identidade amigável e acolhedora (azul vibrante + branco limpo); filtros técnicos objetivos para linha branca e eletrônicos; linguagem próxima do público brasileiro. | Banners promocionais excessivos competindo com o conteúdo principal. | Paleta acolhedora baseada em azul confiável (`#2563EB`) + superfícies claras (`#F8FAFC` / `#FFFFFF`) e português simples. |
| **Shopee** | Descoberta visual rápida no celular; categorias muito acessíveis para públicos populares. | Excesso de ruído visual, gamificação agressiva, cores gritantes simultâneas e urgência artificial. | Manter alegria e cores equilibradas com papéis semânticos rígidos — sem poluição nem urgência falsa. |

### B) Comparadores e Buscadores de Produtos
| Plataforma | Pontos Fortes de UX/Organização | Limitação / Limite de Escopo | Princípio Aproveitado |
| :--- | :--- | :--- | :--- |
| **Buscapé & Zoom** | Filtros contextuais por ficha técnica (RAM, litros, tela, voltagem) que mudam conforme a categoria; foco em decisão racional e confiança. | Dependem de feeds de histórico de preço em tempo real (inviáveis sem APIs/contratos pagos). | Filtros dinâmicos específicos por `TipoProduto` + transparência honesta sobre preços dinâmicos definidos nas lojas. |
| **Google Shopping** | Ponto de entrada direto pela intenção ("melhor notebook para estudar", "fone para academia"); chips de filtro horizontais fáceis com uma mão no celular. | Pouco contexto explicativo de *por que* escolher um modelo vs. outro. | Sugestões de busca por intenção real + chips rápidos de necessidade e patamar no mobile. |
| **Wirecutter / RTINGS (Exterior)** | Organização por problema real (*use-case*) + comparação objetiva com destaque de diferenças reais. | Visual excessivamente jornalístico ou técnico demais para o público geral brasileiro. | Manter a utilidade real da comparação e da descoberta por necessidade, traduzida para uma interface amigável, colorida e acessível. |

---

## 2. Princípios de Usabilidade Validados (Baymard Institute & Nielsen Norman Group)

1. **Busca e Navegação trabalham juntas (Baymard / NN/g)**: cerca de 70% dos visitantes usam a barra de busca, mas alternam com categorias quando não sabem o nome exato do produto. **Ação no Crivo Certo 5.0**: barra de busca **sempre visível no header** (não escondida atrás de ícone!) + botão simples de **Departamentos** + breadcrumbs claros em todas as páginas internas.
2. **Autocomplete útil e zero becos sem saída (Baymard)**: sugestões instantâneas devem mostrar correspondências de categorias, tipos, produtos e consultas por necessidade (ex.: *"Notebook para estudar"*, *"Apartamento pequeno"*, *"Fone para academia"*), e páginas sem resultado sempre sugerem alternativas clicáveis.
3. **Filtros facetados sem opções vazias (Baymard)**: exibir contagem real ao lado de cada opção (`(10)`), ocultar opções com zero resultados, agrupar filtros tematicamente, mostrar chips dos filtros ativos no topo com botão **"Limpar filtros"** e usar gaveta dedicada no mobile.
4. **Comparação de baixo atrito com foco nas diferenças (NN/g / Baymard)**: gatilho simples ("Comparar") direto na listagem, cabeçalhos legíveis e toggle **"Mostrar somente diferenças"** para reduzir carga cognitiva — bloqueando comparações absurdas entre tipos incompatíveis.
5. **Ergonomia Mobile-First (Baymard)**: alvos de toque confortáveis (`>= 44px`), zero menus gigantes confusos no celular, variantes visíveis na listagem (`127V / 220V`, `128 GB / 256 GB`) e navegação horizontal suave em chips sem quebrar o layout em `320px`.

---

## 3. Síntese Aplicada ao Rebranding 5.0 (`D-017`)

- **Linguagem visual**: transição total do *Caderno Técnico* (monocromático, sério, cantos 0px, serifa de jornal) para um **sistema moderno, popular, colorido de forma equilibrada e acolhedor** (`Plus Jakarta Sans` + `Nunito Sans`, Azul `#2563EB`, Verde `#16A34A`, Amarelo `#FACC15`, Coral `#F97360`, fundo `#F8FAFC`, cards `#FFFFFF` com bordas suaves `#E2E8F0` e cantos amigáveis `rounded-2xl` / `rounded-xl`).
- **Comunicação**: português claro, direto e acolhedor para qualquer idade ou renda — explicando o que cada especificação significa na prática.
- **Escala com simplicidade**: 18 departamentos unificados (cobrindo os 50 domínios candidatos sem duplicação nem menu poluído) — mantendo apenas departamentos com conteúdo real no `sitemap.xml` e retornando HTTP 404 para os `em_expansao`.
