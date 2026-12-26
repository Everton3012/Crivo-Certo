# API_INTEGRATIONS.md — Pesquisa de APIs Públicas e Arquitetura Modular

> Data de referência: 26/12/2026 (atualizado na Missão Master 6.0 — `121/500` links curtos ML sob etiqueta **`crivocerto`**, Amazon e Magalu automáticas via env, Shopee oculta em stand-by)  
> Política rígida: **somente APIs oficiais e documentadas**, compatíveis com Next.js 16 + Vercel, **sem scraping proibido**, **sem APIs privadas** e **sem contratação de serviços pagos**.

---

## 1. Matriz de Avaliação e Classificação (Custo, Limites e Prioridade)

| API / Provedor | Categoria | Prioridade | Custo / Cota Oficial | Autenticação | Status Real no Código |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Shopee Affiliate Open API (Brasil)** | Afiliados | **ESSENCIAL** | Gratuita para afiliados aprovados | `SHOPEE_APP_ID` + `SHOPEE_APP_SECRET` (assinatura SHA-256 GraphQL) | **IMPLEMENTADO** (`lib/affiliates/providers/shopee.ts`) · **PENDENTE DE CREDENCIAIS** |
| **Amazon Brasil (SiteStripe + Creators API)** | Afiliados | **ESSENCIAL** | Gratuito (Creators API substituiu PA-API 5.0; exige **10 vendas qualificadas em 30 dias**) | `AMAZON_ASSOCIATE_TAG` (imediato) / `AMAZON_ACCESS_KEY` + `AMAZON_SECRET_KEY` | **IMPLEMENTADO** (tag/ASIN + parser) · Creators API **PENDENTE DE ELEGIBILIDADE/CREDENCIAIS** |
| **Mercado Livre (Portal Afiliados + API Comercial)** | Afiliados | **ESSENCIAL (manual) / RECOMENDADA (OAuth opcional)** | Gratuito (sem API pública oficial de links afiliados; API comercial restringe busca pública via OAuth) | Portal manual oficial + `MERCADOLIVRE_ACCESS_TOKEN` opcional | **IMPLEMENTADO** (`lib/affiliates/providers/mercadolivre.ts` + `lib/services/mercadolivre.ts`) · Links em **portal manual** |
| **Google AdSense** | Monetização | **ESSENCIAL** | Gratuito (receita compartilhada de exibição) | `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` (`ca-pub-...`) + `ads.txt` + aprovação | **IMPLEMENTADO** (`lib/ads/config.ts`, `components/ads/*`, `/ads.txt`) · **PENDENTE DE APROVAÇÃO/IDs** |
| **Google Search Console API** | SEO / Analytics | **RECOMENDADA** (P2) | Gratuita (cota padrão 1.200 req/min) | Service Account / OAuth2 (`GSC_SITE_URL` + email/chave) | **SCAFFOLD FAIL-CLOSED** (`lib/integrations/analytics/google-apis.ts`) · **PENDENTE DE CREDENCIAIS** |
| **Google Analytics Data API (v1)** | SEO / Analytics | **RECOMENDADA** (P2) | Gratuita (até ~50 mil req/dia conforme tokens) | Service Account (`GA4_PROPERTY_ID` + email/chave) | **SCAFFOLD FAIL-CLOSED** (`lib/integrations/analytics/google-apis.ts`) · **PENDENTE DE CREDENCIAIS** |
| **Magazine Luiza (Parceiro Magalu)** | Afiliados | **OPCIONAL** | Gratuito para parceiros aprovados | `MAGALU_PARTNER_ID` | **IMPLEMENTADO EM STAND-BY** (`ativo: false` em `data/lojas.ts`) |
| **Pexels API** | Mídia Editorial | **OPCIONAL** | Gratuita (200 req/hora · 20.000/mês), licença comercial com atribuição | `PEXELS_API_KEY` | **IMPLEMENTADO** (`lib/integrations/media/editorial-images.ts`) · **PENDENTE DE CHAVE** · **Somente banners editoriais** |
| **Unsplash API** | Mídia Editorial | **OPCIONAL** | Gratuita (50 req/hora demo · 5.000/hora prod), hotlink + atribuição obrigatórios | `UNSPLASH_ACCESS_KEY` | **IMPLEMENTADO** (`lib/integrations/media/editorial-images.ts`) · **PENDENTE DE CHAVE** · **Somente banners editoriais** |
| **APIs pagas de scraping / preço em tempo real** | Diversos | **DESNECESSÁRIA** | Custo mensal + risco de termos de uso | — | **NÃO IMPLEMENTADO** (deliberadamente descartado no MVP) |

> [!IMPORTANT]
> **Regra de honestidade para imagens (Pexels / Unsplash)**:  
> Fotos de bancos genéricos são marcadas no código com `editorialOnly: true` e servem **exclusivamente** para ambientação de capas ou banners editoriais. **Nunca** apresente uma imagem de banco genérico como fotografia real de um modelo específico de produto. Sem chave configurada, o portal utiliza automaticamente as fichas técnicas ilustradas por categoria em `ProductVisual.tsx`.

---

## 2. Arquitetura Modular (`lib/integrations/`)

A camada de integrações foi organizada para isolar configuração, timeout, tratamento de erros, cache e fallback sem derrubar páginas públicas e preservando 100% dos imports existentes (`lib/affiliates/`, `lib/analytics/`, `lib/services/mercadolivre.ts`):

```text
lib/integrations/
├── types.ts                     # Tipos comuns (IntegrationStatusItem, prioridades) + fetchJsonWithTimeout()
├── registry.ts                  # Consolida afiliados, AdSense, APIs Google e mídia editorial (exibida em /admin)
├── analytics/
│   └── google-apis.ts           # Validação fail-closed para Google Search Console API e GA4 Data API v1
└── media/
    └── editorial-images.ts      # Cliente opcional Pexels/Unsplash (timeout + revalidate: 3600 + atribuição)
```

### Garantias de Segurança e Resiliência

- **Fail-closed**: sem variáveis válidas, cada conector reporta `pending_credentials` ou `desativado` — nenhuma métrica ou resposta fictícia é retornada.
- **Timeout obrigatório**: `fetchJsonWithTimeout()` cancela chamadas externas após `4.500ms` via `AbortController`.
- **Logs e erros seguros**: nenhuma chave privada, token ou credencial é exposta em respostas JSON, mensagens de erro ou bundle client-side.
- **Cache nativo Next.js**: consultas editoriais opcionais usam `next: { revalidate: 3600 }` para proteger cotas e compatibilidade serverless na Vercel.
- **Visibilidade no `/admin`**: a aba `Visão Geral & Provedores` exibe a tabela consolidada de integrações (`Prioridade`, `Status`, `Custo / Cota`, `Autenticação`).

---

## 3. O Que Funciona Imediatamente Sem Chaves Externas

- Busca, departamentos, taxonomia extensível, filtros contextuais (`/explorar`), categorias, rankings, comparativos, guias e páginas institucionais (SSG/SSR).
- Links transparentes de busca oficial nas lojas (`construirUrlBuscaOficial()`).
- Importador CSV (`RFC-4180`) com validação opcional de `departamentoSlug`, `tipoProdutoSlug` e `nivelContextualSlug`, auditoria de links, construtor de rascunhos de ranking e gerador de blueprint de expansão (`POST /api/admin/taxonomy-blueprint`).
- Verificação HTML do Google Search Console (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) e coleta GA4 client-side com Consent Mode v2 (`NEXT_PUBLIC_GA4_MEASUREMENT_ID`).
- Cartões técnicos diferenciados por categoria em `ProductVisual.tsx`.

---

## 4. Integração entre Expansão Universal do Catálogo e APIs Oficiais (`D-016`)

Ao expandir novos departamentos ou tipos de produto (ver `CATALOG_EXPANSION.md`):
1. O importador CSV e o painel `/admin` identificam `departamentoSlug`, `categoriaSlug`, `tipoProdutoSlug` e `nivelContextualSlug` validados contra `data/taxonomia.ts`.
2. Para cada loja ativa (`mercadolivre`, `shopee`, `amazon`), o fluxo aciona **exclusivamente** o adaptador oficial correspondente (`lib/affiliates/providers/`):
   - **Shopee**: busca e shortlink automático apenas com `SHOPEE_APP_ID` + `SHOPEE_APP_SECRET`.
   - **Amazon**: aplicação de `?tag=` por ASIN imediata com `AMAZON_ASSOCIATE_TAG`; Creators API somente após elegibilidade oficial.
   - **Mercado Livre**: portal manual oficial (`meli.la` / `/sec/`) sem inventar API pública inexistente.
3. Nenhuma oferta ou novo tipo de produto é publicado automaticamente sem passar pela allowlist HTTPS e pela revisão editorial humana.
