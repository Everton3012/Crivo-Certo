# INFORMATION_ARCHITECTURE.md — Arquitetura de Informação (Crivo Certo 5.0)

> **Decisão vigente**: `D-017` (substituindo o layout e a navegação de `D-014`)  
> **Data**: `2026-12-25` · **Base de pesquisa**: [`MARKET_UX_RESEARCH.md`](file:///c:/repositorios/afiliado-ml/MARKET_UX_RESEARCH.md)

---

## 1. Princípios de Organização

1. **Separação clara entre Navegação (Categorias) e Refinamento (Filtros)**:
   - O menu principal expõe grandes departamentos, categorias ativas e caminhos de descoberta sem sobrecarregar o topo.
   - Atributos técnicos (capacidade, potência, OIS, IP67, peso, switches) e dimensões de classificação (faixa de investimento, intensidade de uso, nível técnico, marca, loja) ficam no motor de filtros em `/explorar`.
2. **Busca sempre visível (Desktop, Tablet e Mobile)**:
   - Em `md+` (`768px`–`1440px`), a barra de busca com sugestões instantâneas fica no centro do header sticky.
   - Em `< md` (`320px`–`767px`), a barra de busca ocupa uma faixa própria logo abaixo do logotipo, sempre visível sem precisar abrir menus ou modais.
   - `Ctrl+K` / `⌘K` abre o `SearchOverlay` rápido.
3. **Zero páginas vazias indexáveis**:
   - Apenas departamentos com `status: "ativo"` (3 departamentos com 47 produtos reais) geram rotas SSG e entram no `sitemap.xml`.
   - Os 15 departamentos em `em_expansao` aparecem no mapa transparente em `/departamentos`, mas retornam HTTP `404` real se acessados diretamente até receberem produtos verificados.
4. **Higiene SEO em filtros**:
   - `/explorar` sem query string é indexável (`index, follow`).
   - `/explorar?*` com filtros ativos emite `noindex, follow` e canonical `/explorar`.
   - `/buscar` permanece `noindex, follow` e bloqueada em `robots.txt`.

---

## 2. Mapa de Navegação Global (`SiteHeader`)

| Elemento | Desktop (`lg+`) | Tablet (`md`–`1023px`) | Mobile (`320px`–`767px`) |
| :--- | :--- | :--- | :--- |
| Logotipo | `BrandLogo horizontal` | `BrandLogo compact` | `BrandLogo compact` |
| Barra de busca | Sempre visível no centro + autocomplete instantâneo | Sempre visível no centro + autocomplete instantâneo | Sempre visível na linha 2 do header + autocomplete instantâneo |
| Departamentos | Dropdown com os 3 departamentos ativos + atalhos por objetivo | Dropdown com os 3 departamentos ativos + atalhos por objetivo | Drawer mobile com atalhos e departamentos ativos |
| Links diretos | `Explorar`, `Rankings`, `Comparar`, `Guias` | `Explorar`, `Rankings` + Menu drawer (`Comparar`, `Guias`, etc.) | Botão `Filtros` (`/explorar`) + Menu drawer (`44×44px`) |

---

## 3. Estrutura Hierárquica e URLs

```text
/                                   # Home amigável (busca hero, departamentos, categorias, necessidades, rankings, comparativos, orçamento, kits, guias)
├── /departamentos                  # Diretório dos 18 departamentos (3 ativos + 15 em expansão)
│   └── /departamentos/[slug]       # Hub SSG apenas para departamentos ativos (404 para em_expansao)
├── /categorias                     # Diretório das 8 categorias ativas
├── /[categoria]                    # Hub de categoria (rankings, guias, comparativos + atalho /explorar?categoria=...)
│   └── /[categoria]/[slug]         # Rankings Top 10 e Top 5 (preserva rotas legadas)
├── /explorar                       # Descoberta universal com filtros dinâmicos, chips ativos e comparador contextual
├── /rankings                       # Diretório filtrável de rankings
├── /comparar                       # Índice de comparações múltiplas (3–5 modelos)
│   └── /comparar/[slug]            # Matriz interativa lado a lado com filtro de diferenças
├── /comparativos                   # Índice de duelos A vs B
│   └── /comparativos/[slug]        # Comparação A vs B com veredito prático
├── /para                           # Índice por necessidade / cenário real (incl. Top 3)
│   └── /para/[slug]                # Seleção orientada ao problema (requisitos obrigatórios antes dos produtos)
├── /orcamento                      # Índice por faixa de investimento / patamar
│   └── /orcamento/[slug]           # Escada Econômico → Intermediário → Avançado (sem preços falsos)
├── /alternativas                   # Índice de substitutos para produtos populares
│   └── /alternativas/[slug]        # Referência fixa + tabela delta (o que iguala vs. o que muda)
├── /analises                       # Índice de análises individuais
│   └── /analises/[slug]            # Ficha completa verificada + concorrentes diretos
├── /selecoes                       # Índice de kits, presentes e datas sazonais
│   └── /selecoes/[slug]            # Curadoria temática com validade e revisão programada
├── /guias                          # Índice de guias de compra
│   └── /guias/[slug]               # Guia educativo com sumário e checklist
├── /buscar                         # Busca SSR (noindex, sugestões populares e zero-result recovery)
├── /sobre, /contato, /politica-editorial, /divulgacao-de-afiliados,
│   /politica-de-privacidade, /politica-de-cookies, /termos-de-uso
└── /admin, /api/*                  # Fail-closed + X-Robots-Tag: noindex, nofollow
```

---

## 4. Hierarquia de Dados do Catálogo (Profundidade Flexível)

```text
Departamento (18 modelados: 3 ativos + 15 em expansão)
  └─ Categoria (8 ativas)
       └─ Subcategoria (opcional, 7 ativas)
            └─ Tipo de Produto (20 schemas: 9 ativos + 11 blueprints)
                 └─ Família (opcional)
                      └─ Produto (47 reais em data/produtos.ts)
                           ├─ Classificação Multidimensional (7 dimensões em data/classificacao-produtos.ts)
                           ├─ Variantes reais (voltagem, memória, switch, SO)
                           └─ Ofertas por Loja (141 ofertas mapeadas em data/links-afiliados.ts)
```
