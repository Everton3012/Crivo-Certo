import { z } from "zod"

export const StatusConteudoSchema = z.enum([
  "rascunho",
  "em_revisao",
  "publicado",
  "arquivado",
])
export type StatusConteudo = z.infer<typeof StatusConteudoSchema>

export const LojaIdSchema = z.enum([
  "mercadolivre",
  "shopee",
  "amazon",
  "magalu",
])
export type LojaId = z.infer<typeof LojaIdSchema>

export const LojaSchema = z.object({
  id: LojaIdSchema,
  nome: z.string().min(1),
  nomeCurto: z.string().min(1),
  ctaLabel: z.string().min(1),
  dominioPrincipal: z.string().min(1),
  dominiosPermitidos: z.array(z.string().min(1)).min(1),
  ativo: z.boolean(),
  corBadge: z.string().min(1),
  corBotao: z.string().min(1),
})
export type Loja = z.infer<typeof LojaSchema>

export const StatusLinkOfertaSchema = z.enum([
  "afiliado_configurado",
  "busca_oficial_pendente",
  "inativo",
])
export type StatusLinkOferta = z.infer<typeof StatusLinkOfertaSchema>

export const OfertaAfiliadoSchema = z.object({
  lojaId: LojaIdSchema,
  termoBusca: z.string().min(2),
  urlAfiliado: z.string().url().optional(),
  statusLink: StatusLinkOfertaSchema,
  observacao: z.string().optional(),
})
export type OfertaAfiliado = z.infer<typeof OfertaAfiliadoSchema>

export const EspecificacaoSchema = z.object({
  chave: z.string().min(1),
  valor: z.string().min(1),
})
export type Especificacao = z.infer<typeof EspecificacaoSchema>

/**
 * Intervalo de preço médio editorial OPCIONAL (preenchido apenas com pesquisa
 * real e verificada — NUNCA inventado e NUNCA emitido como `offers` no JSON-LD).
 */
export const FaixaPrecoReferenciaSchema = z
  .object({
    minBrl: z.number().positive(),
    maxBrl: z.number().positive(),
    verificadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    fonte: z.string().min(3),
  })
  .refine((v) => v.maxBrl >= v.minBrl, {
    message: "maxBrl deve ser maior ou igual a minBrl",
  })
export type FaixaPrecoReferencia = z.infer<typeof FaixaPrecoReferenciaSchema>

export const ProdutoCatalogoSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string().min(2),
  marca: z.string().min(1),
  modelo: z.string().min(1),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  resumo: z.string().min(10),
  idealPara: z.string().min(5),
  especificacoes: z.array(EspecificacaoSchema).min(3),
  destaquesCurtos: z.array(z.string().min(2)).min(2).max(3),
  pros: z.array(z.string().min(3)).min(2),
  contras: z.array(z.string().min(3)).min(1),
  ofertas: z.array(OfertaAfiliadoSchema).min(1),
  faixaPrecoReferencia: FaixaPrecoReferenciaSchema.optional(),
  imagem: z.string().url().optional(),
  imagemAlt: z.string().optional(),
  fonteEspecificacoes: z.string().min(3),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})
export type ProdutoCatalogo = z.infer<typeof ProdutoCatalogoSchema>

export const CategoriaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string().min(2),
  descricaoCurta: z.string().min(10),
  descricaoSeo: z.string().min(20),
  icone: z.string().min(1),
  destaqueHome: z.boolean(),
  ordem: z.number().int().min(1),
})
export type Categoria = z.infer<typeof CategoriaSchema>

export const FaqItemSchema = z.object({
  pergunta: z.string().min(5),
  resposta: z.string().min(10),
})
export type FaqItem = z.infer<typeof FaqItemSchema>

export const ItemRankingSchema = z.object({
  posicao: z.number().int().min(1),
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  seloPerfil: z.string().min(2),
  notaEditorial: z.string().min(10),
})
export type ItemRanking = z.infer<typeof ItemRankingSchema>

export const RankingSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  subtitulo: z.string().min(10),
  queryReferencia: z.string().min(2),
  palavraChavePrincipal: z.string().min(2),
  status: StatusConteudoSchema,
  destaqueHome: z.boolean(),
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(2),
  criteriosSelecao: z.array(z.string().min(10)).min(3),
  notaMetodologia: z.string().min(20),
  colunasComparativo: z.array(z.string().min(1)).min(2).max(5),
  itens: z.array(ItemRankingSchema).min(1),
  faq: z.array(FaqItemSchema).min(3),
  conclusao: z.array(z.string().min(15)).min(1),
  guiasRelacionados: z.array(z.string().min(1)),
  comparativosRelacionados: z.array(z.string().min(1)),
  rankingsRelacionados: z.array(z.string().min(1)),
})
export type Ranking = z.infer<typeof RankingSchema>

export const SecaoGuiaSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  paragrafos: z.array(z.string().min(15)).min(1),
  topicos: z.array(z.string().min(5)).optional(),
})
export type SecaoGuia = z.infer<typeof SecaoGuiaSchema>

export const GuiaCompraSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  tempoLeituraMin: z.number().int().min(1).max(30),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  secoes: z.array(SecaoGuiaSchema).min(3),
  checklist: z.array(z.string().min(5)).min(3),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  comparativosRelacionados: z.array(z.string().min(1)),
})
export type GuiaCompra = z.infer<typeof GuiaCompraSchema>

export const LinhaComparativoSchema = z.object({
  criterio: z.string().min(2),
  opcaoA: z.string().min(2),
  opcaoB: z.string().min(2),
})
export type LinhaComparativo = z.infer<typeof LinhaComparativoSchema>

export const ComparativoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  opcaoANome: z.string().min(2),
  opcaoBNome: z.string().min(2),
  introducao: z.array(z.string().min(15)).min(1),
  tabela: z.array(LinhaComparativoSchema).min(4),
  prosOpcaoA: z.array(z.string().min(3)).min(2),
  prosOpcaoB: z.array(z.string().min(3)).min(2),
  quandoEscolherA: z.string().min(15),
  quandoEscolherB: z.string().min(15),
  veredito: z.string().min(20),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type Comparativo = z.infer<typeof ComparativoSchema>

// =============================================================================
// NOVOS FORMATOS EDITORIAIS (D-015 / NS-004 — ONDAS 2 E 3)
// =============================================================================

export const DestaqueCriterioSchema = z.object({
  criterio: z.string().min(2),
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  justificativa: z.string().min(10),
})
export type DestaqueCriterio = z.infer<typeof DestaqueCriterioSchema>

export const VereditoPerfilSchema = z.object({
  perfil: z.string().min(3),
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  motivo: z.string().min(10),
})
export type VereditoPerfil = z.infer<typeof VereditoPerfilSchema>

export const ComparacaoMultiplaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  produtoIds: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(3).max(5),
  colunasComparativo: z.array(z.string().min(1)).min(3).max(6),
  destaquesPorCriterio: z.array(DestaqueCriterioSchema).min(2),
  vereditosPorPerfil: z.array(VereditoPerfilSchema).min(2),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type ComparacaoMultipla = z.infer<typeof ComparacaoMultiplaSchema>

export const ItemNecessidadeSchema = z.object({
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  papelNoCenario: z.string().min(3),
  porQueAtende: z.string().min(15),
  quandoNaoServe: z.string().min(10),
})
export type ItemNecessidade = z.infer<typeof ItemNecessidadeSchema>

export const SelecaoNecessidadeSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  cenario: z.string().min(3),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  requisitosObrigatorios: z.array(z.string().min(5)).min(3),
  oQueDesqualifica: z.array(z.string().min(5)).min(2),
  itens: z.array(ItemNecessidadeSchema).min(3).max(6),
  checklistAmbiente: z.array(z.string().min(5)).min(3),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type SelecaoNecessidade = z.infer<typeof SelecaoNecessidadeSchema>

export const PatamarOrcamentoSchema = z.object({
  nivel: z.enum(["entrada", "intermediario", "premium"]),
  rotulo: z.string().min(3),
  resumoTecnico: z.string().min(15),
  oQueGanhaAoSubir: z.string().min(15),
  compromissos: z.string().min(10),
  produtoIds: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(3),
})
export type PatamarOrcamento = z.infer<typeof PatamarOrcamentoSchema>

export const SelecaoOrcamentoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  avisoVolatilidade: z.string().min(20),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  patamares: z.array(PatamarOrcamentoSchema).min(2).max(3),
  quandoInvestirMais: z.string().min(20),
  quandoEconomizar: z.string().min(20),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type SelecaoOrcamento = z.infer<typeof SelecaoOrcamentoSchema>

export const AlternativaItemSchema = z.object({
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  perfilAlternativa: z.string().min(3),
  oQueIguala: z.string().min(10),
  oQueMuda: z.string().min(10),
  paraQuemCompensa: z.string().min(10),
})
export type AlternativaItem = z.infer<typeof AlternativaItemSchema>

export const AlternativasProdutoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  produtoReferenciaId: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  oQueManter: z.array(z.string().min(5)).min(2),
  oQuePodeAbrirMao: z.array(z.string().min(5)).min(2),
  alternativas: z.array(AlternativaItemSchema).min(3).max(5),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type AlternativasProduto = z.infer<typeof AlternativasProdutoSchema>

export const BlocoAnaliseTecnicaSchema = z.object({
  topico: z.string().min(3),
  detalhe: z.string().min(20),
})
export type BlocoAnaliseTecnica = z.infer<typeof BlocoAnaliseTecnicaSchema>

export const AnaliseIndividualSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  notaMetodologia: z.string().min(20),
  vereditoResumo: z.string().min(20),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  analiseTecnica: z.array(BlocoAnaliseTecnicaSchema).min(3),
  fazSentidoPara: z.array(z.string().min(8)).min(2),
  naoFazSentidoPara: z.array(z.string().min(8)).min(2),
  pontosAtencaoCompra: z.array(z.string().min(8)).min(2),
  concorrentesIds: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(2).max(4),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type AnaliseIndividual = z.infer<typeof AnaliseIndividualSchema>

export const GrupoSelecaoEditorialSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  descricao: z.string().min(15),
  produtoIds: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(2).max(4),
})
export type GrupoSelecaoEditorial = z.infer<typeof GrupoSelecaoEditorialSchema>

export const SelecaoEditorialSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(5),
  tituloSeo: z.string().min(5),
  metaDescription: z.string().min(20).max(170),
  resumo: z.string().min(15),
  sazonalidade: z.string().min(3),
  validadeEditorial: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  proximaRevisao: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  status: StatusConteudoSchema,
  publicadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  atualizadoEm: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  introducao: z.array(z.string().min(15)).min(1),
  grupos: z.array(GrupoSelecaoEditorialSchema).min(2).max(4),
  checklistCompra: z.array(z.string().min(8)).min(3),
  faq: z.array(FaqItemSchema).min(2),
  rankingsRelacionados: z.array(z.string().min(1)),
  guiasRelacionados: z.array(z.string().min(1)),
})
export type SelecaoEditorial = z.infer<typeof SelecaoEditorialSchema>
