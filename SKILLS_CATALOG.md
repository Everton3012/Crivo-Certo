# SKILLS_CATALOG.md — Catálogo de Agent Skills do Crivo Certo

Índice oficial das **15 Skills** disponíveis em `.agents/skills/` (10 criadas para o ecossistema completo + 5 pré-existentes preservadas com ajuste mínimo de marca/delegação — ver `D-012` em [DECISIONS.md](file:///c:/repositorios/afiliado-ml/DECISIONS.md)).

> **Fonte única**: todas as Skills vivem em `.agents/skills/<nome>/SKILL.md` (ver `D-010`). O Antigravity as descobre automaticamente; agentes Claude acessam os mesmos caminhos via `CLAUDE.md`.

---

## 1. Fluxo de Uma Sessão

```mermaid
flowchart LR
  Start["Início da sessão"] --> Ctx["project-context"]
  Ctx --> Cont["project-continuity"]
  Cont --> Work["Skills de domínio (sob demanda)"]
  Work --> QA["quality-assurance"]
  QA --> End["project-continuity (handoff)"]
```

---

## 2. Visão Geral das 15 Skills

### Fundação & Continuidade
| Skill | Finalidade | Quando usar | Arquivos relevantes |
| :--- | :--- | :--- | :--- |
| **`project-context`** | Leitura progressiva do repositório para montar um *Context Brief* rápido e verificado | Início de sessão, onboarding, localizar módulos/rotas sem ler o repo inteiro | `AGENTS.md`, `PROJECT_STATE.md`, `package.json`, `NEXT_STEPS.md` |
| **`project-continuity`** | Protocolo de sessão, registro de decisões (ADRs), bloqueios e handoff entre agentes | Retomar tarefas, registrar decisão, encerrar sessão | `PROJECT_STATE.md`, `DECISIONS.md`, `NEXT_STEPS.md`, `.agents/skills/project-continuity/references/templates.md` |

### Arquitetura, Qualidade & Operações
| Skill | Finalidade | Quando usar | Arquivos relevantes |
| :--- | :--- | :--- | :--- |
| **`nextjs-architecture`** | Preservar padrões App Router, fronteira Server/Client, Route Handlers, cache/revalidação e segurança | Criar/refatorar rotas, APIs, schemas Zod, `proxy.ts` ou metadata | `app/`, `lib/`, `next.config.ts`, `proxy.ts`, `node_modules/next/dist/docs/` |
| **`quality-assurance`** | Gates técnicos (`tsc`, `lint`, `test`, `build`, smoke test), segurança, acessibilidade e matriz visual | Validar mudanças, checar regressões, gerar tabela de evidências | `.agents/skills/quality-assurance/scripts/smoke-test.ps1`, `tests/`, `VISUAL_QA_REPORT.md` |
| **`vercel-operations`** | Preflight de deploy, higiene de env vars, Cron Jobs, diagnóstico de falhas e rollback | Preparar deploy, mexer em `.env.example` / `vercel.json` / `npm audit` | `vercel.json`, `.env.example`, `VERCEL_DEPLOYMENT.md`, `ENV_SETUP_GUIDE.md` |

### Design & UX
| Skill | Finalidade | Quando usar | Arquivos relevantes |
| :--- | :--- | :--- | :--- |
| **`premium-product-design`** | Direção de arte, crítica honesta e exploração de **3 direções visuais** antes de codar | Redesign completo, eliminar aparência de "template de IA" | `BRAND_IDENTITY.md`, `DESIGN_SYSTEM.md`, `DECISIONS.md`, `app/page.tsx` |
| **`frontend-design`** *(preservada)* | Implementação editorial em Next.js/React/Tailwind v4 após direção definida | Criar/refatorar páginas, seções e cards reutilizáveis | `app/`, `components/`, `components/products/ProductVisual.tsx` |
| **`design-system`** *(preservada)* | Tokens CSS, paleta, tipografia, primitivas, estados e contraste WCAG AA | Padronizar/auditar tokens e evitar drift de componentes | `app/globals.css`, `DESIGN_SYSTEM.md`, `components/ui/button.tsx` |
| **`responsive-design`** *(preservada)* | Layout mobile-first, breakpoints, tabelas, touch targets (`44px`) e `scroll-mt-*` | Corrigir/validar `320px`, `390px`, `768px`, `1023px` e `1440px` | `components/layout/SiteHeader.tsx`, `components/rankings/ComparisonTable.tsx`, `components/search/SearchForm.tsx` |
| **`ui-ux-audit`** *(preservada)* | Inspeção visual e UX (navegador real preferencial + fallback estático documentado) | Auditar páginas reais, navegação, acessibilidade e clareza | `VISUAL_QA_REPORT.md`, `app/`, `components/` |

### Conteúdo, SEO & Monetização
| Skill | Finalidade | Quando usar | Arquivos relevantes |
| :--- | :--- | :--- | :--- |
| **`content-experiences`** | Estruturas e regras de dados para **10 formatos** editoriais distintos | Criar novos formatos além de Ranking/Guia/Comparativo A vs B | `.agents/skills/content-experiences/references/formats.md`, `lib/validators/catalogo.ts`, `data/` |
| **`seo-editorial`** | Metadados, canonical, sitemap, robots, JSON-LD XSS-safe, clusters e anticanibalização | Criar/revisar páginas indexáveis, schema ou estratégia de links | `lib/seo/site.ts`, `lib/seo/jsonld.ts`, `app/sitemap.ts`, `app/robots.ts`, `SEO_STRATEGY.md` |
| **`conversion-design`** *(preservada)* | Clareza de escolha, cards, CTAs multilojas, transparência e separação AdSense | Otimizar rankings/cards e qualidade de cliques legítimos | `components/rankings/ProductRankingCard.tsx`, `components/affiliates/`, `data/lojas.ts` |
| **`affiliate-integrations`** | Provedores oficiais (ML/Shopee/Amazon/Magalu), allowlist HTTPS, CSV e falhas | Adicionar provedor, cadastrar ofertas, depurar APIs/links | `lib/affiliates.ts`, `lib/affiliates/providers/`, `lib/affiliates/csv-importer.ts`, `lib/integrations/` |
| **`adsense-monetization`** | Slots manuais, `ads.txt`, Consent Mode v2, CLS e conformidade Google AdSense | Adicionar/mover slot, auditar páginas sem anúncios, configurar IDs | `lib/ads/config.ts`, `components/ads/`, `app/ads.txt/route.ts`, `ADSENSE_READINESS.md` |

---

## 3. Exemplos de Acionamento e Fronteiras (Sem Sobreposição)

- **`project-context`**: *"Onde fica a lógica de resolução de links?"* / *"Faça onboarding antes de planejar."* → Apenas lê e resume; não edita código nem registra ADRs (isso é `project-continuity`).
- **`project-continuity`**: *"Retome da próxima tarefa."* / *"Registre essa decisão e encerre a sessão."* → Gerencia `PROJECT_STATE.md`, `DECISIONS.md` e `NEXT_STEPS.md`; não executa QA técnico sozinha.
- **`nextjs-architecture`**: *"Crie uma API admin protegida."* / *"Posso usar Server Action aqui?"* → Governa Next.js/Zod/segurança; delega deploy à `vercel-operations`.
- **`premium-product-design`**: *"O visual está genérico, proponha novas direções."* → Define **direção** antes do código; **não** implementa tokens/páginas diretamente (delega a `design-system` e `frontend-design`).
- **`design-system`**: *"Padronize os raios e contraste WCAG."* → Mantém **tokens e primitivas**; não faz direção de arte.
- **`frontend-design`**: *"Implemente a nova Home em React/Tailwind."* → **Constrói** a interface seguindo direção e tokens já aprovados.
- **`responsive-design`**: *"Ajuste a tabela no celular de 320px."* → Governa **geometria/breakpoints** e alvos de toque.
- **`ui-ux-audit`**: *"Inspecione as páginas no Chrome e liste falhas."* → **Audita**; problemas de direção visual vão para `premium-product-design` e gates finais para `quality-assurance`.
- **`quality-assurance`**: *"Rode todos os testes e o smoke test."* → Exige **evidência real** e nunca aprova visual só por build verde.
- **`content-experiences`**: *"Quero lançar páginas de alternativas a modelos populares."* → Define **formato, estrutura e extensão de schema**; delega schema.org/clusters à `seo-editorial`.
- **`seo-editorial`**: *"Cheque canibalização e JSON-LD deste guia."* → Governa indexação e dados estruturados; não altera design.
- **`conversion-design`**: *"Melhore a hierarquia dos botões multilojas."* → Governa **jornada e ética comercial**; não mexe em adaptadores/APIs (isso é `affiliate-integrations`).
- **`affiliate-integrations`**: *"Adicione um novo provedor em stand-by."* / *"Importe CSV de links."* → Governa **código de integração e allowlist**.
- **`adsense-monetization`**: *"Adicione um slot na listagem."* / *"Valide `/ads.txt`."* → Governa **blocos, políticas e Consent Mode**.
- **`vercel-operations`**: *"Prepare o checklist de deploy na Vercel."* / *"Como fazer rollback?"* → Governa **infra/env/cron/logs**, nunca faz deploy sem autorização.

---

## 4. Combinações Recomendadas para a Próxima Missão

| Etapa da próxima missão | Skills a carregar juntas |
| :--- | :--- |
| Retomada e checkpoint | `project-context` + `project-continuity` |
| Redesign premium completo | `premium-product-design` → (escolha ADR) → `design-system` + `frontend-design` + `responsive-design` + `conversion-design` |
| Ampliação de formatos de conteúdo | `content-experiences` + `seo-editorial` + `nextjs-architecture` |
| Otimização de integrações | `affiliate-integrations` + `vercel-operations` |
| Preparação para monetização e lançamento | `adsense-monetization` + `seo-editorial` + `quality-assurance` + `vercel-operations` |
