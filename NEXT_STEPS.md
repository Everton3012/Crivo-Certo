# NEXT_STEPS.md — Próximos Passos Priorizados (Crivo Certo)

> **Próxima tarefa recomendada**: **`NS-001`** (checkpoint Git, mediante autorização do usuário), seguida imediatamente por **`NS-002`** (exploração de 3 direções visuais para o redesign premium).

---

### NS-001 — Checkpoint Git do trabalho acumulado (Missão 4.0 + Ecossistema de Skills)
- **Prioridade**: P0
- **Status**: AGUARDANDO AUTORIZAÇÃO DO USUÁRIO
- **Dependências**: Revisão do usuário sobre as mudanças não commitadas no working tree.
- **Skills recomendadas**: `project-continuity`
- **Arquivos relevantes**: working tree inteiro (`git status --short`).
- **Critérios de aceitação**:
  - [ ] Usuário autoriza criar commit local (ou branch) separando Missão 4.0 e ecossistema de Skills.
  - [ ] Nenhum segredo (`.env.local`) entra no commit.
  - [ ] Working tree limpo antes de iniciar `NS-002` (facilita rollback seguro).
- **Notas / Evidências**: nenhum `git commit` nem `git push` foi executado automaticamente.

### NS-002 — Redesign premium (3 direções visuais → escolha → implementação)
- **Prioridade**: P1
- **Status**: PENDENTE
- **Dependências**: `NS-001` (recomendado) e aprovação explícita de uma direção visual pelo usuário (`D-013`).
- **Skills recomendadas**: `premium-product-design`, `design-system`, `frontend-design`, `responsive-design`, `conversion-design`, `quality-assurance`
- **Arquivos relevantes**: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/[categoria]/[slug]/page.tsx`, `app/guias/[slug]/page.tsx`, `app/comparativos/[slug]/page.tsx`, `components/layout/`, `components/products/ProductVisual.tsx`, `components/rankings/`, `DECISIONS.md`
- **Critérios de aceitação**:
  - [ ] Auditoria honesta dos problemas visuais atuais + brief criativo.
  - [ ] 3 direções visuais distintas apresentadas antes de qualquer alteração em CSS/React.
  - [ ] Direção escolhida registrada como novo ADR em `DECISIONS.md`.
  - [ ] Implementação passa no checklist anti-"template de IA", em `tsc`/`lint`/`test`/`build` e em `smoke-test.ps1`.
- **Notas / Evidências**: paleta/tipografia atuais são substituíveis (`D-013`).

### NS-003 — QA visual real em navegador (`320px`, `390px`, `768px`, `1023px`, `1440px`)
- **Prioridade**: P1
- **Status**: BLOQUEADO
- **Dependências**: Chrome com remote debugging ativo (`chrome://inspect/#remote-debugging`, gerando `DevToolsActivePort`) **ou** Preview Deploy na Vercel.
- **Skills recomendadas**: `ui-ux-audit`, `quality-assurance`, `responsive-design`
- **Arquivos relevantes**: `VISUAL_QA_REPORT.md`, `PROJECT_STATE.md`
- **Critérios de aceitação**:
  - [ ] Capturas e inspeção real nas 5 resoluções para Home, Ranking, Guia, Comparativo, Busca, `/sobre` e `/admin`.
  - [ ] Confirmação de `scrollWidth <= innerWidth`, âncoras visíveis sob header sticky, gaveta tablet e separação AdSense/CTA.
  - [ ] `VISUAL_QA_REPORT.md` atualizado com evidências reais.
- **Notas / Evidências**: bloqueio atual confirmado (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"` → `False`).

### NS-004 — Ampliação de formatos editoriais de conteúdo
- **Prioridade**: P1
- **Status**: PENDENTE
- **Dependências**: ADR de modelagem e checagem de colisão de rotas com `[categoria]`; preferencialmente após direção visual de `NS-002`.
- **Skills recomendadas**: `content-experiences`, `seo-editorial`, `nextjs-architecture`, `quality-assurance`
- **Arquivos relevantes**: `.agents/skills/content-experiences/references/formats.md`, `lib/validators/catalogo.ts`, `lib/catalogo.ts`, `app/sitemap.ts`, `data/`, `tests/catalogo.test.ts`, `DECISIONS.md`
- **Critérios de aceitação**:
  - [ ] Novo ADR define quais dos 7 formatos faltantes entram primeiro (ex.: comparação múltipla, por necessidade, alternativas, análise individual).
  - [ ] Schemas Zod v4, helpers, rotas sem colisão com `[categoria]`, sitemap e testes adicionados.
  - [ ] Layouts visualmente distintos do template de ranking padrão e zero dados fabricados.
- **Notas / Evidências**: atualmente apenas `Ranking`, `GuiaCompra` e `Comparativo` (A vs B) estão modelados.

### NS-005 — Cadastro de links reais de afiliados e credenciais de provedores
- **Prioridade**: P1
- **Status**: PENDENTE DE DADOS / CREDENCIAIS
- **Dependências**: Contas aprovadas pelo proprietário (Mercado Livre, Shopee, Amazon Associados).
- **Skills recomendadas**: `affiliate-integrations`, `vercel-operations`
- **Arquivos relevantes**: `data/produtos.ts`, `data/lojas.ts`, `.env.example`, `ENV_SETUP_GUIDE.md`, `AFFILIATE_AUTOMATION.md`
- **Critérios de aceitação**:
  - [ ] Links reais importados/validados (CSV ou manual) com `statusLink: "afiliado_configurado"`.
  - [ ] `auditarLinksAfiliados()` confirma zero links inválidos e cobertura atualizada.
  - [ ] Credenciais opcionais (`SHOPEE_APP_ID`/`SECRET`, `AMAZON_ASSOCIATE_TAG`) configuradas em `.env.local` / Vercel sem expor segredos.
- **Notas / Evidências**: atualmente `0/141` ofertas possuem `urlAfiliado` real.

### NS-006 — Atualização controlada de segurança (`next` e `zod`)
- **Prioridade**: P1
- **Status**: AGUARDANDO DECISÃO DO USUÁRIO
- **Dependências**: Aprovação do usuário para alterar versões em `package.json`.
- **Skills recomendadas**: `quality-assurance`, `vercel-operations`
- **Arquivos relevantes**: `package.json`, `package-lock.json`, `VERCEL_DEPLOYMENT.md`
- **Critérios de aceitação**:
  - [ ] Upgrade controlado de `next` (`16.2.4` → `16.5.3`) e `zod` (`4.3.6` → `>=4.6.6`) avaliado e retestado.
  - [ ] `npm audit --omit=dev`, `tsc`, `lint`, `npm test` e `npm run build` executados com evidências.
  - [ ] Nenhum upgrade `--force` cego.
- **Notas / Evidências**: advisories registrados na auditoria anterior em `VERCEL_DEPLOYMENT.md`.

### NS-007 — Verificação oficial da marca no INPI e domínio no Registro.br
- **Prioridade**: P1
- **Status**: PENDENTE DE DADOS (verificação externa)
- **Dependências**: Ação manual do proprietário em `gov.br/inpi` e `registro.br`.
- **Skills recomendadas**: `project-continuity`
- **Arquivos relevantes**: `BRAND_IDENTITY.md`, `DECISIONS.md`, `lib/brand.ts`
- **Critérios de aceitação**:
  - [ ] Confirmação de viabilidade de **Crivo Certo** (ou escolha de alternativa, ex.: *Norte da Compra* / *Garimpo Certo*).
  - [ ] `D-006` atualizado com o resultado e domínio registrado.
- **Notas / Evidências**: `Veredito Certo` já foi descartado por conflito direto (`vereditocerto.com.br`).

### NS-008 — Preparação e publicação na Vercel + Google Search Console
- **Prioridade**: P2
- **Status**: PENDENTE (exige autorização explícita)
- **Dependências**: `NS-001`, `NS-007`, envs reais (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_*`, `CRON_SECRET`).
- **Skills recomendadas**: `vercel-operations`, `seo-editorial`, `quality-assurance`
- **Arquivos relevantes**: `VERCEL_DEPLOYMENT.md`, `ENV_SETUP_GUIDE.md`, `vercel.json`
- **Critérios de aceitação**:
  - [ ] Preflight completo aprovado antes do deploy.
  - [ ] Domínio próprio com HTTPS, `/sitemap.xml` submetido no Search Console e Rich Results Test validado.
  - [ ] `NEXT_PUBLIC_SITE_URL` definida **antes** do build de produção.
- **Notas / Evidências**: nenhum deploy nem `git push` autorizado até o momento.

### NS-009 — Solicitação e ativação do Google AdSense
- **Prioridade**: P2
- **Status**: PENDENTE DE APROVAÇÃO
- **Dependências**: `NS-008` (site publicado com domínio próprio, HTTPS, e-mail de contato real e conteúdo consolidado).
- **Skills recomendadas**: `adsense-monetization`, `vercel-operations`
- **Arquivos relevantes**: `ADSENSE_READINESS.md`, `MONETIZATION.md`, `lib/ads/config.ts`, `app/ads.txt/route.ts`
- **Critérios de aceitação**:
  - [ ] Site aprovado oficialmente pelo Google AdSense.
  - [ ] `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` e Slot IDs reais configurados com `NEXT_PUBLIC_ADSENSE_ENABLED=true`.
  - [ ] `/ads.txt` validado com linha oficial `google.com, pub-...` e In-Page Auto Ads mantido desligado.
- **Notas / Evidências**: nunca declarar aprovação sem confirmação oficial do Google.
