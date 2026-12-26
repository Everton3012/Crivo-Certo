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
- **Status**: Substituída por D-014
- **Contexto**: O usuário informou que o redesign anterior não atingiu a qualidade visual premium desejada.
- **Decisão**: Permitir que a Skill `premium-product-design` proponha **3 direções visuais genuinamente distintas** sem obrigação de preservar a paleta, tipografia ou composição atuais. A escolha final será registrada em novo ADR.
- **Consequências**: Liberdade criativa real para sair da aparência de template genérico antes de alterar código de UI.
- **Alternativas consideradas**: Ajustar apenas espaçamentos/cores atuais descartado por não resolver a direção de arte.

### D-014 — Direção Visual Aprovada (NS-002): Síntese *Caderno Técnico* + Descoberta + Comparação Objetiva
- **Data**: 2026-12-24
- **Status**: Substituída por D-017
- **Contexto**: Após análise das 3 propostas em `PREMIUM_DESIGN_DIRECTIONS.md`, o usuário aprovou a **Opção 4 (Síntese Recomendada)** para romper definitivamente com a aparência genérica de IA, excesso de cards aninhados e navegação em duas faixas congestionadas.
- **Decisão**:
  - **Base visual (Direção A — *Caderno Técnico*)**: tipografia **`Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`**, paleta **Papel Algodão `#F7F5F0`**, **Nanquim `#111111`**, **Pedra `#EDEAE2`**, **Filetes `#D6D1C7`** e **Vermelho-Lacre `#A63429`** como acento único; cantos vivos (`0–2px`), zero gradientes decorativos, zero sombras desnecessárias e abolição de cards aninhados.
  - **Elementos da Direção B**: descoberta por necessidade no Mega-Painel *Explorar* e na Home, organização editorial de capa assimétrica e distinção visual clara entre *matéria editorial* e *prancheta/objeto recomendável*.
  - **Elementos da Direção C**: comparações objetivas, toggle **"Mostrar somente diferenças"** em matrizes/comparativos e **escalas proporcionais factuais** derivadas exclusivamente de especificações oficiais dos fabricantes (nunca notas inventadas).
  - **Escopo da Onda 1**: novo design system, novo header de 1 faixa (`56px`) + Mega-Painel *Explorar* + Busca Overlay, nova Home, templates distintos para Top 10 e Top 5, nova Comparação A vs B e novo Guia de Compra. Formatos das Ondas 2 e 3 permanecem para etapas posteriores.
- **Consequências**: Substitui paleta/tipografia da Missão 4.0 (mantendo `D-007` modo claro único, rotas legadas, dados, links afiliados, AdSense e segurança intactos). Exige revalidação visual em navegador real (`320/390/768/1023/1440px`) assim que disponível.
- **Alternativas consideradas**: Direção A pura, Direção B pura e Direção C pura avaliadas em `PREMIUM_DESIGN_DIRECTIONS.md`.

### D-015 — Modelagem e Prefixos de Rota dos 6 Formatos Editoriais Complementares (NS-004 — Ondas 2 e 3)
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: Concluir o catálogo completo de 10 formatos editoriais previstos em `content-experiences` e `PREMIUM_DESIGN_DIRECTIONS.md` (além de Top 10, Top 5, Comparação A vs B e Guia de Compra) sem colidir com `app/[categoria]/page.tsx` e mantendo zero dados inventados.
- **Decisão**:
  - Estender `lib/validators/catalogo.ts` com seis schemas Zod v4 dedicados (`ComparacaoMultiplaSchema`, `SelecaoNecessidadeSchema`, `SelecaoOrcamentoSchema`, `AlternativasProdutoSchema`, `AnaliseIndividualSchema`, `SelecaoEditorialSchema`) e centralizar os registros versionados em `data/experiencias.ts`.
  - Adotar seis prefixos de rota estáticos na raiz, verificados contra os 8 slugs de `data/categorias.ts` (zero colisão) e garantidos em tempo de teste por `validarIntegridadeCatalogo()`:
    - `/comparar/[slug]` — Comparação Múltipla (3–5 modelos lado a lado)
    - `/para/[slug]` — Produtos por Necessidade (cenários de uso)
    - `/orcamento/[slug]` — Produtos por Orçamento / Patamares (*Entrada → Intermediário → Premium*, sem preços inventados)
    - `/alternativas/[slug]` — Alternativas a Produtos Populares (referência + tabela delta)
    - `/analises/[slug]` — Análise Individual Técnica (baseada explicitamente em especificações oficiais do fabricante, nunca teste físico)
    - `/selecoes/[slug]` — Seleções Editoriais e Sazonais (com `validadeEditorial` e `proximaRevisao` obrigatórias)
  - Todos os novos formatos seguem rigorosamente a direção `D-014` (*Caderno Técnico*), publicam apenas `status: "publicado"` em `app/sitemap.ts` e `SearchOverlay`, e nunca emitem `offers.price`, `review` ou `aggregateRating` em JSON-LD.
- **Consequências**: O Crivo Certo passa a operar os 10 formatos editoriais distintos, ampliando captura de cauda longa comercial e descoberta interna mantendo a arquitetura Git/Zod/SSG.
- **Alternativas consideradas**: Reutilizar `RankingSchema` para todos os formatos (descartado por violar diferenciação editorial e de UX em `content-experiences`).

### D-016 — Expansão Universal do Catálogo: Taxonomia Flexível, Níveis Contextuais e Atributos Dinâmicos
- **Data**: 2026-12-24
- **Status**: Aceita
- **Contexto**: O portal precisava evoluir de 8 categorias fixas para uma plataforma extensível de descoberta, comparação e recomendação capaz de atender múltiplos departamentos brasileiros (de tecnologia e casa a escritório, ferramentas, esporte, beleza, automotivo, pets, bebês, viagem, moda e hobbies) sem refatoração constante, sem gerar páginas vazias e sem inventar preços ou pontuações.
- **Decisão**:
  - Modelar taxonomia hierárquica flexível (`Departamento → Categoria → Subcategoria (opcional) → TipoProduto → Família (opcional) → Produto → Variantes (opcional) → Ofertas`) em `lib/validators/taxonomia.ts` e `data/taxonomia.ts`, com **13 departamentos** (`3` `ativo` + `10` `em_expansao` fora do sitemap até terem produtos verificados) e **14 `TipoProduto`** (`9` ativos + `5` blueprints prontos).
  - Substituir a ideia de escala única linear por **níveis contextuais configuráveis por `TipoProduto`** + **classificação multidimensional em 6 eixos ortogonais** (`data/classificacao-produtos.ts` cobrindo todos os 47 produtos reais com `criterioVerificavel` obrigatório, mantendo luxo ≠ nível técnico e custo-benefício ≠ preço mais baixo).
  - Criar motor de descoberta (`lib/discovery.ts`) com **atributos dinâmicos por tipo**, **zero filtros vazios**, **comparação inteligente contextual** (bloqueia comparações absurdas entre tipos incompatíveis) e rotas `/explorar` (`noindex, follow` quando filtrada por query params) + `/departamentos` + `/departamentos/[slug]` (SSG somente para `ativo`; 404 real para `em_expansao`).
  - Estender `db/schema.sql`, `lib/storage/types.ts`, `lib/affiliates/csv-importer.ts`, `/api/cron/check-catalog` e `/admin` (nova aba *Taxonomia & Expansão* + `POST /api/admin/taxonomy-blueprint` sem escrita em disco).
- **Consequências**: Preserva 100% das rotas legadas e dos 47 produtos reais, garante zero colisão com `[categoria]`, protege crawl budget contra explosão de facetas e prepara a arquitetura para escalar de 100 até 50.000+ produtos (com caminho claro para PostgreSQL na Fase P2).
- **Alternativas consideradas**: Criar centenas de categorias vazias no sitemap (descartado por thin content/SEO); formulário único com dezenas de colunas fixas (descartado por rigidez); filtros por preço fictício em R$ (descartado por violar tolerância zero a fabricação).

### D-017 — Rebranding Completo 5.0: Plataforma Popular, Amigável, Colorida e Universal (Substitui D-014)
- **Data**: 2026-12-25
- **Status**: Aceita (substitui formalmente `D-014` *Caderno Técnico* e expande `D-016`)
- **Contexto**: O proprietário rejeitou formalmente a direção *Caderno Técnico* (`D-014`) por parecer uma revista premium elitizada, monocromática, excessivamente séria e pouco intuitiva para o público geral brasileiro. O Crivo Certo precisa acolher consumidores de todas as idades, rendas e níveis de conhecimento com simplicidade, cor equilibrada e alcance multicategoria.
- **Decisão**:
  - **Nova identidade visual (WCAG AA)**: fundo `#F8FAFC`, cards brancos `#FFFFFF` com bordas suaves `#E2E8F0` e raios amigáveis (`rounded-2xl` / `rounded-xl` / chips `rounded-full`); texto `#1F2937` / `#475569`; papéis semânticos com **Azul `#2563EB`** (ação primária e identidade), **Verde `#16A34A` / `#15803D`** (positivo, prós e conferência), **Amarelo `#FACC15`** com texto escuro (selo `#1` e destaque acolhedor) e **Coral `#F97360` / `#C2410C`** (acento de necessidade e descoberta).
  - **Nova tipografia amigável**: **`Plus Jakarta Sans`** (títulos e destaque) + **`Nunito Sans`** (corpo e interface) via `next/font/google`, eliminando `Newsreader`, `IBM Plex Sans` e `IBM Plex Mono` da interface pública.
  - **Nova navegação simples e intuitiva**: barra de busca **sempre visível no header** (desktop, tablet e mobile, com sugestões instantâneas por intenção), seletor limpo de **Departamentos** (sem mega-menus confusos) e 4 links diretos (`Explorar`, `Rankings`, `Comparar`, `Guias`).
  - **Taxonomia consolidada em 18 departamentos (cobrindo os 50 domínios candidatos sem duplicação)** e ampliação da classificação multidimensional com **`intensidadeUso`** (`ocasional` / `frequente` / `intensivo` / `profissional`) + novos blueprints de tipos (Roupas, Móveis/Colchões, Bicicletas, Pets, Bebês, Casa Inteligente) + novos formatos de descoberta (Top 3, Kits, Presentes, Ambientes/Atividades) sem inventar produtos, preços ou avaliações.
  - **Preservação técnica**: mantidas 100% das rotas legadas, 47 produtos reais, links afiliados (`data/links-afiliados.ts`), regras AdSense/LGPD, SEO anti-páginas vazias (`em_expansao` → 404, `/explorar` filtrado → `noindex, follow`) e segurança fail-closed.
- **Consequências**: Substitui integralmente o design system, logotipo, header, footer, Home e todos os templates públicos para a nova linguagem popular e acessível; requer revalidação visual em navegador real (`320/390/768/1023/1440px`).
- **Alternativas consideradas**: Apenas ajustar cores sobre o layout de jornal `D-014` (descartado por não resolver linguagem visual, navegação nem proximidade com o público geral).

### D-018 — Automação Oficial Multilojas de Links de Afiliados (Amazon, Magalu, Shopee e Lote ML)
- **Data**: 2026-12-25
- **Status**: Aceita
- **Contexto**: O proprietário solicitou automatizar ao máximo os links de afiliados (Mercado Livre, Amazon, Shopee e Magalu) para evitar cadastrar dezenas de URLs manualmente, respeitando estritamente as regras oficiais de cada programa (sem scraping, sem APIs privadas, sem cloaking e sem parâmetros inventados).
- **Decisão**:
  - **Amazon Brasil (`lib/affiliates/providers/amazon.ts`)**: `buildOfficialSearchUrl` anexa `?tag=` automaticamente a partir de `AMAZON_ASSOCIATE_TAG` / `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` com acesso estático a `process.env.NEXT_PUBLIC_*` para funcionar tanto em SSG/SSR quanto em Client Components (`/explorar`); adicionada a frase obrigatória do Programa de Associados Amazon Brasil em `app/divulgacao-de-afiliados/page.tsx`.
  - **Magazine Luiza — Parceiro Magalu / Magazine Você (`lib/affiliates/providers/magalu.ts`, `data/lojas.ts`, `data/produtos.ts`)**: configurar `NEXT_PUBLIC_MAGALU_STORE_SLUG` ativa automaticamente a loja (`ativo: true`), anexa a oferta `magalu` a todos os 47 produtos e gera buscas/links oficiais na vitrine `https://www.magazinevoce.com.br/<slug>/busca/...` (incluindo allowlist `maga.lu`).
  - **Shopee Brasil (`scripts/affiliates-sync-shopee.ts`)**: script CLI oficial (`npm run affiliates:sync-shopee`, com `--dry-run` e `--limit=N`) que consulta a GraphQL Open API oficial (`productOfferV2` + `generateShortLink` com assinatura SHA-256) e atualiza `data/links-afiliados.ts`.
  - **Mercado Livre (`lib/affiliates/batch-workflow.ts`, `scripts/affiliates-ml-export.ts`, `scripts/affiliates-ml-import.ts`, `app/api/admin/providers/batch-ml/route.ts`)**: como o Mercado Livre não oferece API pública de geração de links de afiliado, foi criado fluxo oficial em lote (exportação em blocos de até 25 URLs para o Link Builder oficial + importação validada com allowlist e atualização segura de `data/links-afiliados.ts`, via CLI ou `/admin`).
- **Consequências**: Amazon e Magalu ficam 100% automáticos com 3 linhas de `.env` (local/Vercel); Shopee fica 100% automático com 1 comando após aprovação de Open API; Mercado Livre reduz o trabalho manual para 2 lotes de colagem no Link Builder oficial; zero credenciais ou arquivos temporários (`data/ml-lote-*`, `data/ml-links-gerados.txt`) vão para o Git.
- **Alternativas consideradas**: Scraping de sessões autenticadas do Mercado Livre ou parâmetros não documentados (rejeitado por violar termos oficiais e segurança).

### D-019 — Rebranding Dark-First "Revista Noturna" (Modo Escuro Padrão + Alternador Modo Claro — Substitui Visual D-017)
- **Data**: 2026-12-25
- **Status**: Aceita (aprovada pelo proprietário: Direção C — *Revista Noturna*, mantendo o nome **Crivo Certo**)
- **Contexto**: O proprietário solicitou adicionar **Modo Escuro como padrão** e pesquisar sites similares (RTINGS, The Verge, Versus.com, NanoReview, PCPartPicker, Canaltech, Tecnoblog, Adrenaline, Escolha Segura, Promobit/Pelando, Buscapé/Zoom) para um rebranding autoral que supere o visual azul claro genérico de `D-017`, preservando o nome **Crivo Certo** (já cadastrado em Amazon `crivocerto06-20`, Magalu `magazinecrivocerto`, Mercado Livre `CrivoCerto` e GitHub).
- **Decisão**:
  - **Modo Escuro como padrão (zero FOUC)**: `<html class="dark" suppressHydrationWarning>` + script inline mínimo síncrono no `<head>` lendo `localStorage("crivo-theme")` (`"dark"` padrão, `"light"` quando escolhido) + botão acessível `ThemeToggle` (`Sol`/`Lua`) no `SiteHeader`.
  - **Paleta Dark-First "Revista Noturna" (WCAG AA+)**:
    - Dark (padrão): Canvas Carvão Quente `#111113`, Superfície sutil `#16161A`, Card `#19191D`, Elevado `#232329`, Borda hairline `#2E2E36`, Texto `#F4F4F5` / `#A1A1AA`, Assinatura **Coral Brasa `#FF6B4A`** (botão primário com texto `#111113` ~6,9:1), Positivo Menta `#4ADE80`, Destaque `#1` Dourado `#FBBF24`, Atenção Laranja `#FB923C`.
    - Light (toggle): Canvas Papel Quente `#FAF9F7`, Superfície `#F2EFEA`, Card `#FFFFFF`, Borda `#E4E1DA`, Texto `#18181B` / `#52525B`, Coral Brasa Light `#D9482B` (com texto branco `#FFFFFF` ~4,85:1).
  - **Tipografia editorial contemporânea**: **`Space Grotesk`** (títulos), **`DM Sans`** (corpo) e **`JetBrains Mono`** (dados técnicos, posições e `tabular-nums`) via `next/font/google`.
  - **Migração completa para tokens semânticos**: `@custom-variant dark (&:where(.dark, .dark *));` e variáveis CSS semânticas em `app/globals.css` aplicadas em 100% de `app/` e `components/`, novo emblema geométrico em Coral Brasa (`BrandLogo`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `manifest.ts`) e `ProductVisual` preparado para fundo escuro.
  - **Preservação integral**: mantidos 46/47 links `meli.la`, automação Amazon/Magalu, Shopee em stand-by (`ativo: false`), taxonomia universal de 18 departamentos, 10 formatos editoriais, SEO/JSON-LD, LGPD, AdSense separado e segurança fail-closed.
- **Consequências**: Elimina a aparência de template azul claro genérico, entrega identidade noturna autoral com alternância fluida para modo claro e exige revalidação visual multi-viewport em ambos os temas.
- **Alternativas consideradas**: Direção A (*Noite de Garimpo* — Grafite + Âmbar) e Direção B (*Estúdio Carbono* — Obsidiana + Ciano); preteridas pela maior originalidade editorial e versatilidade multicategoria da Direção C.

### D-020 — Missão Master 6.0: Escala para 500 Produtos, 54 Guias, 129 Rankings e Migração da Etiqueta ML para `crivocerto`
- **Data**: 2026-12-26
- **Status**: Aceita
- **Contexto**: Após a Expansão Universal v2 (211 produtos, 64 rankings, 8 guias), o proprietário solicitou escalar o catálogo para ~500 produtos reais verificáveis, garantir no mínimo 9 guias e 9 listas por tema ativo, revisar/migrar os links do Mercado Livre após alteração da etiqueta de afiliado e preparar o portal para lançamento comercial sem fabricação de dados.
- **Decisão**:
  - **6 Temas Editoriais Ativos canônicos (`lib/editorial-themes.ts`)**: agrupam os 18 departamentos / 23 categorias em 6 temas para navegação progressiva (`/guias` agrupado por tema com links-âncora) e verificação automatizada de cobertura mínima (`>= 9` guias e `>= 9` listas distintas por tema em `tests/taxonomia.test.ts`).
  - **Expansão modular disjunta (`v3`)**: criados 6 pares disjuntos (`data/produtos-v3-*.ts` + `data/classificacao-v3-*.ts`, `+289` produtos → **500/500**), 6 novos `TipoProduto` (`57 → 63`) e 20 novas subcategorias (`7 → 27`), 2 arquivos de guias (`+46` → **54/54**, 9 por tema) e 2 arquivos de rankings (`+65` → **129 publicados**, `100%` dos 500 produtos cobertos, `168` listas/experiências totais).
  - **Migração oficial Mercado Livre (`crivocerto`)**: confirmada no Link Builder oficial a etiqueta ativa **`crivocerto`** (`matt_word=crivocerto&matt_tool=83019503`), substituídos **46/46** links antigos sem remoção prévia e adicionados **+75** novos links pendentes (`121/500` ativos). Adicionado modo `--all` em `scripts/affiliates-ml-export.ts` (`gerarLoteMigracaoLoja` em `lib/affiliates/batch-workflow.ts`) para migrações futuras seguras.
  - **Honestidade e segurança mantidas**: zero preços, descontos, estrelas, reviews ou testes físicos inventados; atributos não publicados oficialmente foram omitidos; Shopee mantida em stand-by (`ativo: false`); AdSense e `/admin`/Cron mantidos fail-closed.
- **Consequências**: Catálogo saltou de `211 → 500` produtos e de `193 → 304` páginas estáticas/SSG (`283` URLs no sitemap) mantendo `tsc EXIT 0`, `lint EXIT 0`, `npm test 57/57`, `npm audit --omit=dev: 0 vulnerabilities` e `smoke-test.ps1 FAILURES COUNT: 0`. Os `379` links pendentes do ML permanecem prontos em `data/ml-lote-pendentes.txt` (16 blocos).
- **Alternativas consideradas**: Repetir listas trocando apenas títulos ou preencher campos desconhecidos com zeros/estimativas (descartado por violar política anti-fabricação e qualidade editorial).

### D-021 — Master 9.0: Motor Publicitário com Exclusividade Mútua (Adsterra + AdSense), LGPD Estrito, Bing e IndexNow
- **Data**: 2026-12-26
- **Status**: Aceita
- **Contexto**: O portal concluiu catálogo (500 produtos), guias (54), rankings (129), rebranding (`D-019`) e conversão massiva do Mercado Livre (`499/500` sob `crivocerto`), restando apenas preparar monetização display independente do AdSense (para o Dia 1) e maximizar descoberta/indexação nos buscadores sem refazer conteúdo.
- **Decisão**:
  - **Alternativa primária de display: Adsterra (Display & Native apenas)**: criada camada unificada [`lib/ads/engine.ts`](file:///c:/repositorios/afiliado-ml/lib/ads/engine.ts) com **exclusividade mútua estrita** (`"none" | "adsterra" | "adsense"`), allowlist HTTPS e bloqueio explícito de popunders, redirects, social bar/pop-ups e push ads. **Monetag** foi avaliada e descartada no lançamento devido ao conflito de MultiTag/popunder/SmartLink com links de afiliados e UX.
  - **Posicionamento conservador (`NEXT_PUBLIC_AD_DENSITY=launch`)**: Home (`1`), Categoria (`1`), Ranking (`1` após comparativo), Guias/artigos (`1–2`); zero anúncios em páginas institucionais, `/admin`, `/buscar`, `404` e `error`.
  - **Consentimento LGPD real**: extraído [`lib/privacy/consent.ts`](file:///c:/repositorios/afiliado-ml/lib/privacy/consent.ts); `AdSenseScript` e `AdSlot` (Adsterra e AdSense) só carregam scripts quando `preferences.advertising === true`.
  - **`/ads.txt` extensível e seguro**: `parseExtraAdsTxtLines()` em `lib/ads/config.ts` valida linhas extras contra sintaxe IAB e deduplica (zero IDs inventados).
  - **SEO & Indexação multi-buscador**: verificação **Bing Webmaster** (`NEXT_PUBLIC_BING_SITE_VERIFICATION` → `msvalidate.01`), protocolo oficial **IndexNow** (`lib/seo/indexnow.ts`, `/indexnow-key.txt`, `/api/admin/indexnow`, `npm run seo:indexnow`), `lastmod` real em `app/sitemap.ts` e headers adicionais (`X-DNS-Prefetch-Control`, `Cross-Origin-Opener-Policy`).
- **Consequências**: Portal pronto para monetizar display no Dia 1 via Adsterra (assim que domínio/códigos forem aprovados) e migrar para AdSense via variáveis de ambiente sem tocar páginas. `npm test` subiu para `64/64` (15 suítes) e `npm run build` para `305/305` páginas SSG (`888` JSON-LD com `0` erros e `0` preços/ratings falsos).
- **Alternativas consideradas**: Ativar MultiTag da Monetag ou rodar AdSense + Adsterra simultaneamente no mesmo espaço (rejeitados por risco de UX, CLS, conflito de políticas e queda de conversão em afiliados).
