# LAUNCH_READINESS_REPORT.md — Prontidão para Lançamento Comercial (Crivo Certo)

> **Data**: 2026-12-26  
> **Veredito técnico**: **PRONTO PARA PUBLICAÇÃO (MVP Comercial Escalado — 500 Produtos / 304 Rotas SSG)**  
> **Veredito operacional**: **Aguarda autorização explícita para commit/push/deploy, configuração de variáveis na Vercel e aprovações externas (AdSense / Shopee / INPI).**

---

## 1. Gates Técnicos Verificados

| Gate | Comando | Resultado | Data |
| :--- | :--- | :--- | :--- |
| TypeScript strict | `npx tsc --noEmit` | **`EXIT 0`** | `2026-12-26` |
| ESLint | `npm run lint` | **`EXIT 0` (0 erros, 0 warnings)** | `2026-12-26` |
| Testes automatizados | `npm test` | **`57/57 pass` (`0` fail, 13 suítes)** | `2026-12-26` |
| Auditoria de dependências | `npm audit --omit=dev` | **`found 0 vulnerabilities`** | `2026-12-26` |
| Build de produção | `npm run build` | **`EXIT 0` (`304/304` páginas estáticas/SSG)** | `2026-12-26` |
| Smoke test local | `smoke-test.ps1 -Port 3015` | **`FAILURES COUNT: 0` (`54×200`, `9×404`, Cron `503`)** | `2026-12-26` |
| Sitemap & indexação | Inspeção `.next/server/app/sitemap.xml.body` | **`283` URLs**, `draft=false`, `admin=false`, `api=false`, `buscar=false` | `2026-12-26` |
| AdSense fail-closed | Inspeção de 283 HTMLs gerados | **`0` ocorrências de `adsbygoogle`** sem envs configuradas | `2026-12-26` |
| Shopee em stand-by | Inspeção de 283 HTMLs gerados | **Apenas `1` menção textual documental** (`divulgacao-de-afiliados` / política — zero botão de compra nas páginas de produto) | `2026-12-26` |

---

## 2. Estado de Monetização

- **Mercado Livre (`crivocerto`)**: **499/500 (99,8%)** links curtos oficiais `meli.la/...` únicos gravados e validados em `data/links-afiliados.ts` (46 migrados + 453 novos). Apenas `1` item (`marinex-potes-hermeticos-vidro-kit`) permanece em busca oficial transparente por redirecionar para perfil vazio no Link Builder do ML.
- **Amazon Brasil**: automação via `AMAZON_ASSOCIATE_TAG` / `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` pronta para os 500 produtos (sem segredos no Git).
- **Magalu (Magazine Você)**: automação via `NEXT_PUBLIC_MAGALU_STORE_SLUG` pronta para os 500 produtos.
- **Shopee Brasil**: oculta por padrão (`ativo: false`) até aprovação e ativação de `NEXT_PUBLIC_SHOPEE_ENABLED=true`.
- **Google AdSense**: 8 slots manuais com `min-h` reservado e rótulo `"Publicidade"`, travados em produção até aprovação oficial e preenchimento de `NEXT_PUBLIC_ADSENSE_*`.

---

## 3. Segurança, LGPD e Privacidade

- `/admin` e `/api/admin/*`: autenticação HMAC-SHA256 fail-closed (`HTTP 503` sem envs) + `timingSafeEqual`.
- `/api/cron/check-catalog`: protegido por `CRON_SECRET` (`HTTP 503` verificado no smoke test).
- `proxy.ts`: `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api`.
- Cabeçalhos de segurança em `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- LGPD: Consent Mode v2 (`denied` por padrão), `CookieConsentManager` e 7 páginas institucionais/legais sem anúncios.
- Nenhum segredo ou `.env.local` lido/versionado.

---

## 4. Limitações e Pendências Externas

1. **QA visual em navegador real (320px/390px/768px/1023px/1440px, Dark + Light)**: não executado diretamente contra o servidor sandboxed local (servidores iniciados no sandbox Windows não são acessíveis pelo Chrome externo). Recomendado conferir visualmente via `npm run dev` local ou URL de Preview da Vercel.
2. **1 link ML em revisão (`marinex-potes-hermeticos-vidro-kit`)**: único item fora dos 499/500 convertidos — mantido em busca oficial transparente até selecionar anúncio específico no Link Builder.
3. **Verificação INPI / Registro.br**: confirmar registro definitivo da marca **Crivo Certo** e domínio próprio.
4. **Variáveis de ambiente na Vercel**: configurar `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `AMAZON_ASSOCIATE_TAG`, `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`, `NEXT_PUBLIC_MAGALU_STORE_SLUG`, `ADMIN_*`, `CRON_SECRET`.
5. **Google Search Console & AdSense**: submeter `/sitemap.xml` após deploy com domínio próprio; solicitar análise do AdSense somente após consolidação de tráfego/conteúdo.
6. **Commit/push/deploy**: **não** executados automaticamente — aguardam autorização explícita do proprietário.
