# VERCEL_DEPLOYMENT.md — Guia de Publicação na Vercel

O projeto **Crivo Certo** (repositório `afiliado-ml`) está tecnicamente preparado para deploy na Vercel (build de produção validado localmente com Next.js `16.5.3` / Turbopack, **`304/304` páginas estáticas/SSG**, **`283` URLs no sitemap**, **`0` vulnerabilidades em produção** via `npm audit --omit=dev` e zero escrita em filesystem local).

> **Importante**: nenhum deploy automático nem `git push` foi executado neste ambiente. Siga os passos abaixo quando decidir publicar.

---

## 1. Conectar o Repositório à Vercel

1. Envie as alterações revisadas para o repositório GitHub (após sua conferência local).
2. Acesse o painel da Vercel → **Add New → Project**.
3. Importe o repositório `afiliado-ml`.
4. Confirme as configurações detectadas:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `./` (não existe pasta `src/`)
   - **Install Command**: `npm ci`
   - **Build Command**: `npm run build`
   - **Output Directory**: padrão do Next.js (`.next`)

---

## 2. Matriz de Variáveis de Ambiente na Vercel

Configure em **Project Settings → Environment Variables** *antes* de disparar o build de produção:

| Variável | Obrigatória para lançar? | Escopo | Observação crítica |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | **Sim (recomendada)** | Público | Ex.: `https://crivocerto.com.br` (sem barra no final, após registro oficial de domínio). **Defina antes do build**, pois `sitemap.xml`, `robots.txt`, `metadataBase` e canonicals estáticos são gerados no build! |
| `NEXT_PUBLIC_SITE_NAME` | Opcional | Público | Padrão: `Crivo Certo` (alterável após checagem INPI/Registro.br). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | **Sim (antes do AdSense)** | Público | E-mail real exibido em `/contato` e `/politica-de-privacidade`. |
| `ADMIN_PASSWORD` | Opcional (necessária para `/admin`) | Servidor | Senha forte (mín. 6 caracteres). Sem ela, `/admin` fica desativado (HTTP 503). |
| `ADMIN_SESSION_SECRET` | Opcional (necessária para `/admin`) | Servidor | Segredo aleatório (mín. 16–32 caracteres). |
| `CRON_SECRET` | Opcional (necessária para `vercel.json`) | Servidor | Protege `GET /api/cron/check-catalog` (diário às 06:00 UTC). |
| `SHOPEE_APP_ID` / `SHOPEE_APP_SECRET` | Opcional | Servidor | Shopee Affiliate Open API GraphQL (`productOfferV2` e `generateShortLink`). |
| `AMAZON_ASSOCIATE_TAG` | Opcional | Servidor | Tag oficial Associados Amazon Brasil para links `?tag=` por ASIN. |
| `AMAZON_ACCESS_KEY` / `AMAZON_SECRET_KEY` | Futuro | Servidor | Creators API (exige 10 vendas qualificadas/30 dias). |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Opcional | Público | Valor do atributo `content` do Google Search Console. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Opcional | Público | Formato `G-XXXXXXXXXX`. Opera com Consent Mode v2 (`denied` por padrão). |
| `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` | Opcional | Público | Tag Associados Amazon Brasil (somente letras, números, `-` e `_`). |
| `MERCADOLIVRE_ACCESS_TOKEN` | Opcional | Servidor | Token OAuth para enriquecimento opcional em `/api/produtos/buscar?live=1`. |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | Manter `false` até aprovação | Público | Ative (`true`) somente após aprovação oficial do Google AdSense. |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | Pós-cadastro AdSense | Público | Formato `ca-pub-XXXXXXXXXXXXXXXX`. Atualiza `/ads.txt` automaticamente. |
| `NEXT_PUBLIC_ADSENSE_SLOT_*` | Pós-aprovação AdSense | Público | 8 variáveis listadas em `.env.example` (6 a 20 dígitos numéricos). |
| `GSC_SITE_URL` / `GA4_PROPERTY_ID` / `GOOGLE_SERVICE_ACCOUNT_*` | Opcional (P2) | Servidor | Relatórios automáticos futuros via Search Console API e GA4 Data API v1. |
| `PEXELS_API_KEY` / `UNSPLASH_ACCESS_KEY` | Opcional | Servidor | Imagens editoriais com atribuição (nunca como fotos reais de produtos). |
| `NEXT_PUBLIC_ADSENSE_DEV_PREVIEW` | **Não usar em produção** | Dev | Sempre `false` ou ausente em produção. |

---

## 3. Persistência em Ambiente Serverless

O filesystem da Vercel é efêmero e somente leitura em runtime. Por isso:
- Todo o catálogo editorial vive em `data/*.ts` versionado via Git e validado por Zod (`npm test`).
- O painel `/admin` **não** tenta gravar no disco local — ele audita o estado do catálogo/SEO/AdSense e oferece um validador de links afiliados que gera o trecho JSON/TS pronto para commit em `data/produtos.ts`.

---

## 4. Revisão de Segurança de Dependências (`npm audit`)

Em `2026-12-24` (`NS-006`), foi executada atualização controlada sem `--force`:
- `next`: `16.2.4` → **`16.5.3`** (junto com `eslint-config-next@16.5.3`)
- `zod`: `4.3.6` → **`4.6.7`**
- `shadcn` mantido em `devDependencies` e correções transitivas seguras aplicadas via `npm audit fix`.
- **Resultado verificado (`2026-12-24`)**: `npm audit --omit=dev` retornou **`found 0 vulnerabilities`** (`EXIT 0`), com todos os testes (`50/50`), `tsc`, `lint` e `build` (`80/80`) aprovados.

---

## 5. Validação Pós-Deploy

Após publicar na Vercel e configurar o domínio próprio:
1. Confirme HTTP 200 em `/`, `/rankings`, `/categorias`, `/casa-e-cozinha/melhores-air-fryers`, `/teclados/melhor-teclado-ate-200`, `/guias`, `/comparativos` e páginas institucionais.
2. Confirme HTTP 404 em `/rota-inexistente` e `/tecnologia/melhores-smartwatches-custo-beneficio`.
3. Confirme `/sitemap.xml` com URLs do domínio final (não `localhost:3000`).
4. Confirme `/robots.txt` apontando para `https://seu-dominio/sitemap.xml`.
5. Confirme `/ads.txt` retornando `text/plain`.
6. Confirme `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api/health`.
7. Teste a responsividade e desempenho real no **PageSpeed Insights** / **Lighthouse** e **Rich Results Test**.
8. Cadastre o domínio e envie `/sitemap.xml` no **Google Search Console**.
