# PREMIUM_DESIGN_DIRECTIONS.md — Direções Criativas & Arquitetura de Experiência (NS-002)

> **Data**: 2026-12-24  
> **Etapa**: Direção de Arte, Arquitetura de Informação e Planejamento de Formatos (**zero alterações em código, CSS ou componentes nesta entrega**).  
> **Status**: **AGUARDANDO ESCOLHA DO USUÁRIO** antes de registrar ADR definitivo em `DECISIONS.md` e iniciar a implementação.  
> **Referência de decisão**: [`DECISIONS.md` (`D-013`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md) — nenhuma decisão visual da Missão 4.0 é obrigatória.

---

## 1. Diagnóstico Visual Honesto do Estado Atual

> **Nota de transparência (`ui-ux-audit` / `quality-assurance`)**: a checagem de remote debugging do Chrome (`DevToolsActivePort`) retornou `False` neste ambiente. Portanto, este diagnóstico baseia-se em **auditoria estática minuciosa do código JSX/CSS atual** (Procedimento B da Skill `ui-ux-audit`), sem simular screenshots.

### 1.1 Evidências Quantitativas de "Aparência de Template de IA" no Código Real

Auditoria direta dos arquivos atuais em `app/` e `components/`:

| Arquivo atual | `rounded-xl/2xl/full` | Declarações `border` | Gradientes | Sombras | Ícones decorativos | Diagnóstico direto |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `app/page.tsx` | 8 | **24** | 1 | 2 | **11** | Fórmula genérica de landing SaaS: badge pílula + H1 + busca + 3 ícones de confiança + caixa branca à direita + grades 3×3 e 4×4 repetitivas |
| `app/[categoria]/[slug]/page.tsx` | **11** | **25** | 0 | 1 | 8 | Empilhamento contínuo de seções dentro de caixas brancas `rounded-2xl border` |
| `components/rankings/ProductRankingCard.tsx` | 6 | **17** | 0 | 2 | 5 | **~12 caixas arredondadas aninhadas dentro de UM único card** (em um Top 10, o leitor rola por ~130 retângulos com borda!) |
| `components/products/ProductVisual.tsx` | 8 | **14** | **5** | 2 | 0 | 5 gradientes pastel + círculos/brilhos decorativos tentando disfarçar ausência de fotografia real |
| `components/layout/SiteHeader.tsx` | 0 | **18** | 1 | 3 | 5 | 2 faixas fixas empilhadas (~108px de altura constante) repetindo 9 links planos de categorias sem descoberta por intenção |
| `app/comparativos/[slug]/page.tsx` | **11** | **23** | 1 | 3 | 4 | Visualmente quase indistinguível de um guia com tabela — falta dramaticidade de comparação |

### 1.2 Os 7 Problemas Raiz que Impedem o Crivo Certo de Parecer Premium

1. **"Sopa de Cards Aninhados" (`Card-in-Card Soup`)**: em `ProductRankingCard.tsx`, cada especificação individual (`dl > div`) vira uma caixinha com borda, dentro de um card com borda, ao lado de caixinhas coloridas de Prós, Contras, Perfil Recomendado, `ProductVisual` e Lojas Disponíveis. O olho não sabe onde descansar.
2. **Hero previsível de startup/IA**: a Home abre com exatamente o mesmo padrão que centenas de sites gerados por IA usam (pílula no topo → título → parágrafo → input de busca → 3 ícones com frases curtas → card branco à direita + barra degradê de 4px no topo). Falta **editorialidade**, **ponto de vista** e **curiosidade**.
3. **Ausência de diferenciação entre *matéria* e *produto***: rankings, guias, comparativos e categorias compartilham quase a mesma gramática de caixas brancas (`bg-white border-[#E5DFD5] rounded-2xl`).
4. **Placeholder visual que "tenta fingir ser banner"**: `ProductVisual.tsx` usa gradientes suaves e círculos decorativos por categoria. Embora honesto no texto, esteticamente lembra slide corporativo ou card de UI kit genérico.
5. **Navegação rasa e inchada ao mesmo tempo**: o cabeçalho de 2 camadas consome espaço precioso no topo com 8 categorias planas, mas **não oferece** caminhos de descoberta por *necessidade* ("para apartamento pequeno", "para estudar"), *faixa de orçamento* ou *comparações rápidas*.
6. **Monotonia de ritmo vertical**: quase toda seção tem o mesmo container `max-w-6xl`, o mesmo cabeçalho `eyebrow + h2 + link à direita` e a mesma grade de cards do mesmo tamanho.
7. **Botões de afiliados ainda pesados visualmente**: embora menos agressivos que o antigo "semáforo" saturado, 3 botões retangulares com borda, fundo colorido e ponto dentro de outra caixa (`bg-[#FAF8F4] border`) competem com a leitura editorial.

---

## 2. Referências Reais Pesquisadas

Pesquisa de referências internacionais e brasileiras de excelência (analisadas exclusivamente como repertório de UX, composição e tipografia — **sem cópia de marca, layout ou código**):

| Referência | Categoria | O que faz excepcionalmente bem | Lição aplicável ao Crivo Certo |
| :--- | :--- | :--- | :--- |
| **Monocle / Kinfolk / Cereal / Dezeen** | Revistas digitais minimalistas | Masthead de jornal/revista com barra de expediente em micro-tipografia; **cantos vivos (`0px`)**; separação por **filetes finos de `1px`** em vez de caixas com sombra; ritmo de colunas assimétricas e espaço negativo generoso. | Eliminar `rounded-2xl` e bordas repetitivas cria sofisticação imediata mesmo sem fotografias comerciais. |
| **The Strategist (NYMag)** | Portal editorial de recomendações | **Separação visual nítida entre história e objeto comprável**; grid modular assimétrico; rubricas editoriais afiadas acima dos títulos; links de compra naturais integrados ao fluxo de leitura ("Trust first, sell second"). | O leitor precisa distinguir em menos de 1 segundo o que é *conteúdo editorial* do que é *produto recomendável*. |
| **Thingtesting / Gear Patrol / Uncrate** | Descoberta de produtos | Navegação enxuta no topo + exploração por cenários, coleções e tags ricas; proporções previsíveis para objetos; ritmo de catálogo editorial de luxo sem parecer loja virtual. | Descoberta por **necessidade e contexto de uso** mantém o visitante explorando além da busca inicial no Google. |
| **The Verge** | Publicação de tecnologia | Contraste dramático de escala tipográfica (títulos como pôster + metadados técnicos minúsculos em mono); **profundidade plana** (zero sombras, apenas linhas finas e blocos cromáticos pontuais). | Escala tipográfica corajosa e disciplina de profundidade criam identidade memorável sem efeitos artificiais. |
| **RTINGS / Versus / GSMArena / Prisjakt** | Plataformas de comparação | Tabelas estruturadas em grupos retráteis; **filtro "Mostrar só diferenças"**; escalas visuais comparáveis ao lado de números; no mobile, **no máximo 2 itens lado a lado** com coluna de critério fixa e troca rápida. | Comparações técnicas exigem interatividade enxuta e leitura escaneável, jamais tabelas gigantes despejadas sem auxílio visual. |
| **Nexo Jornal / Gama Revista** | Design editorial brasileiro | Referências máximas em português: arquitetura de informação limpa sem poluição visual, tipografia com hierarquia rigorosa para leitura longa e infografia clara que traduz dados técnicos para leigos. | Autoridade no mercado brasileiro nasce de clareza, tradução de siglas técnicas e calma visual — não de banners apelativos. |

---

## 3. Três Direções Criativas Genuinamente Distintas

> Todas as famílias tipográficas abaixo foram **verificadas como disponíveis** em `next/font/google` na versão instalada do Next.js (`16.2.4`). Nenhuma direção depende de bibliotecas pesadas de animação nem compromete Core Web Vitals.

---

### DIREÇÃO A — *"Caderno Técnico"* (Editorial Minimalista Sofisticado)

#### Conceito visual & Personalidade
Um **caderno impresso de análise e escolhas racionais** levado à web. Inspira-se no rigor tipográfico de *Monocle*, *Kinfolk* e *Nexo Jornal*: silêncio visual, precisão suíça, autoridade calma e zero excesso decorativo. Em vez de esconder a falta de fotos comerciais com gradientes, transforma a **ficha técnica e a tipografia** na própria estética da marca.

#### Paleta de Cores (Papel Algodão, Nanquim & Lacre)
| Papel | Cor | Hex | Observação |
| :--- | :--- | :--- | :--- |
| Canvas principal | Papel Algodão | `#F7F5F0` | Quente, editorial, leitura longa sem cansaço |
| Superfície secundária | Pedra Clara / Branco Puro | `#EDEAE2` / `#FFFFFF` | Alternância silenciosa sem sombras |
| Tinta primária | Nanquim | `#111111` | Contraste `> 17:1` |
| Tinta secundária | Grafite Editorial | `#52504B` | Contraste `> 7.4:1` (WCAG AAA) |
| Filetes estruturais | Linha Fina / Regra Forte | `#D6D1C7` (`1px`) / `#111111` (`2px`) | Substituem 90% dos cards arredondados |
| Acento editorial único | **Vermelho-Lacre** | `#A63429` | Usado com extrema parcimônia (`#1`, selo de escolha, detalhes de índice) |
| Contraste institucional | Tinta Profunda | `#141413` | Bloco de manifesto e rodapé |

#### Tipografia
- **Display & Manchetes**: **`Newsreader`** (weights `400`, `500`, `600`, itálico verdadeiro para vereditos e citações editoriais).
- **UI & Corpo de texto**: **`IBM Plex Sans`** (`400`, `500`, `600` — legibilidade cirúrgica em português).
- **Índices, Unidades, Specs & Datas**: **`IBM Plex Mono`** (`400`, `500`, `tabular-nums`, caixa alta em `11px` com tracking `0.08em`).

#### Geometria & Elemento-Assinatura
- **Cantos vivos (`0px–2px`)** e **zero sombras em repouso** (`shadow-none`).
- **Prancheta Tipográfica (`Spec Ledger`)**: para produtos sem foto oficial, um bloco limpo de contorno `1px` sobre papel branco com número serial monumental (`01` em `Newsreader`), marca em `IBM Plex Mono`, e **2–3 barras proporcionais minimalistas** (ex.: capacidade útil ou potência relativa dentro da categoria — 100% factual dos fabricantes) + legenda discreta *"Especificação oficial"*. Quando uma foto oficial autorizada existir, entra limpa em proporção `4:3` sem moldura pesada.

#### Organização da Home (Composição Assimétrica de Capa)
```text
┌─────────────────────────────────────────────────────────────────────────┐
│ CRIVO CERTO  |  Explorar ▾   Rankings   Comparativos   Guias  | [Busca] │  <- 1 única linha 56px
├─────────────────────────────────────────────────────────────────────────┤
│ EDIÇÃO BRASIL · CURADORIA BASEADA EM ESPECIFICAÇÕES OFICIAIS            │  <- micro-linha mono
├───────────────────────────────────────────────┬─────────────────────────┤
│  RANKING DE CAPA · CASA E COZINHA             │ ÍNDICE DA SEMANA        │
│                                               │ 01 Melhores Celulares   │
│  As 10 Melhores Air Fryers para               │ ─────────────────────── │
│  Cozinhas Brasileiras                         │ 02 Notebooks p/ Estudo  │
│  (Newsreader 56px, sem caixa em volta)        │ ─────────────────────── │
│                                               │ 03 Fones Bluetooth      │
│  [Ler ranking completo →]  [Ver tabela]       │ ─────────────────────── │
│  #1 Mondial Grand Family AFN-50 · 5 L · 1900W │ [Buscar no acervo... ↵] │
├─────────────────┬─────────────────┬───────────┴─────┬───────────────────┤
│ POR CATEGORIA   │ POR NECESSIDADE │ POR ORÇAMENTO   │ COMPARAÇÕES A×B   │  <- 4 eixos por filete
├─────────────────┴─────────────────┴─────────────────┴───────────────────┤
│  CURADORIAS EM DESTAQUE (1 horizontal grande + 3 linhas editoriais)     │
├──────────────────────────────────────┬──────────────────────────────────┤
│  GUIAS DE COMPRA (lista em filetes)  │ COMPARATIVOS (duelos em filetes) │
└──────────────────────────────────────┴──────────────────────────────────┘
```

#### Navegação, Cards, Rankings & Comparativos
- **Navegação**: 1 faixa limpa (`56px`) + Mega-Painel *"Explorar"* (3 colunas: Categorias · Necessidades · Orçamento) + busca em overlay limpa (`⌘K` / botão visível em todas as larguras).
- **Cards**: não existem "cards" genéricos; matérias são **colunas editoriais delimitadas por filetes `1px`**, com rubrica em `IBM Plex Mono`, título em `Newsreader`, resumo de 2 linhas e metadado discreto.
- **Rankings**: abertura com **Quadro de Veredito Rápido** (3 colunas separadas por filete vertical para `#1`, `#2`, `#3`); cada item do ranking é uma **seção numerada com `01` grande na margem esquerda**, tabela de especificações em linhas finas (sem caixinhas individuais!), 2 colunas limpas (`+ Pontos fortes` / `— Atenção`) e uma **faixa tipográfica de lojas** (`Mercado Livre ↗` · `Shopee ↗` · `Amazon ↗` com contorno `1px`, altura `44px`, fundo `#111111` apenas no foco/hover ou na ação principal sem competição de cores).
- **Comparativos**: matriz limpa com linha dupla de cabeçalho, toggle *"Destacar diferenças"*, colunas balanceadas separadas por filete vertical e veredito em `Newsreader` itálico.
- **Experiência Mobile**: leitura impecável estilo *NYT / Nexo* — margem confortável (`20px`), zero caixas aninhadas, drawer de navegação organizado em abas limpas, tabela comparativa com troca de coluna rápida.
- **Monetização integrada**: AdSense entra como **faixa editorial separada por duplo filete** com rótulo `PUBLICIDADE` em `IBM Plex Mono 10px` e `my-10` de respiro. Zero confusão visual com links de afiliados.

#### Diferenciais & Limitações
- **Diferenciais**: máxima percepção de luxo/confiança editorial; **funciona lindamente mesmo sem fotos reais de produtos**; zero ruído visual; levíssima em CSS e ideal para Core Web Vitals.
- **Limitações**: visual mais austero pode parecer sério demais se o objetivo futuro for um tom mais pop/viral de redes sociais; exige disciplina tipográfica rigorosa para não ficar seco.

---

### DIREÇÃO B — *"Vitrine Editorial"* (Revista Contemporânea de Descobertas)

#### Conceito visual & Personalidade
Uma **revista digital contemporânea de objetos e estilo de vida útil** (*The Strategist* + *Gama Revista* + *Thingtesting* + *Gear Patrol*). Trata cada recomendação como uma descoberta inteligente para o cotidiano brasileiro — calorosa, humana, expressiva e convidativa à exploração.

#### Paleta de Cores (Galeria Mineral, Botânico & Vermilion)
| Papel | Cor | Hex | Observação |
| :--- | :--- | :--- | :--- |
| Canvas principal | Mineral Claro | `#F9F8F5` | Luminoso e contemporâneo |
| Banda tonal clara | Areia Quente | `#EFECE4` | Seções full-bleed alternadas (sem bordas) |
| Banda editorial profunda | **Verde-Botânico Escuro** | `#1B342D` | Faixa de descobertas/duelos de alto impacto |
| Tinta primária | Carvão | `#16181A` | Contraste `> 16:1` |
| Tinta secundária | Cinza Pedra | `#55595E` | Contraste `> 6.8:1` |
| Acento editorial quente | **Vermilion Editorial** | `#D64927` | Selos de descoberta, rubricas e pontos de atenção |
| Acento de conhecimento | **Azul-Ardósia** | `#234B6E` | Guias de compra e tags de contexto |

#### Tipografia
- **Display & Manchetes**: **`Fraunces`** (serifa expressiva com calor artesanal e personalidade inconfundível — imediatamente afasta qualquer cara de template de IA).
- **UI & Corpo de texto**: **`DM Sans`** (`400`, `500`, `700` — moderna, amigável, excelente escaneabilidade).
- **Rubricas & Dados**: **`JetBrains Mono`** (`11px`, para rubricas de estúdio, medidas e datas).

#### Geometria & Elemento-Assinatura
- **Distinção estrutural clara (lição *The Strategist*)**:
  - *Conteúdo editorial* (artigos, guias, rankings): composição aberta em **bandas full-bleed** com cantos sutis (`4px`), sem caixas fechadas.
  - *Produtos / Objetos*: vivem dentro de um **"Estúdio de Objeto"** (`rounded-2xl` suave sem borda, sobre pedestal mineral `#EFECE4` ou `#F2EFE8`, com silhueta/ilustração vetorial arquitetônica limpa de linha fina específica por família de objeto — air fryer, smartphone, notebook, fone, aspirador, teclado, mouse, headset — até que fotos recortadas autorizadas sejam adicionadas).
- **Navegação por Cenários de Vida**: pílulas editoriais contextuais (*"Para cozinhar sem óleo para 4+"*, *"Para estudar sem travar"*, *"Para ouvir no ônibus"*).

#### Organização da Home (Revista de Descobertas em Bandas)
```text
┌─────────────────────────────────────────────────────────────────────────┐
│ CRIVO CERTO       Explorar ▾   Descobertas   Comparativos   Guias  [🔍] │  <- 1 linha limpa 60px
├─────────────────────────────────────────────────────────────────────────┤
│ [BANDA MINERAL — CAPA DE REVISTA]                                       │
│  Esquerda (7 cols):                │ Direita (5 cols — Objetos em foco): │
│  DESCOBERTA DA SEMANA              │ ┌────────────────┐ ┌─────────────┐ │
│  O que realmente muda em           │ │ [Ilustração    │ │ [Objeto #2] │ │
│  uma Air Fryer de 5 litros         │ │  Air Fryer]    │ │  Galaxy A55 │ │
│  (Fraunces 54px expressivo)        │ │  #1 Família →  │ ├─────────────┤ │
│                                    │ └────────────────┘ │ [Objeto #3] │ │
│  Cenários: [Cozinha] [Estudo] [5G] │                    │  QCY H3 ANC │ │
├─────────────────────────────────────────────────────────────────────────┤
│ [BANDA AREIA FULL-BLEED — ESCOLHA POR NECESSIDADE]                      │
│  Mosaico assimétrico (2 largos + 3 médios) por cenário real de uso      │
├─────────────────────────────────────────────────────────────────────────┤
│ [BANDA BRANCA — RANKINGS EM DESTAQUE]                                   │
│  1 destaque horizontal amplo (com mini-faixa #1/#2/#3) + 2 editoriais   │
├─────────────────────────────────────────────────────────────────────────┤
│ [BANDA BOTÂNICO ESCURO #1B342D — DUELOS A vs B]                         │
│  "Digital ou Analógica?"  ·  "Intra ou Over-Ear?"  ·  "Mecânico ou..."  │
├─────────────────────────────────────────────────────────────────────────┤
│ [BANDA MINERAL — GUIAS DE COMPRA + COMPROMISSO EDITORIAL]               │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Navegação, Cards, Rankings & Comparativos
- **Navegação**: 1 faixa única (`60px`) com dropdown curado *"Explorar"* + atalho direto para *"Descobertas"* + busca em modal/overlay elegante com sugestões por cenário.
- **Cards**: nunca repetidos em 3×3 idêntico — mistura de destaque horizontal + cartas de objeto em pedestal mineral + lista editorial limpa para guias.
- **Rankings**: abertura estilo revista com **3 pedestais de objeto lado a lado** (*Escolha Principal*, *Melhor Compacto*, *Melhor para Família*); corpo em capítulos limpos onde o pedestal do objeto flutua à esquerda e o texto editorial ("Por que entrou no Crivo", especificações essenciais em 2 colunas sem caixas e barra limpa de lojas com botões monocromáticos elegantes + nome explícito da loja) fica à direita.
- **Comparativos**: duelos em faixa escura/contrastante no topo (*Lado A* vs *Lado B* frente a frente) + tabela limpa + veredito por perfil de rotina.
- **Experiência Mobile**: sensação de revista-app moderna — trilhos horizontais suaves para *Descobertas por Necessidade*, cards de objeto legíveis e espaçados, busca/filtros em bottom-sheet confortável para o polegar.
- **Monetização integrada**: slots AdSense inseridos exclusivamente **entre bandas full-bleed** (com sua própria faixa neutra de respiro), preservando total separação visual dos pedestais de produto e botões de afiliados.

#### Diferenciais & Limitações
- **Diferenciais**: maior **personalidade, memorabilidade e apelo de retorno** (transforma busca pontual em descoberta espontânea); excelente para novos formatos como *Seleções Sazonais*, *Por Necessidade* e *Alternativas*.
- **Limitações**: demanda mais cuidado criativo contínuo (criar silhuetas vetoriais ou fotos editoriais limpas por categoria para os pedestais não perderem o charme).

---

### DIREÇÃO C — *"Bancada de Decisão"* (Plataforma Premium de Comparação)

#### Conceito visual & Personalidade
Uma **ferramenta editorial de alta precisão para decidir compras complexas** (*RTINGS* + *Versus* + *GSMArena* + rigor tipográfico de produto digital moderno). Não tenta parecer revista de lifestyle nem blog de ofertas: posiciona o Crivo Certo como a **bancada técnica mais confiável do Brasil** para comparar especificações oficiais lado a lado.

#### Paleta de Cores (Instrumentação Limpa, Cobalto & Esmeralda Técnico)
| Papel | Cor | Hex | Observação |
| :--- | :--- | :--- | :--- |
| Canvas principal | Cinza-Gelo Técnico | `#F3F5F8` | Neutro frio que destaca tabelas brancas |
| Superfície de dados | Branco Puro | `#FFFFFF` | Matrizes, dossiês e controles |
| Barra de contexto / contraste | Obsidiana | `#0E141B` | Cabeçalhos comparativos e rodapé |
| Tinta primária | Obsidiana | `#0E141B` | Contraste `> 18:1` |
| Tinta secundária | Ardósia Técnica | `#4A5668` | Contraste `> 7.1:1` |
| Acento funcional primário | **Azul-Cobalto** | `#1A4FD6` | Controles ativos, seleção de filtro, links de decisão |
| Indicador positivo / técnico | **Esmeralda Técnico** | `#0D7A5A` | Destaque de atributo superior factual / prós |
| Indicador de atenção | **Âmbar Técnico** | `#B45309` | Alertas objetivos (voltagem, peso, ausência de 5G) |

#### Tipografia
- **Display & Cabeçalhos**: **`Bricolage Grotesque`** (`600`, `700` — contemporânea, marcante, com personalidade técnica sem ser fria como Arial/Roboto).
- **Corpo, Tabelas & UI**: **`Inter`** (`400`, `500`, `600` — campeã de legibilidade em densidades tabulares e mobile).
- **Specs, Unidades & Números**: **`JetBrains Mono`** (`400`, `500`, `tabular-nums` em `1500W`, `5,0 L`, `120 Hz`, `ABNT2`).

#### Geometria & Elemento-Assinatura
- **Grid estruturado de precisão (`6px` de raio, linhas `#DDE2E8`, zero gradientes, zero sombras pesadas)**.
- **Escalas Factuais & Filtros de Decisão**:
  - **Barras proporcionais factuais** dentro dos rankings e comparativos (comparando visualmente medidas oficiais da ficha — ex.: capacidade em litros ou autonomia declarada — sem inventar notas `9.2/10`).
  - **Toggle "Mostrar só diferenças"** nos comparativos e **filtros rápidos por perfil** no topo dos rankings (ex.: *Todos | Família 5L+ | Compacta | Digital*).
  - **Tabela Compacta "Onde Conferir"** (1 linha enxuta por loja com domínio claro + ação direta `"Conferir ↗"` — acaba com botões coloridos gigantes competindo!).

#### Organização da Home (Portal de Decisão Direta)
```text
┌─────────────────────────────────────────────────────────────────────────┐
│ CRIVO CERTO  │ [🔍 Buscar produto, modelo ou dúvida... ⌘K] │ Explorar ▾ │  <- Command bar 60px
├─────────────────────────────────────────────────────────────────────────┤
│ [HERO UTILITÁRIO — DECIDA COM DADOS OFICIAIS]                           │
│  Esquerda (6 cols):                 │ Direita (6 cols — Preview Matriz):│
│  Compare especificações reais       │ ┌───────────────────────────────┐ │
│  antes de abrir o carrinho          │ │ TOP 10 AIR FRYERS · RESUMO    │ │
│  (Bricolage Grotesque 46px)         │ │ #1 Mondial 5L  █████░  1900W  │ │
│                                     │ │ #2 Philips 4,1L ████░░ 1400W  │ │
│  Atalhos rápidos:                   │ │ #3 Oster 12L   ██████  1800W  │ │
│  [Air Fryers] [Celulares] [Fones]   │ │ [Abrir comparativo completo →]│ │
│                                     │ └───────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────┤
│ [ABAS DE DESCOBERTA: Categorias | Por Necessidade | Por Orçamento]      │
│  (1 bloco dinâmico limpo em vez de 3 seções empilhadas)                 │
├─────────────────────────────────────────────────────────────────────────┤
│ [ÍNDICE DE RANKINGS — LISTA TABULAR ESCANEÁVEL]                         │
│  Ranking                  | #1 Atual             | Modelos | Ação       │
│  Melhores Air Fryers      | Mondial AFN-50       | 10      | Comparar → │
│  Celulares Custo-Benef.   | Samsung Galaxy A55   | 6       | Comparar → │
├──────────────────────────────────────┬──────────────────────────────────┤
│ [DUELOS A vs B — COMPARATIVOS]       │ [GUIAS DE ESCOLHA TÉCNICA]       │
└──────────────────────────────────────┴──────────────────────────────────┘
```

#### Navegação, Cards, Rankings & Comparativos
- **Navegação**: Barra de comando única (`60px`) com busca central real (visível no desktop e via botão dedicado no tablet/mobile) + menu *"Explorar"* estruturado por eixo (*Categorias*, *Necessidades*, *Orçamento*, *Comparações*).
- **Cards**: substituídos em grande parte por **linhas tabulares escaneáveis** e **dossiês estruturados** — redução drástica de caixas idênticas.
- **Rankings**: barra de perfil no topo (*Melhor Geral*, *Melhor Compacto*, *Maior Capacidade*), **Matriz Comparativa Interativa** (com filtros e ordenação por atributo oficial), e dossiês enxutos de produto com tabela de lojas em linhas limpas (`Mercado Livre`, `Shopee`, `Amazon`).
- **Comparativos**: o formato estrela desta direção — cabeçalho sticky de 2–4 produtos, botão *"Só diferenças"*, marcação visual factual de vantagem por linha técnica e accordions para especificações longas.
- **Experiência Mobile**: máximo rigor ergonômico — no máximo **2 colunas de produto lado a lado** com seletor rápido de troca, accordions progressivos para evitar rolagem eterna e busca sempre a um toque.
- **Monetização integrada**: espaços AdSense em faixas neutras `#E9EDF2` claramente delimitadas entre módulos estruturais (nunca colados à tabela "Onde conferir").

#### Diferenciais & Limitações
- **Diferenciais**: velocidade imbatível para o comprador com intenção comercial alta (busca do Google → decisão rápida → clique qualificado); eleva comparativos múltiplos e rankings técnicos a outro patamar; não precisa de fotos glamourosas para brilhar.
- **Limitações**: menor carga emocional/editorial para leitores em modo descoberta casual; requer pequenos componentes client-side extras (filtros/toggles) mantendo disciplina de Server Components.

---

## 4. Comparação Direta das Três Propostas

| Dimensão | Direção A — *Caderno Técnico* | Direção B — *Vitrine Editorial* | Direção C — *Bancada de Decisão* |
| :--- | :--- | :--- | :--- |
| **Arquétipo** | Revista minimalista impressa (*Monocle / Nexo*) | Revista de descobertas (*The Strategist / Gama*) | Plataforma de comparação (*RTINGS / Versus*) |
| **Tipografia** | `Newsreader` + `IBM Plex Sans` + `IBM Plex Mono` | `Fraunces` + `DM Sans` + `JetBrains Mono` | `Bricolage Grotesque` + `Inter` + `JetBrains Mono` |
| **Paleta** | Algodão `#F7F5F0`, Nanquim `#111111`, Lacre `#A63429` | Mineral `#F9F8F5`, Botânico `#1B342D`, Vermilion `#D64927` | Gelo `#F3F5F8`, Obsidiana `#0E141B`, Cobalto `#1A4FD6` |
| **Geometria** | Cantos vivos (`0–2px`), filetes `1px`, zero sombras | Bandas full-bleed + pedestais limpos p/ objetos | Grid tabular limpo (`6px`), linhas precisas, micro-escalas |
| **Sem fotos reais hoje** | **Excelente** (prancheta tipográfica é a própria assinatura) | **Média** (exige ilustrações vetoriais limpas por família) | **Muito boa** (dados + barras proporcionais dominam) |
| **Anti-"template de IA"** | **Máximo** (inconfundível no Brasil) | **Muito alto** (`Fraunces` + bandas + pedestais) | **Alto** (utilidade real substitui decoração) |
| **Conversão Afiliados** | Alta por confiança/autoridade | Alta em descoberta e impulso qualificado | **Máxima** em intenção comercial direta |
| **Convivência AdSense** | Excelente (anúncio de revista entre filetes) | Excelente (anúncio entre bandas full-bleed) | Boa (faixas neutras entre módulos) |
| **Complexidade de manter** | **Baixa** (CSS enxuto, quase 100% Server Components) | Média (arte dos pedestais/ilustrações) | Média (toggles/filtros client-side bem contidos) |
| **Aderência aos 10 formatos** | Excelente em leitura, guias, análises, Top 5/10 | Excelente em descobertas, sazonais, necessidades | Excelente em A×B, comparação múltipla, tiers, Top 10 |

---

## 5. Recomendação Fundamentada (Aguardando Sua Decisão)

> **Não escolhemos nada definitivamente sem sua aprovação.** Você pode aprovar **Direção A pura**, **Direção B pura**, **Direção C pura** ou a **síntese recomendada** abaixo.

### Recomendação Principal: **Direção A (*Caderno Técnico*) como espinha dorsal visual, enriquecida por dois módulos específicos de B e C**

**Por que esta é a aposta mais forte e sustentável para o Crivo Certo hoje:**
1. **Resolve o maior gargalo real do projeto (ausência de fotos licenciadas de produtos)**: enquanto a Direção B depende de ilustrações ou fotos impecáveis para sustentar seu charme visual, a **Direção A** transforma a própria tipografia (`Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`), os filetes finos e a prancheta de especificações em uma assinatura visual de revista de alto padrão — hoje sem fotos, e ainda mais sofisticada no futuro quando fotos oficiais entrarem.
2. **Ruptura imediata com a "aparência de IA"**: abandonar `rounded-2xl`, gradientes pastel e cards aninhados em favor de cantos vivos (`0–2px`), filetes `1px`, assimetria editorial e respiro de papel cria uma identidade que nenhum portal brasileiro de afiliados tem hoje.
3. **O melhor de B e C sem diluir a identidade**:
   - Da **Direção B**: adotamos a **arquitetura de descoberta por Necessidade** (no mega-menu e na Home) e a **regra de distinção visual entre *matéria editorial* e *objeto recomendável***.
   - Da **Direção C**: adotamos nos **Rankings e Comparativos** o **toggle "Mostrar só diferenças"** e as **barras proporcionais factuais** (calculadas apenas de especificações reais dos fabricantes), elevando a utilidade de decisão sem perder a elegância editorial.
4. **Performance e monetização**: quase 100% Server Components, CSS extremamente leve, CLS sob controle e separação natural entre conteúdo, links de afiliados e blocos Google AdSense.

---

## 6. Nova Arquitetura de Informação e Navegação

### 6.1 Princípio: Menu Principal Enxuto + Descoberta Multidimensional sem Poluição

O cabeçalho deixa de ter **2 barras sticky empilhadas (~108px)** com 9 links soltos e passa a ter **1 única barra sticky limpa (`56–60px`)** em todas as resoluções:

```text
Desktop:  [CRIVO CERTO]    Explorar ▾   Rankings   Comparativos   Guias    [Buscar ⌘K]
Tablet:   [CRIVO CERTO]    Explorar ▾   Rankings   Comparativos            [Buscar]
Mobile:   [CRIVO CERTO]                                            [Buscar] [Menu]
```

### 6.2 Painel *"Explorar"* (Mega-Sheet Desktop / Drawer em Abas no Mobile)

Ao clicar em **Explorar**, abre-se um painel estruturado em **4 eixos claros** (sem menus suspensos infinitos nem barra horizontal entupida):

| Eixo | O que mostra | Exemplo de rota / destino | Compatibilidade com `[categoria]` |
| :--- | :--- | :--- | :--- |
| **1. Por Categoria** | As 8 categorias ativas agrupadas em 3 grandes mundos (*Casa & Cozinha*, *Tech & Mobile*, *Setup & Periféricos*) | `/casa-e-cozinha`, `/celulares`, `/informatica`, etc. | Preservadas 100% (inclui rotas legadas) |
| **2. Por Necessidade** | Cenários práticos da vida real | `/para/cozinha-compacta`, `/para/estudar-e-trabalhar`, `/para/jogos-fps` | Novo prefixo `/para/[slug]` — **zero colisão** com `data/categorias.ts` |
| **3. Por Orçamento (Tiers)** | Faixas transparentes de mercado (*Entrada*, *Intermediário*, *Premium* — sem inventar preços fixos) | `/orcamento/ate-faixa-entrada`, `/orcamento/custo-beneficio` | Novo prefixo `/orcamento/[slug]` — **zero colisão** |
| **4. Formatos & Descobertas** | Acesso direto aos tipos de conteúdo e curadorias | `/rankings`, `/comparativos`, `/guias`, `/alternativas`, `/analises`, `/selecoes` | Prefixos estáticos dedicados — **zero colisão** |

### 6.3 Busca Contextual (Resolvendo Tablet e Mobile de Vez)
- Um único componente de **Busca em Overlay/Command Sheet** acionável em `320px`, `390px`, `768px`, `1023px` e `1440px` (além da página SSR `/buscar?q=...` preservada como `noindex, follow`), mostrando sugestões reais de categorias, rankings populares e dúvidas comuns antes mesmo de digitar.

---

## 7. Estratégia para os 10 Formatos Editoriais (Layouts Distintos)

Cada formato responde a uma intenção de busca diferente e terá **estrutura visual própria** — nunca o mesmo template reciclado. Todos obedecem à regra de **tolerância zero a preços, estrelas, reviews ou testes físicos inventados**.

| # | Formato | Intenção do Leitor | Layout Distinto (por que não parece o mesmo template) | Modelagem & Rota | Schema.org | Onda |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **1** | **Top 10** | Pesquisa ampla ("top 10 melhores X") | Quadro de Veredito Top 3 + barra de salto + Matriz Comparativa + capítulos numerados (`01–10`) com `AdInFeed` entre blocos | Existente (`RankingSchema`, `/[categoria]/[slug]`) | `ItemList`, `Article`, `FAQPage`, `BreadcrumbList` | **Onda 1 (redesign)** |
| **2** | **Top 5** | Decisão rápida ("5 melhores X") | **Layout mais denso e direto**: abertura com os 5 perfis em grade horizontal de resumo + fichas concisas em 2 colunas (sem exigir rolagem longa de Top 10) | Existente (`RankingSchema` com `formato: "top5"` ou inferido por `itens.length <= 5`, `/[categoria]/[slug]`) | `ItemList`, `Article`, `FAQPage`, `BreadcrumbList` | **Onda 1 (redesign)** |
| **3** | **Comparação A vs B** | Dúvida binária ("digital ou analógica?") | **Placar Frente a Frente** no topo + tabela com toggle *"Só diferenças"* + duas colunas balanceadas de prós/quando escolher + veredito tipográfico | Existente (`ComparativoSchema`, `/comparativos/[slug]`) | `Article`, `FAQPage`, `BreadcrumbList` | **Onda 1 (redesign)** |
| **4** | **Guia de Compra** | Educação pré-compra ("como escolher X") | **Artigo editorial puro** (`max-w-[65ch]`), sumário lateral sticky limpo, glossário visual de siglas técnicas e checklist destacável ao final | Existente (`GuiaCompraSchema`, `/guias/[slug]`) | `Article`, `FAQPage`, `BreadcrumbList` | **Onda 1 (redesign)** |
| **5** | **Comparação Múltipla (3–5 modelos)** | Finalistas decididos ("Modelo A vs B vs C") | **Matriz-protagonista transposta** (modelos em colunas sticky, até 2 visíveis no mobile com seletor de troca), destaque factual por critério e toggle *"Só diferenças"* | Novo schema + ADR (`/comparativos/[slug]` discriminado ou `/comparar/[slug]`) | `ItemList`, `Article`, `FAQPage` | **Onda 2** |
| **6** | **Produtos por Necessidade** | Cenário real ("melhor X para apartamento pequeno") | Abre com **Quadro de Requisitos do Cenário** (*O que é obrigatório* vs *O que desqualifica*) antes dos 3–6 modelos selecionados | Novo schema + ADR (`/para/[slug]`) | `ItemList`, `Article`, `FAQPage` | **Onda 2** |
| **7** | **Produtos por Orçamento (Tiers)** | Limite financeiro ("bom e barato" / "intermediário") | **Escada de Tiers** (*Entrada → Intermediário → Premium*) mostrando o que você ganha ao subir de patamar — sem preços fixos fabricados | Novo schema + ADR (`/orcamento/[slug]`) | `ItemList` (sem `offers.price`), `Article`, `FAQPage` | **Onda 2** |
| **8** | **Alternativas a Populares** | Substituto de modelo caro/esgotado | **Cartão do Modelo de Referência** fixado no topo + **Tabela Delta** (*O que iguala · O que ganha · O que abre mão*) para 3–6 alternativas | Novo schema + ADR (`/alternativas/[slug]`) | `ItemList`, `Article`, `FAQPage` | **Onda 3** |
| **9** | **Análise Individual** | Busca pelo modelo exato ("X vale a pena?") | **Dossiê Técnico de 2 Colunas**: ficha completa agrupada + *Faz sentido para / Não faz sentido para* + concorrentes diretos + faixa multilojas. Rótulo explícito: *"Análise baseada em especificações oficiais"* | Novo schema + ADR (`/analises/[slug]`) | `Article`, `Product` (sem `offers.price`/`aggregateRating`), `FAQPage` | **Onda 3** |
| **10** | **Seleções Editoriais / Sazonais** | Descoberta temática ou época do ano | **Vitrine Editorial em Capítulos Temáticos** por perfil de presente/uso, data de validade visível (move para `arquivado` pós-temporada) e atalhos para rankings evergreen | Novo schema + ADR (`/selecoes/[slug]`) | `ItemList`, `Article` | **Onda 3** |

---

## 8. Plano de Implementação Faseado (Somente Após Sua Aprovação)

Cada onda termina com gates completos (`npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, `.agents/skills/quality-assurance/scripts/smoke-test.ps1`) e atualização de `PROJECT_STATE.md` / `NEXT_STEPS.md`.

### Onda 0 — Decisão e Contrato Visual (Pré-requisito)
- Usuário escolhe **Direção A**, **Direção B**, **Direção C** ou a **síntese recomendada (A + módulos de B/C)**.
- Registrar novo ADR (`D-014`) em `DECISIONS.md` definindo direção escolhida, fontes, paleta e estratégia de navegação.

### Onda 1 — Fundação Visual, Marca e Navegação (`design-system`, `frontend-design`, `responsive-design`)
- Atualizar tokens em `app/globals.css` e fontes em `app/layout.tsx` conforme a direção escolhida.
- Refinar `BrandLogo.tsx` e assets de metadados (`icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `manifest.ts`) para harmonia total com a nova identidade.
- Construir o novo **`SiteHeader`** de 1 linha (`56–60px`) + painel **Explorar** + **Busca Overlay** (com acesso impecável em `320/390/768/1023/1440px`) + novo **`SiteFooter`**.
- Reconstruir primitivas sem "card soup": `ProductVisual` (nova assinatura visual escolhida), `AffiliateButton` (links multilojas limpos sem poluição visual), `AdSlot`/wrappers (separação editorial rigorosa) e `FaqAccordion`.

### Onda 2 — Redesign das 4 Páginas Principais Existentes (`frontend-design`, `conversion-design`, `seo-editorial`)
- **Home (`app/page.tsx`)**: nova composição editorial de capa, eliminação do hero SaaS e das grades repetitivas.
- **Rankings (`app/[categoria]/[slug]/page.tsx`)**: diferenciação visual automática entre **Top 10** e **Top 5**, novo quadro de veredito, novo `ComparisonTable` (com toggle *"Só diferenças"* + mobile otimizado) e novo `ProductRankingCard` sem caixas aninhadas.
- **Guias (`app/guias/[slug]/page.tsx`)** e **Comparativos (`app/comparativos/[slug]/page.tsx`)**: layouts distintos, leitura limpa e `scroll-mt` calibrado à altura exata do novo header de 1 linha.
- **Categorias, Busca, Diretórios e Institucionais**: alinhamento visual coeso preservando todas as rotas legadas e regras AdSense (zero anúncios em páginas restritas).

### Onda 3 — Expansão dos Novos Formatos Editoriais (`content-experiences`, `nextjs-architecture`, `seo-editorial`)
- Registrar ADR (`D-015`) de modelagem de schemas Zod v4 (`lib/validators/catalogo.ts`) e prefixos de rota (`/para`, `/orcamento`, `/alternativas`, `/analises`, `/selecoes`).
- Implementar primeiro lote prioritário (ex.: **Comparação Múltipla**, **Produtos por Necessidade** e **Produtos por Orçamento**) com páginas-piloto reais verificadas, inclusão no `app/sitemap.ts` e testes em `tests/catalogo.test.ts`.
- Implementar segundo lote (**Alternativas**, **Análise Individual**, **Seleções Editoriais/Sazonais**).

### Onda 4 — QA Real, Performance e Preparação Final (`quality-assurance`, `ui-ux-audit`, `vercel-operations`)
- Rodar `tsc`, `lint`, `npm test`, `npm run build` e `smoke-test.ps1 -Port 3015`.
- Executar inspeção visual em navegador real nas 5 resoluções (`320px`, `390px`, `768px`, `1023px`, `1440px`) assim que o remote debugging do Chrome estiver ativo ou via Preview Deploy na Vercel — atualizando `VISUAL_QA_REPORT.md` com evidências reais.
- Sincronizar documentação (`DESIGN_SYSTEM.md`, `REDESIGN_REPORT.md`, `SEO_STRATEGY.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`).
