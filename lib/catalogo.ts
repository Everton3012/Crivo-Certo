import { categorias } from "@/data/categorias"
import { comparativos } from "@/data/comparativos"
import {
  alternativasProdutos,
  analisesIndividuais,
  comparacoesMultiplas,
  RESERVED_FORMAT_PREFIXES,
  selecoesEditoriais,
  selecoesNecessidade,
  selecoesOrcamento,
} from "@/data/experiencias"
import { guias } from "@/data/guias"
import { lojas } from "@/data/lojas"
import { produtos } from "@/data/produtos"
import { rankings } from "@/data/rankings"
import { validarUrlLoja } from "@/lib/affiliates"
import {
  AlternativasProdutoSchema,
  AnaliseIndividualSchema,
  CategoriaSchema,
  ComparacaoMultiplaSchema,
  ComparativoSchema,
  GuiaCompraSchema,
  LojaSchema,
  ProdutoCatalogoSchema,
  RankingSchema,
  SelecaoEditorialSchema,
  SelecaoNecessidadeSchema,
  SelecaoOrcamentoSchema,
  type AlternativasProduto,
  type AnaliseIndividual,
  type Categoria,
  type ComparacaoMultipla,
  type Comparativo,
  type GuiaCompra,
  type ProdutoCatalogo,
  type Ranking,
  type SelecaoEditorial,
  type SelecaoNecessidade,
  type SelecaoOrcamento,
} from "@/lib/validators/catalogo"

function normalizarTexto(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

export function getTodasCategorias(): Categoria[] {
  return [...categorias].sort((a, b) => a.ordem - b.ordem)
}

export function getRankingsPublicados(): Ranking[] {
  return rankings.filter((r) => r.status === "publicado")
}

export function getTodosRankings(): Ranking[] {
  return rankings
}

export function getRankingsDestaqueHome(): Ranking[] {
  return getRankingsPublicados().filter((r) => r.destaqueHome)
}

export function getRankingsPorCategoria(categoriaSlug: string): Ranking[] {
  return getRankingsPublicados().filter(
    (r) => r.categoriaSlug === categoriaSlug
  )
}

export function getRankingByCategoriaSlug(
  categoriaSlug: string,
  slug: string
): Ranking | undefined {
  return getRankingsPublicados().find(
    (r) => r.categoriaSlug === categoriaSlug && r.slug === slug
  )
}

export function getRankingBySlug(slug: string): Ranking | undefined {
  return getRankingsPublicados().find((r) => r.slug === slug)
}

export function getGuiasPublicados(): GuiaCompra[] {
  return guias.filter((g) => g.status === "publicado")
}

export function getTodosGuias(): GuiaCompra[] {
  return guias
}

export function getGuiasPorCategoria(categoriaSlug: string): GuiaCompra[] {
  return getGuiasPublicados().filter((g) => g.categoriaSlug === categoriaSlug)
}

export function getGuiaBySlug(slug: string): GuiaCompra | undefined {
  return getGuiasPublicados().find((g) => g.slug === slug)
}

export function getComparativosPublicados(): Comparativo[] {
  return comparativos.filter((c) => c.status === "publicado")
}

export function getTodosComparativos(): Comparativo[] {
  return comparativos
}

export function getComparativosPorCategoria(
  categoriaSlug: string
): Comparativo[] {
  return getComparativosPublicados().filter(
    (c) => c.categoriaSlug === categoriaSlug
  )
}

export function getComparativoBySlug(slug: string): Comparativo | undefined {
  return getComparativosPublicados().find((c) => c.slug === slug)
}

// =============================================================================
// NOVOS FORMATOS EDITORIAIS (D-015 / NS-004)
// =============================================================================

export function getComparacoesMultiplasPublicadas(): ComparacaoMultipla[] {
  return comparacoesMultiplas.filter((c) => c.status === "publicado")
}

export function getComparacaoMultiplaBySlug(
  slug: string
): ComparacaoMultipla | undefined {
  return getComparacoesMultiplasPublicadas().find((c) => c.slug === slug)
}

export function getSelecoesNecessidadePublicadas(): SelecaoNecessidade[] {
  return selecoesNecessidade.filter((s) => s.status === "publicado")
}

export function getSelecaoNecessidadeBySlug(
  slug: string
): SelecaoNecessidade | undefined {
  return getSelecoesNecessidadePublicadas().find((s) => s.slug === slug)
}

export function getSelecoesOrcamentoPublicadas(): SelecaoOrcamento[] {
  return selecoesOrcamento.filter((s) => s.status === "publicado")
}

export function getSelecaoOrcamentoBySlug(
  slug: string
): SelecaoOrcamento | undefined {
  return getSelecoesOrcamentoPublicadas().find((s) => s.slug === slug)
}

export function getAlternativasPublicadas(): AlternativasProduto[] {
  return alternativasProdutos.filter((a) => a.status === "publicado")
}

export function getAlternativaBySlug(
  slug: string
): AlternativasProduto | undefined {
  return getAlternativasPublicadas().find((a) => a.slug === slug)
}

export function getAnalisesPublicadas(): AnaliseIndividual[] {
  return analisesIndividuais.filter((a) => a.status === "publicado")
}

export function getAnaliseBySlug(slug: string): AnaliseIndividual | undefined {
  return getAnalisesPublicadas().find((a) => a.slug === slug)
}

export function getSelecoesEditoriaisPublicadas(): SelecaoEditorial[] {
  return selecoesEditoriais.filter((s) => s.status === "publicado")
}

export function getSelecaoEditorialBySlug(
  slug: string
): SelecaoEditorial | undefined {
  return getSelecoesEditoriaisPublicadas().find((s) => s.slug === slug)
}

export type ExperienciaBuscaItem = {
  formato:
    | "Comparação múltipla"
    | "Por necessidade"
    | "Por orçamento"
    | "Alternativas"
    | "Análise técnica"
    | "Seleção editorial"
  titulo: string
  resumo: string
  href: string
}

export function getCategoriasAtivas(): Categoria[] {
  return getTodasCategorias().filter((cat) => {
    const temRanking = getRankingsPorCategoria(cat.slug).length > 0
    const temGuia = getGuiasPorCategoria(cat.slug).length > 0
    const temComparativo = getComparativosPorCategoria(cat.slug).length > 0
    return temRanking || temGuia || temComparativo
  })
}

export function getCategoriaBySlug(slug: string): Categoria | undefined {
  return getCategoriasAtivas().find((c) => c.slug === slug)
}

export function getProdutoById(id: string): ProdutoCatalogo | undefined {
  return produtos.find((p) => p.id === id)
}

export function getTodosProdutos(): ProdutoCatalogo[] {
  return produtos
}

export function getProdutosDoRanking(ranking: Ranking): Array<{
  posicao: number
  seloPerfil: string
  notaEditorial: string
  produto: ProdutoCatalogo
}> {
  const ordenados = [...ranking.itens].sort((a, b) => a.posicao - b.posicao)
  const resultado: Array<{
    posicao: number
    seloPerfil: string
    notaEditorial: string
    produto: ProdutoCatalogo
  }> = []

  for (const item of ordenados) {
    const produto = getProdutoById(item.produtoId)
    if (produto) {
      resultado.push({
        posicao: item.posicao,
        seloPerfil: item.seloPerfil,
        notaEditorial: item.notaEditorial,
        produto,
      })
    }
  }

  return resultado
}

export function getRankingPrincipalDoProduto(
  produtoId: string
): Ranking | undefined {
  return getRankingsPublicados().find((r) =>
    r.itens.some((i) => i.produtoId === produtoId)
  )
}

export type ResultadoBuscaPortal = {
  termo: string
  categorias: Categoria[]
  rankings: Ranking[]
  produtos: Array<{ produto: ProdutoCatalogo; ranking?: Ranking }>
  guias: GuiaCompra[]
  comparativos: Comparativo[]
  experiencias: ExperienciaBuscaItem[]
  total: number
}

export function buscarNoPortal(termoBruto: string): ResultadoBuscaPortal {
  const termo = termoBruto.trim().slice(0, 100)
  const query = normalizarTexto(termo)

  if (!query) {
    return {
      termo: "",
      categorias: [],
      rankings: [],
      produtos: [],
      guias: [],
      comparativos: [],
      experiencias: [],
      total: 0,
    }
  }

  const tokens = query.split(/\s+/).filter(Boolean)
  const matches = (texto: string) => {
    const alvo = normalizarTexto(texto)
    return tokens.every((t) => alvo.includes(t))
  }

  const cats = getCategoriasAtivas().filter((c) =>
    matches(`${c.nome} ${c.descricaoCurta} ${c.slug}`)
  )
  const ranks = getRankingsPublicados().filter((r) =>
    matches(
      `${r.titulo} ${r.subtitulo} ${r.palavraChavePrincipal} ${r.queryReferencia} ${r.categoriaSlug}`
    )
  )
  const prods = produtos
    .filter((p) =>
      matches(
        `${p.nome} ${p.marca} ${p.modelo} ${p.resumo} ${p.categoriaSlug} ${p.especificacoes.map((e) => `${e.chave} ${e.valor}`).join(" ")}`
      )
    )
    .map((produto) => ({
      produto,
      ranking: getRankingPrincipalDoProduto(produto.id),
    }))
  const guides = getGuiasPublicados().filter((g) =>
    matches(`${g.titulo} ${g.resumo} ${g.categoriaSlug}`)
  )
  const comps = getComparativosPublicados().filter((c) =>
    matches(`${c.titulo} ${c.resumo} ${c.opcaoANome} ${c.opcaoBNome}`)
  )

  const experiencias: ExperienciaBuscaItem[] = [
    ...getComparacoesMultiplasPublicadas()
      .filter((item) =>
        matches(`${item.titulo} ${item.resumo} ${item.categoriaSlug}`)
      )
      .map((item) => ({
        formato: "Comparação múltipla" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/comparar/${item.slug}`,
      })),
    ...getSelecoesNecessidadePublicadas()
      .filter((item) =>
        matches(
          `${item.titulo} ${item.cenario} ${item.resumo} ${item.categoriaSlug}`
        )
      )
      .map((item) => ({
        formato: "Por necessidade" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/para/${item.slug}`,
      })),
    ...getSelecoesOrcamentoPublicadas()
      .filter((item) =>
        matches(`${item.titulo} ${item.resumo} ${item.categoriaSlug}`)
      )
      .map((item) => ({
        formato: "Por orçamento" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/orcamento/${item.slug}`,
      })),
    ...getAlternativasPublicadas()
      .filter((item) =>
        matches(`${item.titulo} ${item.resumo} ${item.categoriaSlug}`)
      )
      .map((item) => ({
        formato: "Alternativas" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/alternativas/${item.slug}`,
      })),
    ...getAnalisesPublicadas()
      .filter((item) =>
        matches(`${item.titulo} ${item.resumo} ${item.categoriaSlug}`)
      )
      .map((item) => ({
        formato: "Análise técnica" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/analises/${item.slug}`,
      })),
    ...getSelecoesEditoriaisPublicadas()
      .filter((item) =>
        matches(`${item.titulo} ${item.sazonalidade} ${item.resumo}`)
      )
      .map((item) => ({
        formato: "Seleção editorial" as const,
        titulo: item.titulo,
        resumo: item.resumo,
        href: `/selecoes/${item.slug}`,
      })),
  ]

  return {
    termo,
    categorias: cats,
    rankings: ranks,
    produtos: prods,
    guias: guides,
    comparativos: comps,
    experiencias,
    total:
      cats.length +
      ranks.length +
      prods.length +
      guides.length +
      comps.length +
      experiencias.length,
  }
}

export function getEstatisticasCatalogo() {
  const rankingsPublicados = getRankingsPublicados()
  const ofertasTotal = produtos.reduce((acc, p) => acc + p.ofertas.length, 0)
  const ofertasAfiliadasConfiguradas = produtos.reduce(
    (acc, p) =>
      acc +
      p.ofertas.filter(
        (o) => o.statusLink === "afiliado_configurado" && Boolean(o.urlAfiliado)
      ).length,
    0
  )

  return {
    categoriasAtivas: getCategoriasAtivas().length,
    lojasCadastradas: lojas.length,
    lojasAtivas: lojas.filter((l) => l.ativo).length,
    produtosTotal: produtos.length,
    rankingsTotal: rankings.length,
    rankingsPublicados: rankingsPublicados.length,
    rankingsRascunho: rankings.filter((r) => r.status === "rascunho").length,
    rankingsEmRevisao: rankings.filter((r) => r.status === "em_revisao").length,
    rankingsArquivados: rankings.filter((r) => r.status === "arquivado").length,
    guiasPublicados: getGuiasPublicados().length,
    comparativosPublicados: getComparativosPublicados().length,
    ofertasTotal,
    ofertasAfiliadasConfiguradas,
    ofertasPendentes: ofertasTotal - ofertasAfiliadasConfiguradas,
  }
}

export function validarIntegridadeCatalogo(): {
  valido: boolean
  erros: string[]
} {
  const erros: string[] = []

  const lojaIds = new Set<string>()
  for (const loja of lojas) {
    const res = LojaSchema.safeParse(loja)
    if (!res.success) {
      erros.push(`Loja inválida (${loja.id}): ${res.error.message}`)
    }
    if (lojaIds.has(loja.id)) {
      erros.push(`Loja duplicada: ${loja.id}`)
    }
    lojaIds.add(loja.id)
  }

  const catSlugs = new Set<string>()
  for (const cat of categorias) {
    const res = CategoriaSchema.safeParse(cat)
    if (!res.success) {
      erros.push(`Categoria inválida (${cat.slug}): ${res.error.message}`)
    }
    if (catSlugs.has(cat.slug)) {
      erros.push(`Categoria duplicada: ${cat.slug}`)
    }
    catSlugs.add(cat.slug)
  }

  const prodIds = new Set<string>()
  for (const prod of produtos) {
    const res = ProdutoCatalogoSchema.safeParse(prod)
    if (!res.success) {
      erros.push(`Produto inválido (${prod.id}): ${res.error.message}`)
    }
    if (prodIds.has(prod.id)) {
      erros.push(`Produto duplicado: ${prod.id}`)
    }
    if (!catSlugs.has(prod.categoriaSlug)) {
      erros.push(
        `Produto ${prod.id} referencia categoria inexistente: ${prod.categoriaSlug}`
      )
    }
    for (const oferta of prod.ofertas) {
      if (!lojaIds.has(oferta.lojaId)) {
        erros.push(
          `Produto ${prod.id} referencia loja inexistente: ${oferta.lojaId}`
        )
      } else if (oferta.urlAfiliado) {
        const check = validarUrlLoja(oferta.urlAfiliado, oferta.lojaId)
        if (!check.valido) {
          erros.push(
            `Produto ${prod.id} (${oferta.lojaId}) possui urlAfiliado inválida: ${check.motivo ?? "domínio fora da allowlist"}`
          )
        }
      }
    }
    prodIds.add(prod.id)
  }

  const rankingKeys = new Set<string>()
  for (const rank of rankings) {
    const res = RankingSchema.safeParse(rank)
    if (!res.success) {
      erros.push(`Ranking inválido (${rank.id}): ${res.error.message}`)
    }
    const key = `${rank.categoriaSlug}/${rank.slug}`
    if (rankingKeys.has(key)) {
      erros.push(`Rota de ranking duplicada: ${key}`)
    }
    rankingKeys.add(key)

    if (!catSlugs.has(rank.categoriaSlug)) {
      erros.push(
        `Ranking ${rank.id} referencia categoria inexistente: ${rank.categoriaSlug}`
      )
    }

    for (const item of rank.itens) {
      if (!prodIds.has(item.produtoId)) {
        erros.push(
          `Ranking ${rank.id} referencia produto inexistente: ${item.produtoId}`
        )
      }
    }
  }

  const guiaSlugs = new Set<string>()
  for (const guia of guias) {
    const res = GuiaCompraSchema.safeParse(guia)
    if (!res.success) {
      erros.push(`Guia inválido (${guia.slug}): ${res.error.message}`)
    }
    if (guiaSlugs.has(guia.slug)) {
      erros.push(`Guia duplicado: ${guia.slug}`)
    }
    if (!catSlugs.has(guia.categoriaSlug)) {
      erros.push(
        `Guia ${guia.slug} referencia categoria inexistente: ${guia.categoriaSlug}`
      )
    }
    guiaSlugs.add(guia.slug)
  }

  const compSlugs = new Set<string>()
  for (const comp of comparativos) {
    const res = ComparativoSchema.safeParse(comp)
    if (!res.success) {
      erros.push(`Comparativo inválido (${comp.slug}): ${res.error.message}`)
    }
    if (compSlugs.has(comp.slug)) {
      erros.push(`Comparativo duplicado: ${comp.slug}`)
    }
    if (!catSlugs.has(comp.categoriaSlug)) {
      erros.push(
        `Comparativo ${comp.slug} referencia categoria inexistente: ${comp.categoriaSlug}`
      )
    }
    compSlugs.add(comp.slug)
  }

  // Garante zero colisão entre categorias e prefixos estáticos de novos formatos (D-015)
  for (const prefixo of RESERVED_FORMAT_PREFIXES) {
    if (catSlugs.has(prefixo)) {
      erros.push(
        `Colisão de rota na raiz: categoria "${prefixo}" colide com prefixo reservado de formato editorial.`
      )
    }
  }

  const rankingSlugs = new Set(rankings.map((r) => r.slug))

  const compMultSlugs = new Set<string>()
  for (const item of comparacoesMultiplas) {
    const res = ComparacaoMultiplaSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Comparação múltipla inválida (${item.slug}): ${res.error.message}`)
    }
    if (compMultSlugs.has(item.slug)) {
      erros.push(`Comparação múltipla duplicada: ${item.slug}`)
    }
    compMultSlugs.add(item.slug)
    if (!catSlugs.has(item.categoriaSlug)) {
      erros.push(`Comparação múltipla ${item.slug} referencia categoria inexistente: ${item.categoriaSlug}`)
    }
    for (const pid of item.produtoIds) {
      if (!prodIds.has(pid)) {
        erros.push(`Comparação múltipla ${item.slug} referencia produto inexistente: ${pid}`)
      }
    }
    for (const d of item.destaquesPorCriterio) {
      if (!item.produtoIds.includes(d.produtoId)) {
        erros.push(`Comparação múltipla ${item.slug} destaca produto fora da matriz: ${d.produtoId}`)
      }
    }
    for (const v of item.vereditosPorPerfil) {
      if (!item.produtoIds.includes(v.produtoId)) {
        erros.push(`Comparação múltipla ${item.slug} cita produto fora da matriz no veredito: ${v.produtoId}`)
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Comparação múltipla ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Comparação múltipla ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  const necSlugs = new Set<string>()
  for (const item of selecoesNecessidade) {
    const res = SelecaoNecessidadeSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Seleção por necessidade inválida (${item.slug}): ${res.error.message}`)
    }
    if (necSlugs.has(item.slug)) {
      erros.push(`Seleção por necessidade duplicada: ${item.slug}`)
    }
    necSlugs.add(item.slug)
    if (!catSlugs.has(item.categoriaSlug)) {
      erros.push(`Seleção por necessidade ${item.slug} referencia categoria inexistente: ${item.categoriaSlug}`)
    }
    for (const entry of item.itens) {
      if (!prodIds.has(entry.produtoId)) {
        erros.push(`Seleção por necessidade ${item.slug} referencia produto inexistente: ${entry.produtoId}`)
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Seleção por necessidade ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Seleção por necessidade ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  const orcSlugs = new Set<string>()
  for (const item of selecoesOrcamento) {
    const res = SelecaoOrcamentoSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Seleção por orçamento inválida (${item.slug}): ${res.error.message}`)
    }
    if (orcSlugs.has(item.slug)) {
      erros.push(`Seleção por orçamento duplicada: ${item.slug}`)
    }
    orcSlugs.add(item.slug)
    if (!catSlugs.has(item.categoriaSlug)) {
      erros.push(`Seleção por orçamento ${item.slug} referencia categoria inexistente: ${item.categoriaSlug}`)
    }
    for (const patamar of item.patamares) {
      for (const pid of patamar.produtoIds) {
        if (!prodIds.has(pid)) {
          erros.push(`Seleção por orçamento ${item.slug} referencia produto inexistente: ${pid}`)
        }
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Seleção por orçamento ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Seleção por orçamento ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  const altSlugs = new Set<string>()
  for (const item of alternativasProdutos) {
    const res = AlternativasProdutoSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Alternativas inválidas (${item.slug}): ${res.error.message}`)
    }
    if (altSlugs.has(item.slug)) {
      erros.push(`Alternativas duplicadas: ${item.slug}`)
    }
    altSlugs.add(item.slug)
    if (!catSlugs.has(item.categoriaSlug)) {
      erros.push(`Alternativas ${item.slug} referencia categoria inexistente: ${item.categoriaSlug}`)
    }
    if (!prodIds.has(item.produtoReferenciaId)) {
      erros.push(`Alternativas ${item.slug} referencia produto base inexistente: ${item.produtoReferenciaId}`)
    }
    for (const alt of item.alternativas) {
      if (!prodIds.has(alt.produtoId)) {
        erros.push(`Alternativas ${item.slug} referencia alternativa inexistente: ${alt.produtoId}`)
      }
      if (alt.produtoId === item.produtoReferenciaId) {
        erros.push(`Alternativas ${item.slug} repete o produto de referência como alternativa: ${alt.produtoId}`)
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Alternativas ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Alternativas ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  const anaSlugs = new Set<string>()
  for (const item of analisesIndividuais) {
    const res = AnaliseIndividualSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Análise individual inválida (${item.slug}): ${res.error.message}`)
    }
    if (anaSlugs.has(item.slug)) {
      erros.push(`Análise individual duplicada: ${item.slug}`)
    }
    anaSlugs.add(item.slug)
    if (!catSlugs.has(item.categoriaSlug)) {
      erros.push(`Análise individual ${item.slug} referencia categoria inexistente: ${item.categoriaSlug}`)
    }
    if (!prodIds.has(item.produtoId)) {
      erros.push(`Análise individual ${item.slug} referencia produto inexistente: ${item.produtoId}`)
    }
    for (const cid of item.concorrentesIds) {
      if (!prodIds.has(cid)) {
        erros.push(`Análise individual ${item.slug} referencia concorrente inexistente: ${cid}`)
      }
      if (cid === item.produtoId) {
        erros.push(`Análise individual ${item.slug} lista o próprio produto como concorrente: ${cid}`)
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Análise individual ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Análise individual ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  const selSlugs = new Set<string>()
  for (const item of selecoesEditoriais) {
    const res = SelecaoEditorialSchema.safeParse(item)
    if (!res.success) {
      erros.push(`Seleção editorial inválida (${item.slug}): ${res.error.message}`)
    }
    if (selSlugs.has(item.slug)) {
      erros.push(`Seleção editorial duplicada: ${item.slug}`)
    }
    selSlugs.add(item.slug)
    for (const grupo of item.grupos) {
      for (const pid of grupo.produtoIds) {
        if (!prodIds.has(pid)) {
          erros.push(`Seleção editorial ${item.slug} referencia produto inexistente: ${pid}`)
        }
      }
    }
    for (const rSlug of item.rankingsRelacionados) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(`Seleção editorial ${item.slug} referencia ranking inexistente: ${rSlug}`)
      }
    }
    for (const gSlug of item.guiasRelacionados) {
      if (!guiaSlugs.has(gSlug)) {
        erros.push(`Seleção editorial ${item.slug} referencia guia inexistente: ${gSlug}`)
      }
    }
  }

  // Garante zero categorias vazias entre categorias cadastradas
  for (const cat of categorias) {
    const hasContent =
      getRankingsPorCategoria(cat.slug).length > 0 ||
      getGuiasPorCategoria(cat.slug).length > 0 ||
      getComparativosPorCategoria(cat.slug).length > 0
    if (!hasContent) {
      erros.push(`Categoria cadastrada sem conteúdo publicado: ${cat.slug}`)
    }
  }

  return { valido: erros.length === 0, erros }
}
