# COMPETITOR_RESEARCH.md — Pesquisa de Referências e Concorrentes

> Pesquisa conduzida como referência de UX, arquitetura de informação e monetização editorial. **Nenhum** código, texto, imagem protegida ou identidade visual foi copiado de terceiros.

---

## 1. Sites Analisados

| Site | Mercado / Modelo | Pontos Fortes | Pontos Fracos / Riscos | Recursos Relevantes |
| :--- | :--- | :--- | :--- | :--- |
| **Wirecutter (NYTimes)** | Global · Editorial de recomendações | Resumo imediato (*Our Pick*) no topo; hierarquia tipográfica limpa; divulgação transparente de afiliados; aparência jornalística (não parece loja). | Foco em testes físicos caros; menor ênfase em tabelas técnicas extensas acima da dobra. | Caixa de recomendação rápida logo abaixo da introdução; navegação por seções; tom honesto. |
| **RTINGS** | Global · Comparativo técnico baseado em dados | Matriz comparativa escaneável; páginas moduladas por especificações técnicas; alto valor para buscas "X vs Y". | Visual muito denso para consumidores leigos; exige laboratório dedicado para métricas proprietárias. | Tabelas comparativas lado a lado estruturadas; organização modular por especificação oficial. |
| **TechTudo (Globo)** | Brasil · Grande portal de tecnologia | Autoridade orgânica massiva; taxonomia ampla de categorias; alta cobertura de intenção de busca brasileira. | Excesso de banners/anúncios programáticos pode gerar fadiga visual e queda de CLS/conversão. | Categorias acessíveis no topo; guias "melhores até X reais"; blocos claros de oferta. |
| **Canaltech** | Brasil · Mídia + ofertas | Layout moderno em cards; forte localização para varejistas brasileiros; seções claras de comparativos e guias. | Arquitetura mista com notícias diárias exige produção editorial constante. | Botões claros por loja brasileira; cards de conteúdo bem espaçados; integração de guias com produtos. |
| **Escolha Segura** | Brasil · Curadoria orientada à compra | Foco direto na jornada do comprador; blocos de Prós e Contras claros; roteamento nativo para Mercado Livre, Amazon e Magalu. | Forte dependência de produção de vídeo no YouTube para diferenciar a marca. | Resumo rápido por perfil, cards "onde comprar" enxutos e separação clara entre texto e botões. |
| **Zoom / Buscapé** | Brasil · Comparador de preços | Filtros paramétricos e foco em confiança (frete, parcelamento, histórico). | Exige feeds/APIs comerciais contínuos e infraestrutura pesada para preços em tempo real. | Clareza nos nomes das lojas e redução de atrito no clique externo. |
| **Promobit** | Brasil · Comunidade de ofertas | Alta validação social e engajamento em promoções verificadas. | Modelo dependente de moderação humana intensa; menor foco em conteúdo evergreen SEO. | Selos de verificação/data de atualização e contexto claro em cada recomendação. |
| **Tecnoblog** | Brasil · Jornalismo técnico + guias | Credibilidade editorial forte e excelente legibilidade em artigos longos. | Monetização pesada em notícias exige equilíbrio contínuo com UX. | Tipografia confortável, breadcrumbs claros e links internos contextualizados. |

---

## 2. Recomendações Aplicadas no Redesign do Afiliados ML

1. **Regra da resposta imediata (Wirecutter + Escolha Segura)**: todo ranking exibe no topo o bloco **"Resumo das principais recomendações" (#1, #2, #3)** com perfil indicado, 2 especificações-chave, botão de loja e âncora direta para a análise detalhada.
2. **Tabela comparativa antes da rolagem longa (RTINGS)**: a matriz de especificações fica posicionada logo após introdução/critérios (e acessível pela barra de salto de seções), com primeira coluna fixa (`sticky left-0`) no mobile.
3. **Header em 2 camadas (portais brasileiros)**: marca + busca + links principais na camada 1; barra horizontal de categorias na camada 2 (sem rolagem horizontal da página).
4. **Identidade editorial própria, não de loja**: paleta neutra de papel claro (`#f6f8fa`), tipografia escura de alto contraste (`#0f172a`) e acento esmeralda/teal (`#0f766e`) para transmitir confiança e diferenciar claramente links editoriais de botões de lojas externas.
5. **Higiene publicitária (evitar erro do TechTudo)**: poucos blocos AdSense manuais responsivos com `min-h` fixo e separação rígida dos botões de compra de afiliados.
6. **Honestidade radical**: sem histórico de preços falso, sem estrelas/notas inventadas e sem alegar testes físicos de laboratório inexistentes.

---

## 3. Justificativa do Layout Escolhido

O layout combina a **clareza editorial** do Wirecutter, a **comparação tabular objetiva** do RTINGS e a **navegação multilojas localizada para o Brasil** (Mercado Livre, Shopee, Amazon) vista em Canaltech e Escolha Segura — mantendo peso leve em Next.js 16 (Server Components + SSG) para favorecer SEO, Core Web Vitals e aprovação futura no Google AdSense.
