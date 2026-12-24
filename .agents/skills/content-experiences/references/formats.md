# Catálogo de Formatos Editoriais — Crivo Certo

Especificação operacional dos 10 formatos suportados ou planejados pela Skill `content-experiences`. **Nenhuma regra aqui autoriza inventar preços, descontos, estoque, estrelas, avaliações ou testes físicos.**

---

## 1. Top 5 (Curado Curto)
- **Intenção**: busca direta com decisão rápida ("5 melhores X para Y").
- **Status no repo**: **Suportado** via `RankingSchema` (`data/rankings.ts`, rota `/[categoria]/[slug]`).
- **Estrutura**: Veredito de abertura → spotlight compacto (top 3 ou 5 em grade densa) → tabela comparativa → 5 fichas analíticas concisas → FAQ → conclusão.
- **Componentes**: reutiliza `ComparisonTable`, `ProductRankingCard`, `FaqAccordion`; no próximo redesign, diferenciar ritmo de lista curta vs. Top 10 longo.
- **Dados & SEO**: `ItemList` + `Article` + `FAQPage` + `BreadcrumbList`; 5 itens ordenados com `seloPerfil` único.
- **Responsividade**: tabela com coluna fixa estreita + rolagem horizontal; cards em coluna única abaixo de `md`.
- **Critério de publicação**: cada item com fonte oficial, prós/contras factuais e critério claro de posição.

## 2. Top 10 (Ranking Completo)
- **Intenção**: pesquisa comparativa abrangente ("top 10 melhores X").
- **Status no repo**: **Suportado** via `RankingSchema` (`data/rankings.ts`, rota `/[categoria]/[slug]`).
- **Estrutura**: Resumo imediato acima da dobra → navegação por seções → critérios/metodologia → matriz comparativa → lista detalhada com pausas editoriais/`AdInFeed` → guia rápido integrado → FAQ → conclusão → cluster.
- **Componentes**: `ComparisonTable`, `ProductRankingCard`, `AdInFeed`, `FaqAccordion` (considerar filtros client-side por perfil apenas se justificado).
- **Dados & SEO**: `ItemList` (`numberOfItems` real), `Article`, `FAQPage`, `BreadcrumbList`.
- **Responsividade**: jump nav horizontal sem overflow da página; âncoras com `scroll-mt-*` compensando header sticky.
- **Critério de publicação**: 10 modelos reais verificados, zero duplicações e links internos bidirecionais.

## 3. Comparação A vs B
- **Intenção**: dúvida binária ("X ou Y?", "digital ou analógica?").
- **Status no repo**: **Suportado** via `ComparativoSchema` (`data/comparativos.ts`, rota `/comparativos/[slug]`).
- **Estrutura**: Síntese da diferença → tabela critério-a-critério (A vs B) → vantagens balanceadas e "quando escolher" para cada lado → veredito prático → FAQ → rankings/guias do cluster.
- **Componentes**: layout dedicado em `app/comparativos/[slug]/page.tsx`, `AdInArticle`, `AdSidebar`, `FaqAccordion`.
- **Dados & SEO**: `Article` + `FAQPage` + `BreadcrumbList` (não marcar como `ItemList` de produtos quando comparar tecnologias/categorias).
- **Responsividade**: coluna de critério fixa compacta em mobile com indicação de rolagem.
- **Critério de publicação**: mínimo 4 critérios comparáveis e veredito condicional (sem favorecer uma opção sem critério).

## 4. Comparação Múltipla (3–5 modelos lado a lado)
- **Intenção**: finalistas já escolhidos ("Modelo A vs B vs C").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md`).
- **Estrutura**: Matriz principal em destaque (com destaque de diferenças-chave) → vencedor por critério técnico → notas curtas por modelo + CTAs multilojas → veredito por perfil → FAQ.
- **Componentes**: novo componente de matriz transposta/destaque de diferenças reaproveitando `ProductVisual` e `AffiliateButton`.
- **Dados & SEO**: referenciar `produtoId` existentes em `data/produtos.ts`; `ItemList` + `Article` + `FAQPage`. Rota sugerida: `/comparativos/[slug]` (tipo discriminado) ou `/comparar/[slug]`.
- **Responsividade**: permitir alternância ou rolagem horizontal limpa em `320px/390px` com coluna fixa compacta.
- **Critério de publicação**: apenas modelos da mesma categoria com especificações diretamente comparáveis.

## 5. Guia de Compra
- **Intenção**: informacional/educativa pré-compra ("como escolher X").
- **Status no repo**: **Suportado** via `GuiaCompraSchema` (`data/guias.ts`, rota `/guias/[slug]`).
- **Estrutura**: Resumo + tempo de leitura → sumário clicável → seções didáticas em largura de leitura confortável → `AdInArticle` em pausa natural → checklist pré-compra → FAQ → rankings relacionados.
- **Componentes**: `app/guias/[slug]/page.tsx`, `AdSidebar`, `AdInArticle`, `FaqAccordion`.
- **Dados & SEO**: `Article` + `FAQPage` + `BreadcrumbList`; links internos obrigatórios para rankings do mesmo cluster.
- **Responsividade**: sumário empilhado acima do texto no mobile; `scroll-mt-*` nas seções.
- **Critério de publicação**: explicação clara de siglas técnicas + checklist acionável sem vender produto específico de forma disfarçada.

## 6. Produtos por Necessidade (Use-Case)
- **Intenção**: cenário específico ("melhor X para apartamento pequeno / estudar / viajar").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md` — ou subconjunto explícito de `Ranking` se mantiver estrutura distinta).
- **Estrutura**: Definição da necessidade real → requisitos técnicos obrigatórios (o que desqualifica um modelo) → 3–7 picks agrupados por cenário → checklist de ambiente/compatibilidade → FAQ.
- **Componentes**: bloco visual de "requisitos do cenário" antes da lista (reaproveitando `ProductVisual` e `AffiliateButton`).
- **Dados & SEO**: evitar canibalização com o ranking geral da categoria (`palavraChavePrincipal` distinta). `ItemList` + `Article` + `FAQPage`.
- **Responsividade**: requisitos em pilha compacta mobile e grade lateral no desktop.
- **Critério de publicação**: explicar explicitamente *por que* cada modelo atende à necessidade e quando *não* serve.

## 7. Produtos por Faixa de Preço (Tiers)
- **Intenção**: restrição orçamentária ("bom e barato", "custo-benefício", "topo de linha").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md`).
- **Regra crítica de honestidade**: **nunca inventar preço em reais nem prometer valor atual**. Segmentar por **tier de mercado** (*entrada*, *intermediário*, *premium*) ou só citar faixa numérica quando houver fonte oficial e data de verificação explícita (com aviso de volatilidade).
- **Estrutura**: Explicação do que se ganha ao subir de faixa → comparação entre tiers → picks por tier (sem ranking único linear) → recomendação de "quando vale investir mais" → CTAs para conferir valor atual.
- **Dados & SEO**: `ItemList` sem `offers.price`; `Article` + `FAQPage`.
- **Responsividade**: abas ou blocos verticais claros por tier em mobile.
- **Critério de publicação**: transparência explícita sobre preços dinâmicos definidos por cada loja.

## 8. Alternativas a Produtos Populares
- **Intenção**: substituto de um modelo caro/esgotado ("alternativas ao Produto X").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md`).
- **Estrutura**: Cartão do produto de referência (especificações-base) → o que manter vs. o que abrir mão → 3–6 alternativas categorizadas (*mais simples*, *mais versátil*, *foco em recurso Y*) → tabela delta contra a referência → FAQ.
- **Componentes**: novo card "Referência vs. Alternativa" + reuso de `AffiliateButton` e `ProductVisual`.
- **Dados & SEO**: rota sugerida `/alternativas/[slug]` (conferir colisão com `[categoria]`); `ItemList` + `Article` + `FAQPage`.
- **Responsividade**: delta resumido em bullets no mobile e tabela no desktop.
- **Critério de publicação**: justificar tecnicamente o que cada alternativa iguala, supera ou perde em relação à referência.

## 9. Análise Individual (Ficha Editorial Técnica)
- **Intenção**: investigação de modelo específico ("X vale a pena?", "ficha técnica X").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md`).
- **Regra crítica de honestidade**: titular e rotular sempre como **análise técnica baseada em especificações oficiais do fabricante** — nunca usar "testamos", "nosso teste" ou nota em estrelas.
- **Estrutura**: Resumo executivo (para quem faz sentido / para quem não faz) → ficha técnica organizada por grupo → análise de pontos fortes e limitações declaradas → concorrentes diretos no catálogo → onde conferir (multilojas) → FAQ.
- **Componentes**: layout de ficha editorial com coluna lateral de specs/lojas no desktop; rota sugerida `/analises/[slug]`.
- **Dados & SEO**: `Article` + `Product` (nome, marca, modelo, descrição — **zero** `offers.price`, `review` ou `aggregateRating`) + `FAQPage`.
- **Responsividade**: CTAs acessíveis sem sobrepor conteúdo e sem sticky bars cobrindo anúncios.
- **Critério de publicação**: link para fonte oficial do fabricante e data de conferência.

## 10. Seleções Sazonais
- **Intenção**: datas comerciais ou estações ("ideias para verão / volta às aulas / presentes").
- **Status no repo**: **Requer extensão** (ADR em `DECISIONS.md`).
- **Estrutura**: Contexto e validade da seleção → agrupamento por perfil de uso/destinatário → atalhos para rankings evergreen relacionados → guia rápido de conferência (prazo de entrega, voltagem, política de troca).
- **Componentes**: layout de vitrine editorial organizada por grupos temáticos (sem contadores regressivos ou urgência falsa).
- **Dados & SEO**: `validade` / data de revisão obrigatória; mover para `status: "arquivado"` após o período para evitar conteúdo defasado no sitemap. `ItemList` + `Article`.
- **Responsividade**: navegação rápida entre grupos no topo no mobile.
- **Critério de publicação**: proibido prometer "melhor desconto" ou "promoção imperdível"; sempre apontar para o conteúdo evergreen do cluster.
