import { z } from "zod"

export const StatusTaxonomiaSchema = z.enum([
  "ativo",
  "em_expansao",
  "arquivado",
])
export type StatusTaxonomia = z.infer<typeof StatusTaxonomiaSchema>

export const TipoAtributoSchema = z.enum([
  "numero",
  "enum",
  "booleano",
  "texto",
])
export type TipoAtributo = z.infer<typeof TipoAtributoSchema>

export const DefinicaoAtributoSchema = z.object({
  codigo: z.string().regex(/^[a-z0-9_]+$/),
  rotulo: z.string().min(2),
  tipo: TipoAtributoSchema,
  unidade: z.string().min(1).optional(),
  opcoesPermitidas: z.array(z.string().min(1)).optional(),
  filtravel: z.boolean(),
  comparavel: z.boolean(),
  ordemComparacao: z.number().int().min(1),
  descricao: z.string().min(5).optional(),
})
export type DefinicaoAtributo = z.infer<typeof DefinicaoAtributoSchema>

export const NivelContextualSchema = z.object({
  slug: z.string().regex(/^[a-z0-9_-]+$/),
  rotulo: z.string().min(2),
  descricao: z.string().min(10),
  ordem: z.number().int().min(1),
  criterioVerificavel: z.string().min(10),
})
export type NivelContextual = z.infer<typeof NivelContextualSchema>

export const DepartamentoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string().min(2),
  descricaoCurta: z.string().min(10),
  descricaoSeo: z.string().min(20),
  status: StatusTaxonomiaSchema,
  ordem: z.number().int().min(1),
  categoriasSlugs: z.array(z.string().regex(/^[a-z0-9-]+$/)),
  subcategoriasPlanejadas: z.array(z.string().min(2)).min(2),
})
export type Departamento = z.infer<typeof DepartamentoSchema>

export const SubcategoriaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string().min(2),
  departamentoSlug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  descricao: z.string().min(10),
  status: StatusTaxonomiaSchema,
})
export type Subcategoria = z.infer<typeof SubcategoriaSchema>

export const TipoProdutoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string().min(2),
  nomePlural: z.string().min(2),
  departamentoSlug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  subcategoriaSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  descricao: z.string().min(10),
  status: StatusTaxonomiaSchema,
  escalaNiveis: z.array(NivelContextualSchema).min(2).max(6),
  atributosDefinidos: z.array(DefinicaoAtributoSchema).min(3),
  criteriosComparacao: z.array(z.string().min(5)).min(2),
})
export type TipoProduto = z.infer<typeof TipoProdutoSchema>

/**
 * Faixa de mercado qualitativa (NUNCA inventa valores em R$):
 * representa posicionamento relativo de linha no varejo brasileiro.
 */
export const FaixaMercadoSchema = z.enum([
  "entrada",
  "intermediario",
  "intermediario_avancado",
  "superior",
  "luxo",
])
export type FaixaMercado = z.infer<typeof FaixaMercadoSchema>

/**
 * Nível técnico objetivo — explicitamente independente de "luxo":
 * um produto de luxo pode ter nível técnico funcional, e um profissional
 * pode ser utilitário sem apelo de luxo.
 */
export const NivelTecnicoSchema = z.enum([
  "basico",
  "funcional",
  "intermediario",
  "avancado",
  "profissional",
  "especializado",
])
export type NivelTecnico = z.infer<typeof NivelTecnicoSchema>

/**
 * Intensidade de uso recomendada — separa frequência/carga real de preço ou luxo.
 */
export const IntensidadeUsoSchema = z.enum([
  "ocasional",
  "frequente",
  "intensivo",
  "profissional",
])
export type IntensidadeUso = z.infer<typeof IntensidadeUsoSchema>

/**
 * Posicionamento editorial — custo-benefício não é sinônimo de "mais barato".
 */
export const PosicionamentoProdutoSchema = z.enum([
  "economico",
  "essencial",
  "custo_beneficio",
  "equilibrado",
  "design_premium",
  "especializado",
  "profissional",
  "luxo",
])
export type PosicionamentoProduto = z.infer<typeof PosicionamentoProdutoSchema>

export const VarianteProdutoSchema = z.object({
  codigo: z.string().regex(/^[a-z0-9_-]+$/),
  rotulo: z.string().min(2),
  valores: z.array(z.string().min(1)).min(2),
})
export type VarianteProduto = z.infer<typeof VarianteProdutoSchema>

export const ValorAtributoEstruturadoSchema = z.union([
  z.string().min(1),
  z.number(),
  z.boolean(),
])
export type ValorAtributoEstruturado = z.infer<
  typeof ValorAtributoEstruturadoSchema
>

export const ClassificacaoProdutoSchema = z.object({
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  departamentoSlug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  subcategoriaSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  tipoProdutoSlug: z.string().regex(/^[a-z0-9-]+$/),
  familia: z.string().min(2).optional(),
  nivelContextualSlug: z.string().regex(/^[a-z0-9_-]+$/),
  faixaMercado: FaixaMercadoSchema,
  nivelTecnico: NivelTecnicoSchema,
  intensidadeUso: IntensidadeUsoSchema,
  posicionamento: PosicionamentoProdutoSchema,
  perfisUso: z.array(z.string().min(2)).min(1),
  finalidades: z.array(z.string().min(2)).min(1),
  criterioVerificavel: z.string().min(15),
  atributosEstruturados: z.record(z.string(), ValorAtributoEstruturadoSchema),
  variantes: z.array(VarianteProdutoSchema).optional(),
})
export type ClassificacaoProduto = z.infer<typeof ClassificacaoProdutoSchema>

export const JornadaNecessidadeSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  perguntaConsumidor: z.string().min(10),
  resumo: z.string().min(15),
  status: StatusTaxonomiaSchema,
  departamentosSlugs: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1),
  categoriasSlugs: z.array(z.string().regex(/^[a-z0-9-]+$/)),
  tiposProdutoSlugs: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1),
  criteriosEscolha: z.array(z.string().min(8)).min(3),
  finalidadeFiltro: z.string().min(2),
  paraSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  rankingSlugs: z.array(z.string().regex(/^[a-z0-9-]+$/)),
})
export type JornadaNecessidade = z.infer<typeof JornadaNecessidadeSchema>
