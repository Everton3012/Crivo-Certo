# ADSENSE_READINESS.md — Auditoria de Preparação para Google AdSense

> **Nota importante**: a aprovação no Google AdSense depende exclusivamente da avaliação do Google. Nenhum projeto técnico garante aprovação automática, e este site ainda **não** possui aprovação nem está exibindo anúncios reais.

---

## 1. Checklist Técnico e Editorial

| Item | Status | Detalhes reais |
| :--- | :--- | :--- |
| Conteúdo original e útil em `pt-BR` | Implementado | **129 rankings publicados (500 produtos reais)**, **54 guias de compra** (9 por tema editorial) e **39 páginas de comparativos/formatos especiais** (`168` listas/experiências, `283` URLs no sitemap) com texto original e critérios claros |
| Zero páginas vazias / thin content | Implementado e testado | Todas as 8 categorias ativas possuem conteúdo publicado; rascunhos retornam HTTP 404 |
| Navegação funcional e responsiva | Implementado e testado | Header com menu mobile, busca SSR, breadcrumbs e footer completo |
| Páginas institucionais e legais | Implementado | `/sobre`, `/contato`, `/politica-de-privacidade`, `/politica-de-cookies`, `/termos-de-uso`, `/divulgacao-de-afiliados`, `/politica-editorial` |
| Transparência de afiliados | Implementado | Banner nos rankings + página dedicada + `rel="noopener noreferrer nofollow sponsored"` |
| Política de cookies e Consent Mode v2 | Implementado | `CookieConsentManager` com recusa/personalização/aceite e Consent Mode `denied` por padrão |
| Ausência de conteúdo enganoso | Implementado | Sem preços inventados, estrelas falsas, testes físicos fictícios ou anúncios disfarçados |
| Separação anúncios vs. afiliados | Implementado | Slots AdSense com `#ad-container-*`, rótulo `"Publicidade"`, borda neutra, margem `my-8` e `min-h` reservado |
| Zero anúncios em páginas restritas | Implementado | Sem `AdSlot` em páginas institucionais, `/admin`, `/buscar`, `404` ou `error` |
| `ads.txt` dinâmico | Implementado e testado | `/ads.txt` retorna `text/plain` e **não** publica ID falso antes da configuração |
| `adsbygoogle.js` travado sem ID válido | Implementado e testado | Verificado no smoke test: HTML de `/` não carrega `adsbygoogle.js` sem env config |
| Canal de contato real | **Pendente de configuração** | Definir `NEXT_PUBLIC_CONTACT_EMAIL` antes de solicitar revisão |
| Domínio próprio publicado com HTTPS | **Pendente de configuração** | Publicar na Vercel e apontar domínio próprio |
| Conteúdo/autoridade e histórico de tráfego | **Pendente externo** | Google avalia valor percebido, consistência e sinais orgânicos |
| Aprovação oficial do Google AdSense | **Pendente de aprovação externa** | Ainda não solicitada |

---

## 2. Problemas Encontrados na Auditoria Inicial e Corrigidos

1. **Conteúdo fino (thin content) nas páginas dinâmicas**: o protótipo inicial exibia apenas um título, `Query: ...` e links crus dependentes da API do Mercado Livre. Agora cada ranking tem introdução, critérios, metodologia transparente, fichas oficiais, prós/contras, tabela comparativa, FAQ e conclusão.
2. **Falhas HTTP 500 por bloqueio da API pública do ML**: substituído por catálogo editorial validado em `data/`, deixando a API do ML como enriquecimento opcional seguro.
3. **Páginas inválidas retornando HTTP 200**: corrigido para retornar HTTP 404 real via `notFound()`.
4. **Ausência de páginas obrigatórias de confiança**: adicionadas as 7 páginas institucionais/legais e o gerenciamento de cookies LGPD.
5. **Ausência de infraestrutura AdSense e `ads.txt`**: criados os componentes reutilizáveis (`AdSenseScript`, `AdSlot`, `AdBanner`, `AdInFeed`, `AdInArticle`, `AdSidebar`), validação estrita por regex e endpoint `/ads.txt`.

---

## 3. Variáveis Necessárias Após Aprovação (Não inventar IDs)

```env
NEXT_PUBLIC_ADSENSE_ENABLED=true
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_RANKING_TOP=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_RANKING_INFEED=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_RANKING_BOTTOM=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INARTICLE=0000000000
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=0000000000
```

> Substitua os zeros apenas pelos IDs numéricos reais (6–20 dígitos) criados no painel do Google AdSense.

---

## 4. Etapas Recomendadas para Solicitar Aprovação

1. Publicar o portal na Vercel com domínio próprio e HTTPS ativo.
2. Configurar `NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_CONTACT_EMAIL` (e fazer novo deploy/build).
3. Verificar o site no Google Search Console e enviar `/sitemap.xml`.
4. Confirmar que todas as páginas principais carregam rápido no celular, sem erros 404/500 e com links funcionais.
5. Expandir gradualmente os conteúdos editoriais úteis se desejar aumentar ainda mais a profundidade temática antes da análise.
6. Cadastrar o domínio no painel do Google AdSense, configurar `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` (mantendo `NEXT_PUBLIC_ADSENSE_ENABLED=false` até aprovação, se preferir apenas validar `ads.txt`/código conforme instrução do Google) e conferir `https://seu-dominio/ads.txt`.
7. Após confirmação oficial de aprovação, criar os blocos de anúncios, preencher os Slot IDs e ativar `NEXT_PUBLIC_ADSENSE_ENABLED=true` com redeploy.
