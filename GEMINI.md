# GEMINI.md — Instruções Operacionais para Gemini e Antigravity

> Consulte sempre **`AGENTS.md`** na raiz como referência central da arquitetura, convenções e regras comerciais do projeto **Crivo Certo (ex-Afiliados ML)**.

## Skills e Continuidade

- O Antigravity descobre automaticamente as **15 Skills** em `.agents/skills/*/SKILL.md` (índice e fronteiras em `SKILLS_CATALOG.md`). Carregue **apenas** as Skills relevantes à tarefa atual.
- **Ordem obrigatória de sessão** (ver `project-context` e `project-continuity`):
  1. Ler `AGENTS.md`, `PROJECT_STATE.md` e `NEXT_STEPS.md` (e checar `DECISIONS.md` se aplicável).
  2. Ler somente as Skills pertinentes ao pedido.
  3. Confirmar o estado real do repositório (`git status --short`, arquivos alvo, `package.json`).
  4. Executar incrementalmente e validar com evidências reais (`quality-assurance`).
  5. Ao encerrar, atualizar `PROJECT_STATE.md`, `NEXT_STEPS.md` e `DECISIONS.md`.

## Como Trabalhar Neste Repositório

1. **Audite antes de alterar**: verifique os arquivos existentes (`app/`, `components/`, `data/`, `lib/`, `tests/`), o `package.json` e o estado do Git. Não recrie recursos que já funcionam.
2. **Consulte a documentação local do Next.js 16.5.3**: antes de alterar APIs do framework (`proxy.ts`, `generateMetadata`, `sitemap.ts`, `robots.ts`, Route Handlers, `next/image`, `next/script`), leia o guia correspondente em `node_modules/next/dist/docs/`.
3. **Preserve a arquitetura**:
   - Não existe diretório `src/`.
   - Use Server Components por padrão e `"use client"` apenas quando necessário.
   - Sempre use `await params` e `await searchParams` em rotas/metadados Next.js 16.
   - Mantenha compatibilidade com `/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio` e exports de `data/paginas.ts` e `lib/services/mercadolivre.ts`.
4. **Trabalhe de forma incremental**: faça mudanças coesas, pequenas e fáceis de validar. Evite atualizar versões principais de dependências sem avaliar riscos.

## Priorização Comercial e Monetização

- **Foco exclusivo**: tráfego orgânico (SEO), conversão via links de afiliados (Mercado Livre, Shopee, Amazon, Magalu) e receita de exibição via **Google AdSense**.
- **Nunca** adicione recursos de campanhas pagas do Google Ads, orçamentos ou lances.
- Ao adicionar conteúdo ou páginas:
  - Priorize intenção de compra comercial (ex.: "melhor...", "custo-benefício", comparativos, guias de escolha).
  - Organize em clusters com links internos bidirecionais (Categoria ↔ Ranking ↔ Guia ↔ Comparativo).
  - Use apenas dados e especificações verificáveis de fabricantes — nunca invente preços, descontos, estoque, estrelas, reviews ou testes físicos.
  - Adicione produtos em `data/produtos.ts` e associe via `data/rankings.ts` com `status: "rascunho"` até revisão, ou `"publicado"` quando completo.

## Checklist de SEO e AdSense em Qualquer Alteração

- Título único, meta description, canonical e Open Graph presentes.
- Dados estruturados JSON-LD via `serializeJsonLd()` sem preços/avaliações fictícias.
- Links de afiliados validados pela allowlist (`lib/affiliates.ts`) com `rel="noopener noreferrer nofollow sponsored"`.
- Nenhum ID de AdSense, GA4 ou link de afiliado inventado.
- Slots AdSense retornam `null` em produção quando não configurados e não aparecem em páginas institucionais, `/admin`, `/buscar`, `404` ou `error`.
- Nenhum armazenamento em filesystem local para persistência em produção (compatibilidade Vercel).

## Validação Obrigatória

Execute antes de finalizar:
```powershell
npx tsc --noEmit
npm run lint
npm test
npm run build
```

No Windows PowerShell 5.1, não use `&&` nem utilitários POSIX (`head`, `grep`, `rm -rf`). Use `;` e cheque `$LASTEXITCODE`.

## Documentação e Continuidade

- Documente somente o que foi realmente implementado e validado.
- Diferencie claramente: *Implementado*, *Testado*, *Pronto para deploy*, *Pendente de configuração* e *Pendente de aprovação externa*.
- Atualize `PROJECT_STATE.md`, `NEXT_STEPS.md`, `DECISIONS.md`, `PROJECT_ROADMAP.md`, `ADSENSE_READINESS.md`, `VERCEL_DEPLOYMENT.md`, `AFFILIATE_AUTOMATION.md`, `API_INTEGRATIONS.md`, `BRAND_IDENTITY.md`, `REDESIGN_REPORT.md`, `VISUAL_QA_REPORT.md`, `ENV_SETUP_GUIDE.md`, `FINAL_PROJECT_REPORT.md` e os relatórios da Missão 6.0 (`LAUNCH_EXECUTION_TRACKER.md`, `CATALOG_EXPANSION_REPORT.md`, `AFFILIATE_LINK_MIGRATION.md`, `CONTENT_EXPANSION_REPORT.md`, `LAUNCH_READINESS_REPORT.md`) sempre que o status real mudar.
- Não execute deploy real na Vercel nem `git push` sem autorização explícita do usuário.
