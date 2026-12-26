# SEARCH_ENGINE_SETUP.md — Guia Oficial de Cadastro em Buscadores

> **Data**: 2026-12-26  
> **Nota**: nenhuma propriedade foi declarada como verificada externamente porque o deploy em domínio próprio ainda não foi executado.

---

## 1. Google Search Console

1. Após publicar na Vercel com domínio próprio e HTTPS, acesse `https://search.google.com/search-console`.
2. Adicione a propriedade (**Domínio** via DNS TXT recomendado, ou **Prefixo de URL** via meta tag HTML).
3. Se usar meta tag HTML, copie apenas o valor de `content` e cadastre na Vercel:
   ```env
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<valor-oficial-google>
   ```
   *(Dispare novo build/redeploy após configurar.)*
4. Clique em **Verificar**.
5. Em **Sitemaps**, envie: `sitemap.xml` (`https://seu-dominio/sitemap.xml`).
6. Inspecione `/`, `/casa-e-cozinha/melhores-air-fryers`, `/guias/como-escolher-air-fryer` e `/departamentos/tecnologia-e-eletronicos`.

---

## 2. Bing Webmaster Tools (alimenta Bing, Yahoo e parte do DuckDuckGo)

> **Importante**: configurar o Google Search Console **não** conclui automaticamente o Bing — é necessário registrar a propriedade no Bing (embora o Bing ofereça importação direta do GSC).

1. Acesse `https://www.bing.com/webmasters`.
2. Opção mais rápida: **Importar do Google Search Console** após verificar o Google.
3. Alternativa nativa já implementada no código: escolha **Meta tag HTML (`msvalidate.01`)**, copie apenas o código e configure na Vercel:
   ```env
   NEXT_PUBLIC_BING_SITE_VERIFICATION=<codigo-msvalidate-01>
   ```
   *(O Next.js já injeta `<meta name="msvalidate.01" content="..." />` automaticamente via `app/layout.tsx`.)*
4. Envie `https://seu-dominio/sitemap.xml` no painel do Bing.
5. Configure `INDEXNOW_KEY` (ver [`INDEXNOW_IMPLEMENTATION.md`](file:///c:/repositorios/afiliado-ml/INDEXNOW_IMPLEMENTATION.md)) para avisar automaticamente Bing/Yandex/Naver/Seznam sobre URLs publicadas ou atualizadas.

---

## 3. Outros Mecanismos de Busca (DuckDuckGo, Yahoo, Brave Search)

- **DuckDuckGo / Yahoo**: utilizam padrões abertos + índice Bing/próprio — zero API proprietária necessária; basta manter HTML SSR/SSG, `/robots.txt`, `/sitemap.xml` e Bing Webmaster configurado.
- **Brave Search**: descobre sites via crawler aberto (`Bravebot`) respeitando `robots.txt` e canonicals. Não inventamos nenhuma API de submissão inexistente.
