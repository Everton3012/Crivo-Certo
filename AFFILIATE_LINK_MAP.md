# AFFILIATE_LINK_MAP.md — Mapa Completo para Adicionar seus Links de Afiliado

> Este guia mostra **exatamente onde e como adicionar seus links reais de afiliado** (Mercado Livre, Shopee e Amazon Brasil) no **Crivo Certo**, sem mexer na estrutura do código e sem risco de quebrar rotas ou domínios.

---

## 1. Como o Crivo Certo Resolve os Botões de Compra Hoje

Cada um dos **47 produtos** cadastrados possui **3 botões ativos** (`Mercado Livre`, `Shopee` e `Amazon`) — totalizando **141 ofertas** (Magazine Luiza está preparada em stand-by com `ativo: false` em `data/lojas.ts`).

- **Enquanto o link de afiliado está vazio**: o botão usa `construirUrlBuscaOficial()` (link transparente de busca oficial na loja — nada fica quebrado).
- **Assim que você cola um link real válido**: o sistema automaticamente muda o status daquela oferta para `afiliado_configurado`, passa a enviar o visitante diretamente para o seu link afiliado (com `rel="noopener noreferrer nofollow sponsored"` e `target="_blank"`) e propaga o link para **todas as páginas onde aquele produto aparece** (Rankings Top 10 / Top 5, Comparações Múltiplas, Por Necessidade, Por Orçamento, Alternativas, Análises Individuais e Seleções Sazonais).

---

## 2. Escolha o Caminho Mais Rápido para Você

### Caminho 1 (RECOMENDADO — 1 arquivo só): Colar direto em `data/links-afiliados.ts`

Criamos o arquivo central **`data/links-afiliados.ts`** com todos os **47 produtos já listados por ordem de prioridade comercial**.

1. Abra [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts).
2. Localize o produto desejado (ex.: `"mondial-afn-40-bi"`).
3. Cole os links reais gerados no painel de cada programa entre as aspas:
   ```ts
   "mondial-afn-40-bi": {
     mercadolivre: "https://meli.la/SEU-LINK-REAL",
     shopee: "https://s.shopee.com.br/SEU-LINK-REAL",
     amazon: "https://amzn.to/SEU-LINK-REAL",
   },
   ```
4. **Você não precisa preencher todos de uma vez.** Campos deixados como `""` continuam usando busca oficial normalmente.
5. Rode `npm test` para validar automaticamente HTTPS, formato de URL e se cada link pertence ao domínio oficial da loja certa.
6. Faça commit no Git e publique/redeploy na Vercel.

---

### Caminho 2 (Em lote por planilha): `data/affiliate-links-template.csv` + `/admin`

Se preferir preencher em **Excel / Google Sheets / LibreOffice**:

1. Abra [`data/affiliate-links-template.csv`](file:///c:/repositorios/afiliado-ml/data/affiliate-links-template.csv) (já contém as **141 linhas** com `produtoId;lojaId;urlAfiliado;termoBusca;...`).
2. Preencha a coluna **`urlAfiliado`** nas linhas que quiser ativar.
3. No painel `/admin` → aba **Importação CSV**, cole ou carregue o arquivo para validar todas as URLs, detectar duplicatas e gerar o JSON auditado.
4. Transfira os links validados para `data/links-afiliados.ts` (ou diretamente em `data/produtos.ts`) e valide com `npm test`.

---

### Caminho 3 (Aceleradores via `.env.local` e Vercel — Semiautomático)

| Programa | O que configurar em `.env.local` / Vercel | O que automatiza de imediato |
| :--- | :--- | :--- |
| **Amazon Brasil** | `AMAZON_ASSOCIATE_TAG=suatag-20`<br>`NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=suatag-20` | **Ativa imediatamente `?tag=suatag-20` até nos links de busca oficial da Amazon**, além de liberar a geração por ASIN em `/admin` → **Gerenciador de Links**. |
| **Shopee Brasil** | `SHOPEE_APP_ID=...`<br>`SHOPEE_APP_SECRET=...` | Quando aprovado na **Open API** da Shopee Afiliados, libera busca de ofertas (`productOfferV2`) e geração automática de shortlinks (`generateShortLink`) em `/admin`. |
| **Mercado Livre** | *(Sem API pública de afiliados)* | Converta links manualmente no portal oficial `mercadolivre.com.br/afiliados` (gera `meli.la` ou `/sec/`) e cole em `data/links-afiliados.ts`. |

> **Regra de ouro**: **nunca** coloque links individuais de produtos no `.env.local` e **nunca** coloque `NEXT_PUBLIC_` em senhas/chaves secretas (`SHOPEE_APP_SECRET`, `ADMIN_PASSWORD`, etc.).

---

## 3. Onde Gerar Cada Link Oficial e Domínios Aceitos (Allowlist)

O validador `validarUrlLoja()` só aceita `https://` sem credenciais embutidas e nos domínios oficiais abaixo (nunca use `bit.ly` ou encurtadores terceiros):

| Loja (`lojaId`) | Portal Oficial para Gerar Links | Domínios Aceitos na Allowlist |
| :--- | :--- | :--- |
| **`mercadolivre`** | `https://www.mercadolivre.com.br/afiliados` | `mercadolivre.com.br`, `www.mercadolivre.com.br`, `lista.mercadolivre.com.br`, `produto.mercadolivre.com.br`, `mercadolivre.com`, `meli.la` |
| **`shopee`** | `https://affiliate.shopee.com.br` | `shopee.com.br`, `www.shopee.com.br`, `shope.ee`, `s.shopee.com.br` |
| **`amazon`** | `https://associados.amazon.com.br` (SiteStripe) | `amazon.com.br`, `www.amazon.com.br`, `amzn.to` |
| **`magalu`** *(stand-by)* | `https://www.parceiromagalu.com.br` | `magazineluiza.com.br`, `www.magazineluiza.com.br`, `magazinevoce.com.br`, `www.magazinevoce.com.br` *(para ativar, mude `ativo: true` em `data/lojas.ts`)* |

---

## 4. Mapa Priorizado dos 47 Produtos do Catálogo

Comece pelos **Top 15 produtos (Prioridades 1 e 2)** — eles concentram a capa da Home, o Top 10 de Air Fryers, os Celulares 5G, as Comparações Múltiplas, Alternativas e Análises Individuais.

### Prioridade 1 — Top 10 Air Fryers (`/casa-e-cozinha/melhores-air-fryers`)

| # | `produtoId` (chave em `data/links-afiliados.ts`) | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 1 | `mondial-afn-40-bi` | Mondial Family AFN-40-BI 4L | Air Fryer Mondial Family AFN-40-BI 4L |
| 2 | `mondial-afn-50-bi` | Mondial Grand Family AFN-50-BI 5L | Air Fryer Mondial Grand Family AFN-50-BI 5L |
| 3 | `philips-walita-ri9252` | Philips Walita Série 3000 RI9252 Digital | Air Fryer Philips Walita Serie 3000 RI9252 |
| 4 | `electrolux-eaf50` | Electrolux Grand Airfryer EAF50 5L | Air Fryer Electrolux Grand EAF50 5L |
| 5 | `oster-ofrt520` | Oster Compact Inox OFRT520 4,6L | Air Fryer Oster Compact Inox OFRT520 |
| 6 | `arno-afd7` | Arno Mega Digital AFD7 7,5L | Air Fryer Arno Mega Digital AFD7 7,5L |
| 7 | `mondial-afon-12l-bi` | Mondial Air Fryer Oven AFON-12L-BI | Air Fryer Oven Mondial AFON-12L-BI 12L |
| 8 | `electrolux-eaf90` | Electrolux Oven EAF90 12L | Air Fryer Oven Electrolux EAF90 12L |
| 9 | `oster-ofrt780` | Oster Oven Digital OFRT780 12L | Air Fryer Oven Oster OFRT780 12L |
| 10 | `philco-pfr15p` | Philco Gourmet Black PFR15P 4L | Air Fryer Philco Gourmet Black PFR15P |

### Prioridade 2 — Celulares 5G (`/celulares/melhores-celulares-custo-beneficio`)

| # | `produtoId` | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 11 | `samsung-galaxy-a55-5g` | Samsung Galaxy A55 5G | Samsung Galaxy A55 5G |
| 12 | `samsung-galaxy-a35-5g` | Samsung Galaxy A35 5G | Samsung Galaxy A35 5G |
| 13 | `motorola-moto-g84-5g` | Motorola Moto G84 5G | Motorola Moto G84 5G 256GB |
| 14 | `xiaomi-redmi-note-13-5g` | Xiaomi Redmi Note 13 5G | Xiaomi Redmi Note 13 5G |
| 15 | `motorola-moto-g54-5g` | Motorola Moto G54 5G | Motorola Moto G54 5G |

### Prioridade 3 — Notebooks para Estudar (`/informatica/melhores-notebooks-para-estudar`)

| # | `produtoId` | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 16 | `acer-aspire-5` | Acer Aspire 5 (15,6" Full HD) | Notebook Acer Aspire 5 15.6 Full HD SSD |
| 17 | `lenovo-ideapad-slim-3` | Lenovo IdeaPad 1 / Slim 3 | Notebook Lenovo IdeaPad Slim 3 8GB SSD |
| 18 | `samsung-galaxy-book4` | Samsung Galaxy Book4 | Notebook Samsung Galaxy Book4 15.6 Full HD |
| 19 | `dell-inspiron-15` | Dell Inspiron 15 | Notebook Dell Inspiron 15 Core i5 SSD |
| 20 | `asus-vivobook-15` | Asus Vivobook 15 | Notebook Asus Vivobook 15 Full HD SSD |

### Prioridade 4 — Fones Bluetooth (`/tecnologia/melhores-fones-bluetooth`)

| # | `produtoId` | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 21 | `anker-soundcore-q30` | Anker Soundcore Life Q30 | Fone Anker Soundcore Life Q30 |
| 22 | `edifier-w820nb-plus` | Edifier W820NB Plus | Fone Edifier W820NB Plus |
| 23 | `jbl-tune-520bt` | JBL Tune 520BT | Fone JBL Tune 520BT |
| 24 | `samsung-galaxy-buds-fe` | Samsung Galaxy Buds FE | Samsung Galaxy Buds FE |
| 25 | `qcy-t13-enc` | QCY T13 / T13 ENC | Fone Bluetooth QCY T13 ENC |

### Prioridade 5 — Aspiradores Robôs (`/eletrodomesticos/melhores-aspiradores-robo`)

| # | `produtoId` | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 26 | `xiaomi-robot-vacuum-s20` | Xiaomi Robot Vacuum S20 | Xiaomi Robot Vacuum S20 |
| 27 | `kabum-smart-700` | KaBuM! Smart 700 | Aspirador Robo Kabum Smart 700 |
| 28 | `wap-robot-w400` | WAP Robot W400 | Aspirador Robo WAP Robot W400 |
| 29 | `electrolux-erb20` | Electrolux ERB20 (Home-e Control) | Aspirador Robo Electrolux ERB20 |
| 30 | `wap-robot-w100` | WAP Robot W100 | Aspirador Robo WAP Robot W100 |

### Prioridade 6 — Cafeteiras (`/casa-e-cozinha/melhores-cafeteiras`)

| # | `produtoId` | Produto | Termo para buscar na loja |
| :--- | :--- | :--- | :--- |
| 31 | `nespresso-essenza-mini` | Nespresso Essenza Mini | Cafeteira Nespresso Essenza Mini |
| 32 | `dolce-gusto-genio-s` | Nescafé Dolce Gusto Genio S | Cafeteira Dolce Gusto Genio S |
| 33 | `oster-primalatte` | Oster PrimaLatte (II / Touch) | Cafeteira Oster PrimaLatte |
| 34 | `electrolux-ecm10` | Electrolux Efficient ECM10 | Cafeteira Eletrica Electrolux ECM10 |
| 35 | `mondial-c-08` | Mondial Pratic / Dolce Arome C-08 | Cafeteira Eletrica Mondial C-08 |

### Prioridade 7 — Periféricos (Teclados, Mouses FPS e Headsets)

| # | `produtoId` | Produto | Ranking |
| :--- | :--- | :--- | :--- |
| 36 | `redragon-kumara-k552` | Redragon Kumara K552 | `/teclados/melhor-teclado-ate-200` |
| 37 | `husky-blizzard` | Husky Blizzard 60% | `/teclados/melhor-teclado-ate-200` |
| 38 | `machenike-k500` | Machenike K500 | `/teclados/melhor-teclado-ate-200` |
| 39 | `hyperx-alloy-mkw100` | HyperX Alloy MKW100 | `/teclados/melhor-teclado-ate-200` |
| 40 | `logitech-g305-lightspeed` | Logitech G305 Lightspeed Wireless | `/mouses/melhor-mouse-para-fps` |
| 41 | `razer-cobra` | Razer Cobra | `/mouses/melhor-mouse-para-fps` |
| 42 | `logitech-g203-lightsync` | Logitech G203 Lightsync | `/mouses/melhor-mouse-para-fps` |
| 43 | `razer-deathadder-essential` | Razer DeathAdder Essential | `/mouses/melhor-mouse-para-fps` |
| 44 | `havit-h2002d` | Havit H2002D | `/headsets/melhor-headset-custo-beneficio` |
| 45 | `hyperx-cloud-stinger-2` | HyperX Cloud Stinger 2 | `/headsets/melhor-headset-custo-beneficio` |
| 46 | `redragon-zeus-h510` | Redragon Zeus X / H510 | `/headsets/melhor-headset-custo-beneficio` |
| 47 | `jbl-quantum-100` | JBL Quantum 100 | `/headsets/melhor-headset-custo-beneficio` |

---

## 5. Checklist Rápido Após Colar Seus Links

```powershell
# 1. Valida Zod, allowlist HTTPS de cada loja e zero links quebrados
npm test

# 2. Confere cobertura no painel local (se ADMIN_PASSWORD estiver no .env.local)
# Acesse http://localhost:3000/admin -> aba "Gerenciador de Links"

# 3. Confere build antes de subir para a Vercel
npm run build
```
