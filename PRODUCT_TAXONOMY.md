# PRODUCT_TAXONOMY.md — Taxonomia Universal de Produtos (18 Departamentos)

> **Decisão vigente**: `D-016` + expansão `D-017` (`2026-12-25`)  
> **Fonte de verdade**: [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts) · **Validador**: [`lib/validators/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/lib/validators/taxonomia.ts)

---

## 1. Consolidação dos 50 Grupos Candidatos em 18 Departamentos

Para alcançar abrangência de grande marketplace brasileiro **sem criar sobreposição nem menus poluídos**, os 50 grupos candidatos foram consolidados em **18 departamentos coesos**:

### Departamentos Ativos (`status: "ativo"` — geram SSG e entram no `sitemap.xml`)
1. **`tecnologia-e-eletronicos`** — Smartphones, notebooks, áudio/fones, computadores, tablets, monitores, impressoras, redes, armazenamento, smartwatches (`celulares`, `informatica`, `tecnologia`).
2. **`casa-e-cozinha`** — Eletroportáteis, cozinha, cafeteiras, eletrodomésticos, organização e limpeza (`casa-e-cozinha`, `eletrodomesticos`).
3. **`games-e-entretenimento`** — Teclados mecânicos, mouses FPS, headsets, consoles, controles, cadeiras/monitores gamer, streaming (`teclados`, `mouses`, `headsets`).

### Departamentos Modelados em Expansão (`status: "em_expansao"` — fora do sitemap, retornam HTTP 404 real até receberem produtos)
4. **`casa-decoracao-e-moveis`** — Móveis, colchões, decoração, iluminação, cama/mesa/banho, climatização.
5. **`casa-inteligente-e-seguranca`** — Casa inteligente, câmeras Wi-Fi, fechaduras digitais, segurança residencial.
6. **`escritorio-e-estudos`** — Cadeiras ergonômicas, mesas, papelaria, livros, ergonomia.
7. **`beleza-e-cuidados-pessoais`** — Cabelo, pele, maquiagem, barbear, perfumes, higiene.
8. **`saude-bem-estar-e-acessibilidade`** — Saúde doméstica, bem-estar, produtos para idosos, acessibilidade.
9. **`moda-e-acessorios`** — Roupas, calçados, bolsas, joias, relógios, moda esportiva.
10. **`esporte-e-lazer`** — Fitness, corrida, musculação, bicicletas, mobilidade urbana, camping e aventura.
11. **`automotivo`** — Carros, motos e acessórios, limpeza automotiva, eletrônicos e segurança veicular.
12. **`ferramentas-e-construcao`** — Ferramentas elétricas/manuais, reforma, pintura, jardim, piscina e agro.
13. **`pets`** — Cães, gatos, alimentação, higiene, camas, brinquedos e transporte pet.
14. **`bebes-e-criancas`** — Bebês, carrinhos, cadeirinhas (Inmetro), berços, brinquedos e crianças.
15. **`viagem-e-mobilidade`** — Malas padrão ANAC, despacho, mochilas e organizadores.
16. **`hobbies-e-criatividade`** — Fotografia, música e instrumentos, desenho, artesanato e hobbies.
17. **`alimentos-bebidas-e-festas`** — Cafés especiais, alimentos e bebidas, festas/eventos e produtos sustentáveis.
18. **`profissional-industria-e-presentes`** — Equipamentos profissionais, indústria/comércio, presentes e seleções sazonais.

---

## 2. Regras de Integridade Automatizadas

Validado em `validarIntegridadeTaxonomia()` ([`lib/discovery.ts`](file:///c:/repositorios/afiliado-ml/lib/discovery.ts)) e [`tests/taxonomia.test.ts`](file:///c:/repositorios/afiliado-ml/tests/taxonomia.test.ts):
- Nenhum departamento `ativo` pode existir sem categorias vinculadas.
- Departamentos `em_expansao` nunca entram em `generateStaticParams` nem no `sitemap.xml`.
- Zero colisão entre `RESERVED_DISCOVERY_PREFIXES`, `RESERVED_FORMAT_PREFIXES` e slugs de categorias.
- Profundidade variável permitida: `subcategoriaSlug` e `familia` são opcionais para evitar hierarquias artificiais.
