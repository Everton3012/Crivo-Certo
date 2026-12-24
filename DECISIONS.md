# DECISIONS.md — Registro de Decisões Arquiteturais (ADRs)

> Histórico versionado de decisões importantes do **Crivo Certo**.  
> **Regra**: não apague ADRs antigos. Quando uma decisão mudar, marque o ADR anterior como `Substituída por D-###` e adicione um novo registro.

---

### D-001 — Modelo C híbrido (Rankings + Comparativos + Guias)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Escolher entre portal puramente editorial (Modelo A), comparador de preços em tempo real (Modelo B) ou portal híbrido (Modelo C).
- **Decisão**: Adotar o **Modelo C** — rankings curados, comparativos e guias editoriais baseados em especificações oficiais dos fabricantes.
- **Consequências**: Ótima aderência a SEO comercial e AdSense sem depender de feeds de preço contínuos ou scraping. Exige transparência explícita sobre preços dinâmicos definidos por cada loja.
- **Alternativas consideradas**: Modelo B descartado no MVP porque Mercado Livre não tem API pública de afiliados e Amazon Creators API exige elegibilidade prévia (10 vendas/30 dias).

### D-002 — Persistência em `data/*.ts` + Zod + Git (sem banco ativo no MVP)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: A hospedagem alvo (Vercel) possui filesystem serverless efêmero/somente leitura, e o MVP precisa de custo zero e publicação rápida.
- **Decisão**: Manter catálogo e conteúdo em módulos TypeScript em `data/`, validados por Zod (`lib/validators/catalogo.ts`) e versionados via Git. Preparar blueprint PostgreSQL futuro em `db/schema.sql` e contrato em `lib/storage/types.ts`.
- **Consequências**: Build SSG rápido, custo zero de DB e rollback via Git; porém exige commit/redeploy para editar conteúdo e não suporta múltiplos editores simultâneos no painel web.
- **Alternativas consideradas**: Supabase/Neon PostgreSQL adiados para P2 até haver volume ou múltiplos editores.

### D-003 — Monetização exclusiva via Afiliados + Google AdSense (híbrido)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Definir fontes de receita compatíveis com foco orgânico.
- **Decisão**: Monetizar apenas com programas de afiliados autorizados e **Google AdSense** (estratégia híbrida: blocos manuais responsivos no conteúdo, In-Page Auto Ads desligado, Âncora/Vinheta opcionais após aprovação). Proibição explícita de campanhas pagas do Google Ads.
- **Consequências**: Reduz risco de cliques acidentais e protege CLS; exige aprovação externa do Google antes de exibir anúncios reais.
- **Alternativas consideradas**: Auto Ads completo dentro da página descartado por inserir blocos próximos demais de CTAs de afiliados.

### D-004 — Adaptadores por provedor, zero scraping e fallback transparente
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Mercado Livre, Shopee, Amazon e Magalu possuem capacidades oficiais muito distintas.
- **Decisão**: Adotar adaptadores independentes (`AffiliateProvider` em `lib/affiliates/providers/`), validação estrita de allowlist HTTPS (`validarUrlLoja`), zero scraping e fallback transparente para busca oficial na loja (`construirUrlBuscaOficial`) quando `urlAfiliado` não existir.
- **Consequências**: Conformidade com termos dos parceiros e páginas sempre funcionais mesmo sem credenciais de API.
- **Alternativas consideradas**: Forçar API unificada com scraping descartado por violação de termos e fragilidade técnica.

### D-005 — `/admin` e Cron em modo fail-closed (sem escrita em disco)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Evitar exposição acidental de rotas administrativas ou de automação sem credenciais configuradas.
- **Decisão**: `/admin` e `/api/admin/*` usam sessão HMAC-SHA256 com `timingSafeEqual` e retornam HTTP `503` sem `ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET`; `/api/cron/check-catalog` exige `CRON_SECRET` (≥16 chars, `503`/`401`). O painel audita, valida e gera rascunhos/JSON sem gravar no disco local.
- **Consequências**: Segurança por padrão em ambientes novos; exige configurar segredos na Vercel antes de usar `/admin` ou Cron.
- **Alternativas consideradas**: Senha padrão embutida ou persistência em arquivo local descartadas por risco de segurança e incompatibilidade serverless.

### D-006 — Nova marca configurável **Crivo Certo** e preservação de compatibilidade
- **Data**: 2026-12-24
- **Status**: Revisável (pendente verificação oficial INPI e Registro.br)
- **Contexto**: O nome temporário *Afiliados ML* prendia a marca ao Mercado Livre e soava promocional. `Veredito Certo` foi rejeitado por conflito direto com `vereditocerto.com.br`.
- **Decisão**: Centralizar a marca em `lib/brand.ts` com padrão `Crivo Certo` sobrescrevível por `NEXT_PUBLIC_SITE_NAME`, mantendo diretório `afiliado-ml`, `package.json`, rotas legadas e chave de consentimento `afiliados_ml_consent_v1` para não invalidar escolhas de visitantes existentes.
- **Consequências**: Troca futura de marca (ex.: caso haja colisão no INPI) pode ser feita sem reescrever componentes.
- **Alternativas consideradas**: Renomear pasta/chaves de storage agora descartado por risco de regressão sem ganho imediato.

### D-007 — Modo claro único (bloco `.dark` removido)
- **Data**: 2026-12-24
- **Status**: Revisável (no próximo redesign `NS-002`)
- **Contexto**: O CSS mantinha variáveis `.dark` órfãs enquanto os componentes fixavam fundos claros (`bg-white`), gerando tokens contraditórios.
- **Decisão**: Remover o bloco `.dark` e as variantes `dark:` não usadas em `components/ui/button.tsx`, declarando `color-scheme: light`.
- **Consequências**: Elimina código morto e inconsistência de tokens; se um modo escuro for desejado no futuro, deverá ser projetado ponta a ponta com tokens semânticos.
- **Alternativas consideradas**: Manter `.dark` morto descartado por violar disciplina do `design-system`.

### D-008 — `proxy.ts` na raiz para `X-Robots-Tag: noindex, nofollow`
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: No Next.js 16, `middleware.ts` foi substituído por `proxy.ts`.
- **Decisão**: Usar `proxy.ts` na raiz para aplicar `X-Robots-Tag: noindex, nofollow` em `/admin` e `/api`.
- **Consequências**: Alinhado à documentação local do Next.js `16.2.4`; impede indexação acidental de rotas privadas e APIs.
- **Alternativas consideradas**: `middleware.ts` descartado por convenção depreciada na versão instalada.

### D-009 — Mutações administrativas via Route Handlers (sem Server Actions)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Todas as operações do `/admin` já funcionam via Route Handlers JSON em `app/api/admin/*` protegidos por `isAdminAuthenticated()`.
- **Decisão**: Padronizar mutações administrativas em Route Handlers autenticados e **não** introduzir Server Actions (`"use server"`) sem novo ADR.
- **Consequências**: Contratos HTTP explícitos, fáceis de testar e auditar com Zod e `proxy.ts`.
- **Alternativas consideradas**: Misturar Server Actions e Route Handlers aumentaria a superfície de padrões sem ganho real.

### D-010 — Fonte única das Skills em `.agents/skills/`
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: O Antigravity descobre Skills automaticamente em `.agents/skills/*/SKILL.md`; agentes Claude podem lê-las por caminho quando instruídos em `CLAUDE.md`.
- **Decisão**: Manter **uma única fonte** em `.agents/skills/` e **não** duplicar cópias em `.claude/skills/`. `CLAUDE.md` referencia os caminhos diretamente.
- **Consequências**: Zero divergência entre versões de Skills; agentes que não descobrem `.agents/skills/` automaticamente seguem o índice em `SKILLS_CATALOG.md`.
- **Alternativas consideradas**: Duplicar em `.claude/skills/` descartado por risco imediato de dessincronização.

### D-011 — Continuidade via `PROJECT_STATE.md`, `DECISIONS.md` e `NEXT_STEPS.md`
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Evitar perda de contexto, retrabalho e afirmações sem evidência entre sessões e modelos diferentes.
- **Decisão**: Adotar os 3 arquivos versionados na raiz, governados pela Skill `project-continuity`, com regra explícita de que **não substituem o código nem os testes**.
- **Consequências**: Handoff estruturado e histórico rastreável; exige atualização disciplinada no encerramento de cada sessão.
- **Alternativas consideradas**: Embutir status temporário dentro dos `SKILL.md` descartado para manter as Skills perenes e limpas.

### D-012 — Ajuste mínimo nas 5 Skills existentes (marca + delegação)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: As 5 Skills pré-existentes (`frontend-design`, `ui-ux-audit`, `responsive-design`, `conversion-design`, `design-system`) citavam *Afiliados ML* nas descrições/títulos e não apontavam para `premium-product-design` nem `quality-assurance`.
- **Decisão**: Atualizar apenas a marca para **Crivo Certo** no título `#` e na `description` (preservando `name` e regras) e adicionar linhas curtas de delegação em `frontend-design`, `design-system` e `ui-ux-audit`.
- **Consequências**: Melhora precisão de acionamento automático e evita conflito entre direção de arte, implementação e QA sem reescrever Skills que já funcionam.
- **Alternativas consideradas**: Não atualizar deixaria referências antigas de marca e lacunas de delegação.

### D-013 — Próximo redesign não está preso à paleta/tipografia da Missão 4.0
- **Data**: 2026-12-24
- **Status**: Revisável (aguarda exploração em `NS-002`)
- **Contexto**: O usuário informou que o redesign anterior não atingiu a qualidade visual premium desejada.
- **Decisão**: Permitir que a Skill `premium-product-design` proponha **3 direções visuais genuinamente distintas** sem obrigação de preservar a paleta, tipografia ou composição atuais. A escolha final será registrada em novo ADR.
- **Consequências**: Liberdade criativa real para sair da aparência de template genérico antes de alterar código de UI.
- **Alternativas consideradas**: Ajustar apenas espaçamentos/cores atuais descartado por não resolver a direção de arte.
