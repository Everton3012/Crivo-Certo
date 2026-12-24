# MONETIZATION.md — Estratégia de Monetização (Afiliados + AdSense)

O **Crivo Certo** (ex-*Afiliados ML*) utiliza exclusivamente duas fontes de receita legítimas e orgânicas:
1. **Programas de Afiliados** multilojas.
2. **Google AdSense** (exibição de anúncios de terceiros dentro do portal).

> Não existe suporte nem planejamento para compra de tráfego pago via Google Ads neste projeto.

---

## 1. Afiliados Multilojas (`lib/affiliates.ts` e `data/lojas.ts`)

Cada produto em `data/produtos.ts` suporta ofertas de múltiplas lojas:

| Loja | Estado no catálogo | Domínios permitidos na allowlist (`https://`) |
| :--- | :--- | :--- |
| Mercado Livre | Ativa | `mercadolivre.com.br`, `www.mercadolivre.com.br`, `lista.mercadolivre.com.br`, `produto.mercadolivre.com.br`, `mercadolivre.com`, `meli.la` |
| Shopee | Ativa | `shopee.com.br`, `www.shopee.com.br`, `shope.ee`, `s.shopee.com.br` |
| Amazon Brasil | Ativa | `amazon.com.br`, `www.amazon.com.br`, `amzn.to` |
| Magazine Luiza | Stand-by (`ativo: false`) | `magazineluiza.com.br`, `www.magazineluiza.com.br`, `magazinevoce.com.br`, `www.magazinevoce.com.br` |

### Comportamento atual (honestidade total)

- **Links configurados**: `0 / 141` ofertas possuem `urlAfiliado` real cadastrado (nenhum shortlink fictício foi inventado).
- **Fallback transparente**: enquanto `statusLink: "busca_oficial_pendente"`, o botão direciona diretamente para a busca oficial do modelo dentro da própria loja (`construirUrlBuscaOficial()`).
- **Tag Amazon opcional**: quando `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` estiver configurada com formato válido, é anexada automaticamente à URL de busca oficial da Amazon Brasil.
- **Conformidade técnica**: todo botão externo usa `target="_blank"` e `rel="noopener noreferrer nofollow sponsored"`, identifica explicitamente a loja de destino e é validado contra a allowlist HTTPS.
- **Divulgação**: banner de transparência exibido nos rankings + página completa em `/divulgacao-de-afiliados`.

---

## 2. Google AdSense (`lib/ads/config.ts` e `components/ads/*`)

### Arquitetura de slots implementada

| `slotKey` | Localização | Formato | Variável de Ambiente |
| :--- | :--- | :--- | :--- |
| `home_mid` | Home, entre rankings e categorias | Display responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID` |
| `home_feed` | Home, após conteúdos recentes | Display responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED` |
| `category_mid` | Categorias, entre rankings e guias/comparativos | Display responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID` |
| `ranking_top` | Rankings, após introdução e critérios | Display responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_RANKING_TOP` |
| `ranking_infeed` | Rankings, após #3 (e #7 em listas 8+) | In-feed responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_RANKING_INFEED` |
| `ranking_bottom` | Rankings, pós-tabela comparativa | Display responsivo | `NEXT_PUBLIC_ADSENSE_SLOT_RANKING_BOTTOM` |
| `article_inarticle` | Guias e comparativos, entre seções | Fluid in-article | `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INARTICLE` |
| `sidebar` | Guias e comparativos, desktop `lg+` sticky | Display vertical | `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR` |

### Estratégia recomendada: Híbrida (após aprovação)

- **Manter ATIVOS**: os 8 blocos manuais responsivos com altura mínima reservada (`min-h`) e ID fixo (`#ad-container-*`) para proteger CLS ≤ 0,1.
- **Após aprovação (opcional)**: habilitar apenas **Âncora** (sticky bottom mobile) e **Vinheta** no painel AdSense.
- **Manter DESATIVADO**: **Anúncios automáticos dentro da página (In-Page Auto Ads)** para impedir inserções aleatórias perto de botões de afiliados ou tabelas comparativas.

### Proteções de política e UX

- Sem `NEXT_PUBLIC_ADSENSE_ENABLED=true` e `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` válido (`/ca-pub-\d{16}/`), nenhum script é carregado e `AdSlot` retorna `null` em produção.
- Rótulo `"Publicidade"` obrigatório e separação visual dos botões de afiliados.
- Altura mínima reservada (`min-h`) para proteger CLS ≤ 0,1.
- **Sem anúncios** em páginas institucionais (`/sobre`, `/contato`, políticas/termos), `/admin`, `/buscar`, `404` ou `error`.
- Prévia visual apenas em desenvolvimento quando `NEXT_PUBLIC_ADSENSE_DEV_PREVIEW=true`.
- `/ads.txt` dinâmico gerando exclusivamente a linha oficial quando o Publisher ID estiver configurado.

---

## 3. Rastreamento de Cliques e Métricas Reais

- Quando `NEXT_PUBLIC_GA4_MEASUREMENT_ID` estiver configurado e o usuário consentir no `CookieConsentManager`, cliques em botões de loja disparam o evento GA4 `affiliate_click` com `item_id`, `item_name`, `store_id`, `link_type` (`afiliado_direto` vs. `busca_oficial`) e `page_context`.
- **Distinção obrigatória**: cliques em afiliados **não são vendas** nem receita confirmada. Receita real deve ser apurada somente nos painéis oficiais do Mercado Livre, Shopee, Amazon e Google AdSense.
