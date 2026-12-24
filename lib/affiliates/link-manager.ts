import { getLoja } from "@/data/lojas"
import { resolverLinkOferta, validarUrlLoja } from "@/lib/affiliates"
import { getRankingPrincipalDoProduto, getTodosProdutos } from "@/lib/catalogo"
import type { LojaId, StatusLinkOferta } from "@/lib/validators/catalogo"

export type RegistroLinkAfiliado = {
  produtoId: string
  produtoNome: string
  categoriaSlug: string
  rankingSlug: string | null
  rankingUrl: string | null
  lojaId: LojaId
  lojaNome: string
  termoBusca: string
  urlAfiliado: string | null
  urlResolvida: string
  statusLink: StatusLinkOferta
  tipoLinkResolvido: "afiliado_direto" | "busca_oficial"
  valido: boolean
  motivoErro?: string
  verificadoEm: string
}

export type CoberturaPorLoja = {
  lojaId: LojaId
  lojaNome: string
  total: number
  configurados: number
  pendentes: number
  invalidos: number
  percentualCobertura: number
}

export type AuditoriaLinksResultado = {
  geradoEm: string
  totalOfertas: number
  totalConfigurados: number
  totalPendentes: number
  totalInvalidos: number
  percentualGeral: number
  porLoja: CoberturaPorLoja[]
  alertas: Array<{
    produtoId: string
    lojaId: LojaId
    motivo: string
  }>
}

export function listarLinksAfiliados(filtro?: {
  lojaId?: LojaId
  statusLink?: StatusLinkOferta
  termo?: string
}): RegistroLinkAfiliado[] {
  const produtos = getTodosProdutos()
  const registros: RegistroLinkAfiliado[] = []
  const termoNorm = filtro?.termo?.trim().toLowerCase() ?? ""

  for (const produto of produtos) {
    const ranking = getRankingPrincipalDoProduto(produto.id)
    for (const oferta of produto.ofertas) {
      if (filtro?.lojaId && oferta.lojaId !== filtro.lojaId) continue
      if (filtro?.statusLink && oferta.statusLink !== filtro.statusLink) continue
      if (
        termoNorm &&
        !`${produto.nome} ${produto.id} ${produto.marca} ${oferta.termoBusca}`
          .toLowerCase()
          .includes(termoNorm)
      ) {
        continue
      }

      const loja = getLoja(oferta.lojaId)
      const resolvido = resolverLinkOferta(oferta, produto)
      let valido = true
      let motivoErro: string | undefined

      if (oferta.urlAfiliado) {
        const check = validarUrlLoja(oferta.urlAfiliado, oferta.lojaId)
        valido = check.valido
        motivoErro = check.motivo
      }

      registros.push({
        produtoId: produto.id,
        produtoNome: produto.nome,
        categoriaSlug: produto.categoriaSlug,
        rankingSlug: ranking?.slug ?? null,
        rankingUrl: ranking
          ? `/${ranking.categoriaSlug}/${ranking.slug}#produto-${produto.id}`
          : null,
        lojaId: oferta.lojaId,
        lojaNome: loja.nome,
        termoBusca: oferta.termoBusca,
        urlAfiliado: oferta.urlAfiliado ?? null,
        urlResolvida: resolvido.url,
        statusLink: oferta.statusLink,
        tipoLinkResolvido: resolvido.tipoLink,
        valido,
        motivoErro,
        verificadoEm: produto.atualizadoEm,
      })
    }
  }

  return registros
}

export function auditarLinksAfiliados(): AuditoriaLinksResultado {
  const registros = listarLinksAfiliados()
  const alertas: AuditoriaLinksResultado["alertas"] = []
  const mapaLojas = new Map<LojaId, CoberturaPorLoja>()

  let totalConfigurados = 0
  let totalPendentes = 0
  let totalInvalidos = 0

  for (const reg of registros) {
    let entry = mapaLojas.get(reg.lojaId)
    if (!entry) {
      entry = {
        lojaId: reg.lojaId,
        lojaNome: reg.lojaNome,
        total: 0,
        configurados: 0,
        pendentes: 0,
        invalidos: 0,
        percentualCobertura: 0,
      }
      mapaLojas.set(reg.lojaId, entry)
    }

    entry.total += 1
    if (!reg.valido) {
      entry.invalidos += 1
      totalInvalidos += 1
      alertas.push({
        produtoId: reg.produtoId,
        lojaId: reg.lojaId,
        motivo: reg.motivoErro ?? "URL de afiliado inválida.",
      })
    } else if (reg.tipoLinkResolvido === "afiliado_direto") {
      entry.configurados += 1
      totalConfigurados += 1
    } else {
      entry.pendentes += 1
      totalPendentes += 1
    }
  }

  const porLoja = Array.from(mapaLojas.values()).map((l) => ({
    ...l,
    percentualCobertura:
      l.total > 0 ? Math.round((l.configurados / l.total) * 100) : 0,
  }))

  const totalOfertas = registros.length
  return {
    geradoEm: new Date().toISOString(),
    totalOfertas,
    totalConfigurados,
    totalPendentes,
    totalInvalidos,
    percentualGeral:
      totalOfertas > 0
        ? Math.round((totalConfigurados / totalOfertas) * 100)
        : 0,
    porLoja,
    alertas,
  }
}
