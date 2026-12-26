# CATALOG_EXPANSION_REPORT.md — Expansão Universal do Catálogo (Missão Master 6.0)

> **Data**: 2026-12-26  
> **Escopo**: Expansão de **211 → 500 produtos reais verificáveis** comercializados no Brasil, com classificação multidimensional em 7 dimensões e cobertura de **100% (500/500)** em rankings publicados.

---

## 1. Evolução Quantitativa (Antes × Depois)

| Métrica | Antes (Expansão v2) | Depois (Missão 6.0 / v3) | Delta |
| :--- | :---: | :---: | :---: |
| Departamentos ativos | 18 | **18** (`0` `em_expansao`) | — |
| Categorias ativas | 23 | **23** | — |
| Subcategorias ativas | 7 | **27** | **+20** |
| Tipos de produto (`TipoProduto`) | 57 | **63** | **+6** |
| Produtos reais verificáveis | 211 | **500** | **+289** |
| Classificações multidimensionais (7 eixos) | 211 | **500** | **+289** |
| Produtos cobertos em rankings publicados | 211 | **500 (100%)** | **+289** |
| Linhas no template CSV (`produtoId;lojaId;urlAfiliado`) | 633 | **1.500** | **+867** |
| Erros Zod / integridade referencial | 0 | **0** | — |
| Preços, descontos ou notas fictícias (`R$` / estrelas) | 0 | **0** | — |

---

## 2. Novos Tipos de Produto Adicionados (`57 → 63`)

Adicionados em [`data/taxonomia-expansao.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia-expansao.ts), cada um com escala contextual própria e mínimo de 3 atributos dinâmicos comparáveis:

1. `ssd-armazenamento` (`informatica` / `redes-e-armazenamento`) — SATA III, NVMe PCIe 3.0/4.0 e SSD externo USB-C.
2. `roteador-wifi` (`informatica` / `redes-e-armazenamento`) — Wi-Fi 5 (AC), Wi-Fi 6 (AX) e sistemas Mesh.
3. `impressora-domestica` (`informatica` / `redes-e-armazenamento`) — Tanque de tinta e laser monocromática.
4. `micro-ondas` (`eletrodomesticos` / `micro-ondas-e-tratamento-agua`) — Compactos 20–23 L e família 30–34 L.
5. `batedeira-multiprocessador` (`casa-e-cozinha` / `preparo-e-batedeiras`) — Planetárias, multiprocessadores e mixers.
6. `escova-dente-eletrica` (`beleza` / `cabelo-barba-e-higiene`) — Oscilantes-rotatórias e sônicas.

---

## 3. Novos Lotes de Produtos (`+289` em Arquivos Disjuntos)

| Lote | Arquivos | Produtos | Escopo |
| :--- | :--- | :---: | :--- |
| Tech | `data/produtos-v3-tech.ts` + `data/classificacao-v3-tech.ts` | **60** | `celulares` (15), `informatica` (25), `tecnologia` (20) |
| Casa & Smart | `data/produtos-v3-casa.ts` + `data/classificacao-v3-casa.ts` | **55** | `casa-e-cozinha` (20), `eletrodomesticos` (20), `moveis-e-colchoes` (8), `casa-inteligente` (7) |
| Games & Office | `data/produtos-v3-games-office.ts` + `data/classificacao-v3-games-office.ts` | **45** | `teclados` (9), `mouses` (9), `headsets` (7), `escritorio` (10), `profissional-e-presentes` (10) |
| Estilo & Saúde | `data/produtos-v3-estilo-saude.ts` + `data/classificacao-v3-estilo-saude.ts` | **45** | `beleza` (15), `saude-e-bem-estar` (15), `moda-esportiva` (15) |
| Esporte, Auto & Ferr. | `data/produtos-v3-esporte-auto-ferr.ts` + `data/classificacao-v3-esporte-auto-ferr.ts` | **44** | `esporte-e-corrida` (15), `automotivo-e-motos` (14), `ferramentas` (15) |
| Família & Hobbies | `data/produtos-v3-familia-hobbies.ts` + `data/classificacao-v3-familia-hobbies.ts` | **40** | `pets-e-cuidados` (10), `bebes-e-infantil` (10), `viagem-e-malas` (6), `hobbies-e-criatividade` (7), `alimentos-e-sustentaveis` (7) |
| **Total v3** | **12 novos módulos** | **289** | **100% integrados em `data/produtos.ts` e `data/classificacao-produtos.ts`** |

---

## 4. Distribuição Final por Departamento (18/18 Ativos)

| Departamento | Produtos | Rankings Publicados |
| :--- | :---: | :---: |
| `tecnologia-e-eletronicos` | **90** | **20** |
| `casa-e-cozinha` | **69** | **14** |
| `games-e-entretenimento` | **43** | **10** |
| `beleza-e-cuidados-pessoais` | **24** | **6** |
| `saude-bem-estar-e-acessibilidade` | **24** | **6** |
| `moda-e-acessorios` | **24** | **6** |
| `ferramentas-e-construcao` | **24** | **6** |
| `esporte-e-lazer` | **23** | **6** |
| `automotivo` | **23** | **6** |
| `escritorio-e-estudos` | **19** | **6** |
| `pets` | **19** | **5** |
| `bebes-e-criancas` | **19** | **6** |
| `profissional-industria-e-presentes` | **19** | **6** |
| `casa-decoracao-e-moveis` | **17** | **6** |
| `casa-inteligente-e-seguranca` | **16** | **6** |
| `hobbies-e-criatividade` | **16** | **5** |
| `alimentos-bebidas-e-festas` | **16** | **5** |
| `viagem-e-mobilidade` | **15** | **4** |
| **Total** | **500** | **129** (+1 rascunho) |

---

## 5. Regras de Honestidade e Limitações Conhecidas

- **Zero fabricação**: nenhum preço (`R$`), desconto, estoque, nota, estrela, review de usuário ou teste físico de laboratório foi adicionado.
- **Omissões factuais honestas**: atributos numéricos ou certificações não divulgadas oficialmente pelos fabricantes (ex.: `bateria_mah` de iPhones, `potencia_rms_w` de caixas onde o fabricante não informa, `pressao_bar` de cafeteira coada, `succao_pa` de robôs sem Pa divulgado) foram omitidos em vez de preenchidos com zeros ou estimativas.
- **Nota sobre rótulos de enum**: alguns novos produtos usam rótulos factuais específicos em `atributosEstruturados` (ex.: `"Teclado Sem Fio"`, `"Microfone USB Multi-Padrão"`, `"HyperX Mecânico"`), mantendo `validarIntegridadeTaxonomia()` com `0` erros e exibindo filtros precisos em `/explorar`.
