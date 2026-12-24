import { categorias } from "@/data/categorias"
import { comparativos } from "@/data/comparativos"
import { guias } from "@/data/guias"
import { lojas } from "@/data/lojas"
import { produtos } from "@/data/produtos"
import { rankings } from "@/data/rankings"
import {
  CategoriaSchema,
  ComparativoSchema,
  GuiaCompraSchema,
  LojaSchema,
  ProdutoCatalogoSchema,
  RankingSchema,
  type Categoria,
  type Comparativo,
  type GuiaCompra,
  type ProdutoCatalogo,
  type Ranking,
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

  return {
    termo,
    categorias: cats,
    rankings: ranks,
    produtos: prods,
    guias: guides,
    comparativos: comps,
    total:
      cats.length + ranks.length + prods.length + guides.length + comps.length,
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
