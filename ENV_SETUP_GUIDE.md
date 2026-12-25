# ENV_SETUP_GUIDE.md — Guia de Variáveis de Ambiente

> **Regra de segurança**: nunca coloque valores secretos em arquivos versionados (`.env.local` está ignorado no Git) e nunca adicione o prefixo `NEXT_PUBLIC_` em tokens, senhas ou chaves privadas. **URLs individuais de afiliados de cada produto não vão no `.env`** — ficam em `data/produtos.ts` (ou no futuro PostgreSQL).

---

## 1. Tabela Completa de Variáveis (`.env.example`)

| Variável | Escopo | Obrigatória? | Onde obter / para que serve |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Pública | **Sim (produção)** | Seu domínio final com `https://` sem barra no final. **Configure antes do build na Vercel** para canonicals, `sitemap.xml` e `robots.txt`. |
| `NEXT_PUBLIC_SITE_NAME` | Pública | Opcional | Padrão: `Crivo Certo` (pode ser alterado para `Garimpo Certo` ou outro nome após checagem INPI/Registro.br). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Pública | **Recomendada** | E-mail editorial real exibido em `/contato` e `/politica-de-privacidade`. |
| `ADMIN_PASSWORD` | **Privada (Servidor)** | Para usar `/admin` | Senha forte (mín. 6 chars; recomendamos 16+). Sem ela, `/admin` fica desativado (HTTP 503). |
| `ADMIN_SESSION_SECRET` | **Privada (Servidor)** | Para usar `/admin` | String aleatória (mín. 16–32 chars) usada para assinar cookies HMAC-SHA256. |
| `CRON_SECRET` | **Privada (Servidor)** | Para Vercel Cron | String aleatória (mín. 16–32 chars) enviada pela Vercel no header `Authorization: Bearer`. |
| `MERCADOLIVRE_AFFILIATE_ID` | Privada (Servidor) | Opcional | Identificação interna da sua conta no Programa de Afiliados ML. |
| `MERCADOLIVRE_CLIENT_ID` | **Privada (Servidor)** | Opcional | Mercado Livre Developers (`developers.mercadolivre.com.br`) — API comercial. |
| `MERCADOLIVRE_CLIENT_SECRET` | **Privada (Servidor)** | Opcional | Mercado Livre Developers — API comercial. |
| `MERCADOLIVRE_ACCESS_TOKEN` | **Privada (Servidor)** | Opcional | Token OAuth para busca comercial opcional em `/api/produtos/buscar?live=1`. *Não gera links de afiliado.* |
| `NEXT_PUBLIC_SHOPEE_ENABLED` | Pública | Manter `false` até aprovação | `false` oculta o botão **"Ver na Shopee"** em todo o site; mude para `true` após aprovação na Shopee Afiliados. |
| `SHOPEE_AFFILIATE_ID` | Privada (Servidor) | Opcional | Identificação interna da conta Shopee Afiliados. |
| `SHOPEE_APP_ID` | **Privada (Servidor)** | Para API Shopee | Painel Shopee Afiliados Brasil → seção **Open API** (requer aprovação). |
| `SHOPEE_APP_SECRET` | **Privada (Servidor)** | Para API Shopee | Chave secreta usada na assinatura SHA-256 da Shopee Affiliate Open API. |
| `AMAZON_ASSOCIATE_TAG` | Privada (Servidor) | Para links Amazon | Sua tag no Associados Amazon Brasil (`associados.amazon.com.br`, ex.: `suatag-20`). |
| `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` | Pública | **Recomendada (Amazon)** | Sua tag pública do Associados (ex.: `suatag-20`); injeta `&tag=` automaticamente em **todos** os botões "Ver na Amazon" (inclusive em páginas client-side como `/explorar`). |
| `AMAZON_ACCESS_KEY` | **Privada (Servidor)** | Futuro (Creators API) | Associates Central → Creators API (exige 10 vendas qualificadas em 30 dias). |
| `AMAZON_SECRET_KEY` | **Privada (Servidor)** | Futuro (Creators API) | Associates Central → Creators API. |
| `NEXT_PUBLIC_MAGALU_STORE_SLUG` | Pública | **Recomendada (Magalu)** | Apenas o nome/slug final da sua vitrine no Parceiro Magalu (`magazinevoce.com.br/<sualoja>/`, ex.: `magazinecrivo`). Ao preencher, ativa o botão **"Ver no Magalu"** em todos os 47 produtos automaticamente. |
| `MAGALU_PARTNER_ID` | Privada (Servidor) | Opcional | Identificação alternativa Parceiro Magalu somente servidor (prefira `NEXT_PUBLIC_MAGALU_STORE_SLUG`). |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | Pública | Manter `false` até aprovação | Só altere para `true` após aprovação oficial do Google AdSense. |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | Pública | Pós-cadastro AdSense | Formato `ca-pub-XXXXXXXXXXXXXXXX` (16 dígitos). Atualiza `/ads.txt`. |
| `NEXT_PUBLIC_ADSENSE_DEV_PREVIEW` | Pública | Somente dev local | `true` exibe wireframes de slots em dev; ignorado em produção. |
| `NEXT_PUBLIC_ADSENSE_SLOT_*` | Pública | Pós-aprovação AdSense | 8 IDs numéricos (6–20 dígitos): `HOME_MID`, `HOME_FEED`, `CATEGORY_MID`, `RANKING_TOP`, `RANKING_INFEED`, `RANKING_BOTTOM`, `ARTICLE_INARTICLE`, `SIDEBAR`. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Pública | Opcional | Google Analytics 4 (`G-XXXXXXXXXX`). Consent Mode v2 `denied` por padrão. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Pública | Opcional | Valor `content` da meta tag de verificação do Google Search Console. |
| `GSC_SITE_URL` | **Privada (Servidor)** | Opcional (P2) | Propriedade do Google Search Console para API (`sc-domain:seudominio.com.br` ou `https://seudominio.com.br/`). |
| `GA4_PROPERTY_ID` | **Privada (Servidor)** | Opcional (P2) | ID numérico da propriedade GA4 para Data API v1. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | **Privada (Servidor)** | Opcional (P2) | Service Account do Google Cloud compartilhada para GSC/GA4 Data API. |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | **Privada (Servidor)** | Opcional (P2) | Chave privada PEM da Service Account (somente servidor). |
| `PEXELS_API_KEY` | **Privada (Servidor)** | Opcional | API gratuita Pexels (uso exclusivo em banners editoriais, nunca fotos falsas de produtos). |
| `UNSPLASH_ACCESS_KEY` | **Privada (Servidor)** | Opcional | API gratuita Unsplash (uso exclusivo em banners editoriais com atribuição). |
| `DATABASE_URL` | **Privada (Servidor)** | Somente Fase P2 | Comentada no `.env.example` para futura migração Supabase/Neon (`db/schema.sql`). |

---

## 2. Como Configurar Localmente

```powershell
Copy-Item .env.example .env.local
# Preencha apenas as variáveis que você já possui no arquivo .env.local
```

Gerar segredos seguros no Node:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 3. Como Configurar na Vercel

1. Acesse **Project Settings → Environment Variables**.
2. Cadastre cada variável marcando os ambientes desejados (`Production`, `Preview`, `Development`).
3. Garanta que `NEXT_PUBLIC_SITE_URL` esteja salva **antes** de rodar o build de produção.
4. Após salvar qualquer variável `NEXT_PUBLIC_*`, dispare um novo **Redeploy** (variáveis públicas são injetadas no build).

---

## 4. Como Testar Integrações com Segurança

- **Status geral**: entre em `/admin` → aba **Visão Geral & Provedores** e aba **SEO & Env**.
- **Gerar link Shopee / Amazon**: aba **Gerenciador de Links** → *Testar / Gerar Link via Adaptador Oficial*.
- **Validar Cron local**:
  ```powershell
  # Substitua pelo CRON_SECRET do seu .env.local
  Invoke-RestMethod -Uri "http://localhost:3000/api/cron/check-catalog" -Headers @{ Authorization = "Bearer SEU_CRON_SECRET" }
  ```
- **Validar `ads.txt`**: acesse `/ads.txt` e confirme `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.

---

## 5. Como Cadastrar Links Individuais de Afiliados

1. **Mercado Livre**: converta o produto em `https://www.mercadolivre.com.br/afiliados` → copie o link oficial (`meli.la` ou `/sec/`).
2. **Shopee**: gere no painel Shopee Afiliados ou automaticamente via `ShopeeProvider` quando `SHOPEE_APP_ID` / `SHOPEE_APP_SECRET` estiverem ativos.
3. **Amazon**: configure `AMAZON_ASSOCIATE_TAG` e `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` para automatizar os 47 produtos na hora; se quiser link direto para um ASIN específico, gere no SiteStripe (`amzn.to`) ou na aba **Gerenciador de Links**.
4. **Magazine Luiza (Parceiro Magalu)**: configure `NEXT_PUBLIC_MAGALU_STORE_SLUG` com o slug da sua vitrine Magazine Você — todos os 47 produtos recebem o botão **"Ver no Magalu"** automaticamente.
5. **Validação em lote**: use `/admin` → **Importação CSV** para validar todas as URLs, detectar duplicatas e gerar o JSON pronto para atualizar `data/produtos.ts` via Git.
