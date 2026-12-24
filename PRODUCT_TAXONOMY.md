# PRODUCT_TAXONOMY.md — Arquitetura Universal de Taxonomia (Crivo Certo)

> **Decisão arquitetural**: [`DECISIONS.md` (`D-016`)](file:///c:/repositorios/afiliado-ml/DECISIONS.md)  
> **Código-fonte real**: [`lib/validators/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/lib/validators/taxonomia.ts), [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts), [`lib/discovery.ts`](file:///c:/repositorios/afiliado-ml/lib/discovery.ts)

---

## 1. Visão Geral e Referências de Mercado

Para transformar o **Crivo Certo** em uma plataforma universal de descoberta de produtos no Brasil, combinamos duas escolas arquiteturais pesquisadas sem copiar integralmente nenhum concorrente:
- **Capilaridade departamental brasileira (referência de mercado: Mercado Livre e Amazon Brasil)**: cobertura ampla do consumo doméstico, tech, mobilidade, escritório, esporte, beleza, automotivo, pets, ferramentas e hobbies.
- **Descoberta orientada a atributos e intenção de compra (referência editorial: Wirecutter, RTINGS, Zoom/Buscapé)**: cada nó de taxonomia existe para eliminar opções erradas via atributos verificáveis e necessidades reais — não apenas como pasta de SKUs.

---

## 2. Hierarquia Flexível (Profundidade Variável)

```text
Departamento (/departamentos/[slug])
 └── Categoria (/[categoria] — compatível com rotas legadas)
      └── Subcategoria (opcional — evita hierarquias artificiais)
           └── Tipo de Produto (escala própria de níveis + atributos dinâmicos)
                └── Família de Produtos (opcional, ex.: "Galaxy A", "Mondial Family")
                     └── Produto (data/produtos.ts + data/classificacao-produtos.ts)
                          └── Variantes (opcional, ex.: 127V/220V, 128GB/256GB, Switch)
                               └── Ofertas por Loja (Mercado Livre, Shopee, Amazon, Magalu)
```

**Regras estruturais obrigatórias**:
1. Nenhum produto é obrigado a preencher `subcategoria`, `familia` ou `variantes` se isso não agregar clareza.
2. Rotas legadas (`/[categoria]` e `/[categoria]/[slug]`, incluindo `/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps` e `/headsets/melhor-headset-custo-beneficio`) permanecem 100% intactas.
3. Prefixos reservados (`explorar`, `departamentos`, `comparar`, `para`, `orcamento`, `alternativas`, `analises`, `selecoes`) são protegidos contra colisão com `[categoria]` em tempo de teste (`tests/taxonomia.test.ts` e `tests/experiencias.test.ts`).

---

## 3. Os 13 Departamentos Modelados (Status Real)

| # | Departamento (`slug`) | Status | Categorias / Tipos Ativos Hoje | Subcategorias Planejadas para Expansão |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Tecnologia e Eletrônicos** (`tecnologia-e-eletronicos`) | **`ativo`** | `celulares` (`smartphone`), `informatica` (`notebook`), `tecnologia` (`fone-bluetooth`) — **15 produtos** | Tablets, Computadores, Monitores, Impressoras, Redes, Armazenamento, Smartwatches, Casa Inteligente |
| 2 | **Casa e Cozinha** (`casa-e-cozinha`) | **`ativo`** | `casa-e-cozinha` (`air-fryer`, `cafeteira`), `eletrodomesticos` (`aspirador-robo`) — **20 produtos** | Eletrodomésticos, Utensílios, Organização, Climatização, Iluminação, Móveis, Cama/Mesa/Banho |
| 3 | **Games e Entretenimento** (`games-e-entretenimento`) | **`ativo`** | `teclados` (`teclado-mecanico`), `mouses` (`mouse-gamer`), `headsets` (`headset-gamer`) — **12 produtos** | Consoles, Controles, Cadeiras Gamer, Monitores Gamer, Streaming |
| 4 | **Escritório e Estudos** (`escritorio-e-estudos`) | `em_expansao` | Blueprint pronto: `cadeira-ergonomica` | Cadeiras Ergonômicas, Mesas, Suportes, Papelaria, Iluminação |
| 5 | **Ferramentas e Construção** (`ferramentas-e-construcao`) | `em_expansao` | Blueprint pronto: `furadeira-parafusadeira` | Elétricas, Manuais, Medição, Jardinagem, Pintura, Oficina |
| 6 | **Esporte e Lazer** (`esporte-e-lazer`) | `em_expansao` | Blueprint pronto: `tenis-corrida` | Corrida, Fitness, Musculação, Ciclismo, Camping e Trilhas |
| 7 | **Beleza e Cuidados Pessoais** (`beleza-e-cuidados-pessoais`) | `em_expansao` | Blueprint pronto: `secador-modelador` | Cabelo, Barbear, Pele, Higiene, Perfumes e Maquiagem |
| 8 | **Automotivo** (`automotivo`) | `em_expansao` | Pronto para receber schemas | Eletrônicos, Limpeza, Ferramentas, Segurança Veicular |
| 9 | **Pets** (`pets`) | `em_expansao` | Pronto para receber schemas | Alimentação, Higiene, Camas, Transporte, Brinquedos |
| 10 | **Bebês e Crianças** (`bebes-e-criancas`) | `em_expansao` | Pronto para receber schemas | Carrinhos, Cadeirinhas (Inmetro), Berços, Alimentação Infantil |
| 11 | **Viagem e Mobilidade** (`viagem-e-mobilidade`) | `em_expansao` | Blueprint pronto: `mala-viagem` | Malas ANAC, Mochilas, Organizadores, Energia Portátil |
| 12 | **Moda e Acessórios** (`moda-e-acessorios`) | `em_expansao` | Pronto para receber schemas | Calçados, Mochilas/Bolsas, Relógios, Moda Esportiva |
| 13 | **Hobbies e Criatividade** (`hobbies-e-criatividade`) | `em_expansao` | Pronto para receber schemas | Fotografia, Música, Instrumentos, Desenho Digital, Artesanato |

---

## 4. Política de SEO e Anti-Páginas Vazias

- **Somente departamentos `ativo`** entram em `generateStaticParams()` de `app/departamentos/[slug]/page.tsx` e no `app/sitemap.ts`.
- Acessar qualquer departamento `em_expansao` (ex.: `/departamentos/automotivo`) retorna **HTTP 404 real** (`notFound()`) até que existam produtos reais e curadoria revisada.
- Em `/explorar`, a URL base (`/explorar`) é indexável e tem canonical `/explorar`; qualquer combinação de filtros por query string (`?tipo=...&marca=...`) recebe `robots: { index: false, follow: true }` para proteger o crawl budget contra páginas duplicadas.
