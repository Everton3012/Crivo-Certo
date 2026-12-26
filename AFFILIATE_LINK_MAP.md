# AFFILIATE_LINK_MAP.md — Mapa Completo para Adicionar seus Links de Afiliado

> Este guia mostra **exatamente onde e como adicionar seus links reais de afiliado** (Mercado Livre, Shopee e Amazon Brasil) no **Crivo Certo**, sem mexer na estrutura do código e sem risco de quebrar rotas ou domínios.

---

## 1. Como o Crivo Certo Resolve os Botões de Compra Hoje

Cada um dos **211 produtos** cadastrados possui ofertas estruturadas (`Mercado Livre`, `Amazon`, `Magalu` automática via `NEXT_PUBLIC_MAGALU_STORE_SLUG` e `Shopee` oculta em stand-by até `NEXT_PUBLIC_SHOPEE_ENABLED=true`) — com planilha base `data/affiliate-links-template.csv` de **633 ofertas** (`211 × 3`).

- **Cobertura atual do Mercado Livre**: **46/211** links curtos oficiais (`https://meli.la/...`) ativos + **165 pendentes** exportados em `data/ml-lote-pendentes.txt` (7 blocos de até 25 itens).
- **Amazon Brasil (`crivocerto06-20`) e Magalu (`magazinecrivocerto`)**: **100% automáticos nos 211 produtos** via variáveis de ambiente (`.env.local` e Vercel).

- **Enquanto o link de afiliado está vazio**: o botão usa `construirUrlBuscaOficial()` (link transparente de busca oficial na loja — nada fica quebrado).
- **Assim que você cola um link real válido**: o sistema automaticamente muda o status daquela oferta para `afiliado_configurado`, passa a enviar o visitante diretamente para o seu link afiliado (com `rel="noopener noreferrer nofollow sponsored"` e `target="_blank"`) e propaga o link para **todas as páginas onde aquele produto aparece** (Rankings Top 10 / Top 5, Comparações Múltiplas, Por Necessidade, Por Orçamento, Alternativas, Análises Individuais e Seleções Sazonais).

---

## 2. Escolha o Caminho Mais Rápido para Cada Loja (Quase Zero Trabalho Manual)

### A) Amazon Brasil — 100% Automático com 1 Variável

1. Em `.env.local` (e na Vercel), defina:
   ```env
   AMAZON_ASSOCIATE_TAG=seutag-20
   NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=seutag-20
   ```
2. **Pronto!** Todos os **47 botões da Amazon** no site inteiro passam a enviar `?tag=seutag-20` automaticamente, sem precisar colar 47 links manualmente.

### B) Magazine Luiza (Parceiro Magalu / Magazine Você) — 100% Automático com 1 Variável

1. Crie sua loja gratuita em `https://www.parceiromagalu.com.br` (ela ganha um endereço como `magazinevoce.com.br/magazinecrivo`).
2. Em `.env.local` (e na Vercel), defina o nome/slug da sua loja:
   ```env
   NEXT_PUBLIC_MAGALU_STORE_SLUG=magazinecrivo
   ```
3. **Pronto!** O botão **"Ver no Magalu"** é ativado automaticamente nos **47 produtos**, levando direto para a busca dentro da **sua** vitrine (`magazinevoce.com.br/<sualoja>/busca/...`).

### C) Shopee Brasil — 100% Automático via API Oficial (`npm run affiliates:sync-shopee`)

1. No painel de Afiliados da Shopee (`https://affiliate.shopee.com.br`), obtenha `SHOPEE_APP_ID` e `SHOPEE_APP_SECRET` e coloque em `.env.local`.
2. Rode localmente:
   ```powershell
   npm run affiliates:sync-shopee -- --dry-run   # pré-visualiza sem alterar arquivos
   npm run affiliates:sync-shopee                # grava os 47 links curtos oficiais em data/links-afiliados.ts
   ```

### D) Mercado Livre — Fluxo Rápido em Lote (3 minutos para todos os 47 produtos!)

Como o Mercado Livre não oferece API pública oficial de afiliados, criamos dois comandos automáticos (e também um assistente em `/admin` → **Gerenciador de Links**):

1. Exporte os blocos prontos de URLs pendentes:
   ```powershell
   npm run affiliates:ml-export
   ```
   Isso gera `data/ml-lote-pendentes.txt` dividido em **2 blocos** (25 + 22 URLs).
2. Abra o **Link Builder oficial** (`https://www.mercadolivre.com.br/afiliados`), selecione sua etiqueta (ex.: `crivo-certo`), cole as URLs do Bloco 1 e depois do Bloco 2.
3. Salve os links curtos gerados (`meli.la/...` ou `mercadolivre.com/sec/...`), um por linha na mesma ordem, em `data/ml-links-gerados.txt`.
4. Rode o importador automático:
   ```powershell
   npm run affiliates:ml-import
   ```
   O script valida todos os domínios na allowlist oficial e grava automaticamente os 47 links em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts)!

---

### Alternativa Manual / Planilha (para ajustes pontuais)

Você também pode editar diretamente [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts) ou usar [`data/affiliate-links-template.csv`](file:///c:/repositorios/afiliado-ml/data/affiliate-links-template.csv) em `/admin` → **Importação CSV**.

> **Regra de ouro**: **nunca** coloque links individuais de produtos no `.env.local`, **nunca** use `NEXT_PUBLIC_` em senhas/chaves secretas (`SHOPEE_APP_SECRET`, `ADMIN_PASSWORD`, etc.) e cadastre o domínio do seu site em **Canais de Divulgação** no Mercado Livre.

---

## 3. Onde Gerar Cada Link Oficial e Domínios Aceitos (Allowlist)

O validador `validarUrlLoja()` só aceita `https://` sem credenciais embutidas e nos domínios oficiais abaixo (nunca use `bit.ly` ou encurtadores terceiros):

| Loja (`lojaId`) | Portal Oficial para Gerar Links | Domínios Aceitos na Allowlist |
| :--- | :--- | :--- |
| **`mercadolivre`** | `https://www.mercadolivre.com.br/afiliados` | `mercadolivre.com.br`, `www.mercadolivre.com.br`, `lista.mercadolivre.com.br`, `produto.mercadolivre.com.br`, `mercadolivre.com`, `meli.la` |
| **`shopee`** | `https://affiliate.shopee.com.br` | `shopee.com.br`, `www.shopee.com.br`, `shope.ee`, `s.shopee.com.br` |
| **`amazon`** | `https://associados.amazon.com.br` (SiteStripe) | `amazon.com.br`, `www.amazon.com.br`, `amzn.to` |
| **`magalu`** *(automático com `NEXT_PUBLIC_MAGALU_STORE_SLUG`)* | `https://www.parceiromagalu.com.br` | `magazineluiza.com.br`, `www.magazineluiza.com.br`, `magazinevoce.com.br`, `www.magazinevoce.com.br`, `maga.lu` |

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
