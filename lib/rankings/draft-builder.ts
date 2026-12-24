import { z } from "zod"
import { getProdutoById, getTodasCategorias, getTodosRankings } from "@/lib/catalogo"
import { RankingSchema, type Ranking } from "@/lib/validators/catalogo"

export const DraftRankingInputSchema = z.object({
  titulo: z.string().trim().min(10).max(110),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Use apenas letras minúsculas, números e hífen."),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/),
  palavraChavePrincipal: z.string().trim().min(3).max(80),
  produtoIds: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(15),
  criteriosSelecao: z.array(z.string().trim().min(10)).min(3).max(8),
  metaDescription: z.string().trim().min(20).max(170).optional(),
})

export type DraftRankingInput = z.infer<typeof DraftRankingInputSchema>

export type SeoChecklistItem = {
  item: string
  ok: boolean
  detalhe: string
}

export type DraftRankingResult = {
  valido: boolean
  erros: string[]
  seoScore: number
  seoChecklist: SeoChecklistItem[]
  ranking?: Ranking
  snippetJson?: string
}

const NOTA_METODOLOGIA_HONESTA =
  "Não realizamos testes físicos em laboratório. Nossa curadoria compara exclusivamente especificações oficiais divulgadas pelos fabricantes, recursos técnicos, ergonomia, compatibilidade e critérios práticos de compra para o mercado brasileiro. Não exibimos preços, descontos ou avaliações fictícias."

export function gerarRascunhoRanking(
  inputBruto: DraftRankingInput
): DraftRankingResult {
  const parsed = DraftRankingInputSchema.safeParse(inputBruto)
  if (!parsed.success) {
    return {
      valido: false,
      erros: parsed.error.issues.map(
        (i) => `${i.path.join(".") || "campo"}: ${i.message}`
      ),
      seoScore: 0,
      seoChecklist: [],
    }
  }

  const input = parsed.data
  const erros: string[] = []
  const categoriasValidas = new Set(getTodasCategorias().map((c) => c.slug))
  if (!categoriasValidas.has(input.categoriaSlug)) {
    erros.push(`Categoria inexistente: ${input.categoriaSlug}.`)
  }

  const rotaExiste = getTodosRankings().some(
    (r) => r.categoriaSlug === input.categoriaSlug && r.slug === input.slug
  )
  if (rotaExiste) {
    erros.push(`Já existe um ranking com a rota /${input.categoriaSlug}/${input.slug}.`)
  }

  const uniqueProdutoIds = Array.from(new Set(input.produtoIds))
  if (uniqueProdutoIds.length !== input.produtoIds.length) {
    erros.push("Há produtos duplicados na lista selecionada.")
  }

  const produtosEncontrados = uniqueProdutoIds.map((id) => ({
    id,
    produto: getProdutoById(id),
  }))
  const ausentes = produtosEncontrados.filter((p) => !p.produto).map((p) => p.id)
  if (ausentes.length > 0) {
    erros.push(`Produtos não encontrados em data/produtos.ts: ${ausentes.join(", ")}.`)
  }

  if (erros.length > 0) {
    return {
      valido: false,
      erros,
      seoScore: 0,
      seoChecklist: [],
    }
  }

  const hoje = new Date().toISOString().slice(0, 10)
  const tituloSeo =
    input.titulo.length <= 65 ? input.titulo : `${input.titulo.slice(0, 62)}...`
  const metaDescription =
    input.metaDescription ??
    `Compare ${uniqueProdutoIds.length} modelos selecionados para ${input.palavraChavePrincipal} com base em especificações oficiais dos fabricantes.`

  const primeiroProduto = produtosEncontrados[0].produto!
  const colunasSugeridas = primeiroProduto.especificacoes
    .slice(0, 3)
    .map((s) => s.chave)
  while (colunasSugeridas.length < 2) {
    colunasSugeridas.push("Diferencial")
  }

  const draft: Ranking = {
    id: input.slug,
    categoriaSlug: input.categoriaSlug,
    slug: input.slug,
    titulo: input.titulo,
    tituloSeo,
    metaDescription,
    subtitulo: `Curadoria editorial em rascunho comparando ${uniqueProdutoIds.length} modelos reais por especificações oficiais.`,
    queryReferencia: input.palavraChavePrincipal,
    palavraChavePrincipal: input.palavraChavePrincipal,
    status: "rascunho",
    destaqueHome: false,
    publicadoEm: hoje,
    atualizadoEm: hoje,
    introducao: [
      `REVISÃO EDITORIAL OBRIGATÓRIA: escreva uma introdução original explicando o cenário de compra para "${input.palavraChavePrincipal}" no Brasil.`,
      "Explique quais critérios técnicos diferenciam os modelos desta lista antes de publicar.",
    ],
    criteriosSelecao: input.criteriosSelecao,
    notaMetodologia: NOTA_METODOLOGIA_HONESTA,
    colunasComparativo: colunasSugeridas,
    itens: produtosEncontrados.map(({ produto }, idx) => ({
      posicao: idx + 1,
      produtoId: produto!.id,
      seloPerfil: idx === 0 ? "Destaque principal (revisar)" : "Alternativa editorial (revisar)",
      notaEditorial: `REVISAR: destaque os diferenciais técnicos verificáveis do ${produto!.nome} (${produto!.fonteEspecificacoes}).`,
    })),
    faq: [
      {
        pergunta: `Como escolher ${input.palavraChavePrincipal}?`,
        resposta:
          "REVISAR: responda com critérios práticos verificáveis antes da publicação.",
      },
      {
        pergunta: "Os valores e estoques são atualizados automaticamente?",
        resposta:
          "Não exibimos preços fixos ou inventados; confira valores e disponibilidade diretamente nas lojas parceiras.",
      },
      {
        pergunta: "Este ranking utiliza testes físicos em laboratório?",
        resposta:
          "Não. A comparação é baseada exclusivamente em especificações oficiais publicadas pelos fabricantes.",
      },
    ],
    conclusao: [
      "REVISÃO EDITORIAL OBRIGATÓRIA: resuma para qual perfil cada modelo faz mais sentido antes de alterar o status para publicado.",
    ],
    guiasRelacionados: [],
    comparativosRelacionados: [],
    rankingsRelacionados: [],
  }

  const schemaCheck = RankingSchema.safeParse(draft)
  if (!schemaCheck.success) {
    return {
      valido: false,
      erros: [schemaCheck.error.message],
      seoScore: 0,
      seoChecklist: [],
    }
  }

  const kw = input.palavraChavePrincipal.toLowerCase()
  const totalOfertas = produtosEncontrados.reduce(
    (acc, p) => acc + (p.produto?.ofertas.length ?? 0),
    0
  )
  const ofertasConfig = produtosEncontrados.reduce(
    (acc, p) =>
      acc +
      (p.produto?.ofertas.filter(
        (o) => o.statusLink === "afiliado_configurado" && Boolean(o.urlAfiliado)
      ).length ?? 0),
    0
  )

  const seoChecklist: SeoChecklistItem[] = [
    {
      item: "Título SEO entre 35 e 65 caracteres",
      ok: tituloSeo.length >= 35 && tituloSeo.length <= 65,
      detalhe: `${tituloSeo.length} caracteres`,
    },
    {
      item: "Meta description entre 115 e 160 caracteres",
      ok: metaDescription.length >= 115 && metaDescription.length <= 160,
      detalhe: `${metaDescription.length} caracteres`,
    },
    {
      item: "Palavra-chave presente no título",
      ok: input.titulo.toLowerCase().includes(kw),
      detalhe: kw,
    },
    {
      item: "Mínimo de 3 produtos no ranking",
      ok: uniqueProdutoIds.length >= 3,
      detalhe: `${uniqueProdutoIds.length} produtos`,
    },
    {
      item: "Links diretos de afiliados configurados",
      ok: ofertasConfig > 0,
      detalhe: `${ofertasConfig}/${totalOfertas} configurados`,
    },
    {
      item: "Status inicial seguro (rascunho)",
      ok: draft.status === "rascunho",
      detalhe: "Não será publicado sem revisão humana",
    },
  ]

  const passed = seoChecklist.filter((c) => c.ok).length
  const seoScore = Math.round((passed / seoChecklist.length) * 100)

  return {
    valido: true,
    erros: [],
    seoScore,
    seoChecklist,
    ranking: draft,
    snippetJson: JSON.stringify(draft, null, 2),
  }
}
