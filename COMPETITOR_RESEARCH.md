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

## 2. Recomendações Aplicadas no Redesign do Crivo Certo (Missão 4.0)

1. **Regra da resposta imediata (Wirecutter + Escolha Segura)**: todo ranking exibe no topo o bloco **"Resumo das principais recomendações" (#1, #2, #3)** com perfil indicado, especificações-chave, até **2 opções de loja transparentes** e âncora direta para a análise completa.
2. **Tabela comparativa antes da rolagem longa (RTINGS)**: a matriz de especificações fica posicionada logo após introdução/critérios, com coluna `# / Modelo` limitada em mobile (`w-[136px] max-w-[144px]`), aviso de rolagem e fade lateral direito.
3. **Header em 2 camadas com busca universal (portais brasileiros)**: busca inline no desktop (`lg+`), gaveta de busca dedicada no tablet (`768–1023px`), atalhos `44×44px` no mobile e destaque de rota ativa (`aria-current="page"`).
4. **Identidade editorial própria (não de loja)**: paleta quente de papel e linho (`#FAF8F4` / `#F2EFE9`), tipografia **`Source Serif 4 + Plus Jakarta Sans`**, azul-petróleo (`#0F4C5C`), verde-sálvia (`#2D6A4F`), grafite (`#182026`) e coral discreto (`#C85A3A`).
5. **Higiene publicitária (evitar erro do TechTudo e excessos de Tecnoblog/Canaltech)**: poucos blocos AdSense manuais responsivos com `#ad-container-*`, `min-h` reservado e respiro `my-8` separando anúncios dos CTAs de afiliados.
6. **Honestidade radical**: fichas técnicas ilustradas claramente rotuladas (*"Ilustração técnica · Dados do fabricante"*), sem histórico de preços falso, sem estrelas/notas inventadas e sem alegar testes físicos de laboratório inexistentes.

---

## 3. Justificativa do Layout Escolhido

O layout combina a **clareza editorial** do Wirecutter, a **comparação tabular objetiva** do RTINGS e a **navegação multilojas localizada para o Brasil** (Mercado Livre, Shopee, Amazon) vista em Canaltech e Escolha Segura — mantendo peso leve em Next.js 16 (Server Components + SSG) para favorecer SEO, Core Web Vitals e aprovação futura no Google AdSense.
