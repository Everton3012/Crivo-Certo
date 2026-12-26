# CATALOG_EXPANSION.md — Guia de Expansão do Catálogo (100 → 50.000+ Produtos)

> **Última atualização**: `2026-12-26` · **Estado atual**: **18/18 departamentos ativos**, **23 categorias**, **57 tipos de produto**, **211 produtos reais**, **64 rankings publicados** (mín. 3 por departamento) e **47 listas especiais/guias/comparativos** (**111 listas publicadas**) · **Arquitetura**: [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts) · [`data/taxonomia-expansao.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia-expansao.ts) · [`db/schema.sql`](file:///c:/repositorios/afiliado-ml/db/schema.sql) · [`lib/storage/types.ts`](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts)

---

## 1. Fluxo Seguro para Adicionar Mais Produtos ou Novos Tipos de Produto

Todos os **18 departamentos** já estão ativos e publicados sem páginas vazias. Para ampliar ainda mais o catálogo sem refatorar código:

1. **Usar ou gerar o schema do tipo**: reutilize um dos **57 `TipoProduto` ativos** ou gere um novo blueprint validado no painel `/admin` → aba *Taxonomia & Expansão* (`POST /api/admin/taxonomy-blueprint`).
2. **Cadastrar produtos reais com ficha oficial**: adicione os produtos nos módulos de `data/produtos*.ts` e classifique-os nas 7 dimensões (incluindo `intensidadeUso` e `atributosEstruturados`) em `data/classificacao*.ts`.
3. **Configurar links de afiliados**: cadastre a chave em `data/links-afiliados.ts` e rode `npm run affiliates:ml-export` / `npm run affiliates:ml-import` (Amazon e Magalu são automáticas via variáveis de ambiente).
4. **Criar conteúdo editorial revisado**: publique ranking (`data/rankings*.ts`), guia (`data/guias.ts`), comparativo (`data/comparativos.ts`) ou lista especial (`data/experiencias*.ts`).
5. **Validar gates obrigatórios**: execute `npx tsc --noEmit`, `npm run lint`, `npm test` e `npm run build` — páginas estáticas e `sitemap.xml` são atualizados automaticamente.

---

## 2. Escalabilidade para Banco de Dados (Fase P2)

- **MVP atual (até centenas de produtos)**: módulos TypeScript em `data/` versionados no Git + SSG/ISR na Vercel (custo zero, latência mínima, sem disco efêmero).
- **Migração futura (milhares de produtos)**: [`db/schema.sql`](file:///c:/repositorios/afiliado-ml/db/schema.sql) já contempla `departamentos`, `categorias`, `subcategorias`, `tipos_produto`, `familias_produto`, `niveis_produto`, `definicoes_atributo`, `produtos` (com `intensidade_uso`, `faixa_mercado`, `nivel_tecnico`, `posicionamento`, `atributos_estruturados JSONB`), `variantes_produto`, `atributos_produto`, `ofertas_afiliados`, `jornadas_necessidade` e índices GIN/compostos; a interface [`CatalogRepository`](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts) abstrai a troca para Supabase/Neon PostgreSQL sem quebrar componentes React.
