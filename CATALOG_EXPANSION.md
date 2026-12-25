# CATALOG_EXPANSION.md — Guia de Expansão do Catálogo (100 → 50.000+ Produtos)

> **Última atualização**: `2026-12-25` · **Arquitetura**: [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts) · [`db/schema.sql`](file:///c:/repositorios/afiliado-ml/db/schema.sql) · [`lib/storage/types.ts`](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts)

---

## 1. Fluxo Seguro para Ativar um Novo Departamento ou Tipo de Produto

Os **15 departamentos `em_expansao`** e **11 `TipoProduto` blueprints** já estão modelados na aplicação e prontos para crescer sem refatoração de código:

1. **Gerar ou usar o schema do tipo**: use um dos 11 tipos já prontos (ex.: `colchao`, `bicicleta`, `acessorio-pet`, `cadeirinha-bebe`, `camera-seguranca-smart`, `cadeira-ergonomica`, `furadeira-parafusadeira`) ou gere um novo blueprint validado no painel `/admin` → aba *Taxonomia & Expansão* (`POST /api/admin/taxonomy-blueprint`).
2. **Cadastrar produtos reais com ficha oficial**: adicione os produtos em `data/produtos.ts` e classifique-os nas 7 dimensões (incluindo `intensidadeUso` e `atributosEstruturados`) em `data/classificacao-produtos.ts`.
3. **Configurar links de afiliados**: cadastre as URLs oficiais em `data/links-afiliados.ts` ou importe via CSV (suporta colunas opcionais `departamentoSlug`, `tipoProdutoSlug`, `nivelContextualSlug` sem auto-publicação).
4. **Criar conteúdo editorial revisado**: publique ranking, guia ou seleção por necessidade antes de promover `status` de `"em_expansao"` para `"ativo"` em `data/taxonomia.ts`.
5. **Validar gates obrigatórios**: execute `npx tsc --noEmit`, `npm run lint`, `npm test` e `npm run build` — a página `/departamentos/[slug]` e o `sitemap.xml` são atualizados automaticamente.

---

## 2. Escalabilidade para Banco de Dados (Fase P2)

- **MVP atual (até centenas de produtos)**: módulos TypeScript em `data/` versionados no Git + SSG/ISR na Vercel (custo zero, latência mínima, sem disco efêmero).
- **Migração futura (milhares de produtos)**: [`db/schema.sql`](file:///c:/repositorios/afiliado-ml/db/schema.sql) já contempla `departamentos`, `categorias`, `subcategorias`, `tipos_produto`, `familias_produto`, `niveis_produto`, `definicoes_atributo`, `produtos` (com `intensidade_uso`, `faixa_mercado`, `nivel_tecnico`, `posicionamento`, `atributos_estruturados JSONB`), `variantes_produto`, `atributos_produto`, `ofertas_afiliados`, `jornadas_necessidade` e índices GIN/compostos; a interface [`CatalogRepository`](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts) abstrai a troca para Supabase/Neon PostgreSQL sem quebrar componentes React.
