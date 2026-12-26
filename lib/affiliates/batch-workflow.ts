import { produtos } from "@/data/produtos"
import { construirUrlBuscaOficial, validarUrlLoja } from "@/lib/affiliates"
import type { LojaId } from "@/lib/validators/catalogo"

export type ItemLotePendente = {
  indice: number
  produtoId: string
  produtoNome: string
  categoriaSlug: string
  urlOficial: string
}

export type BlocoLotePendente = {
  numero: number
  inicio: number
  fim: number
  itens: ItemLotePendente[]
  urlsTexto: string
}

export type LotePendentesResult = {
  lojaId: LojaId
  totalPendentes: number
  tamanhoBloco: number
  incluirConfigurados: boolean
  itens: ItemLotePendente[]
  blocos: BlocoLotePendente[]
}

export type AtualizacaoLinkLote = {
  produtoId: string
  lojaId: LojaId
  urlAfiliado: string
}

export type ResultadoRetornoLote = {
  valido: boolean
  modoDetectado: "posicional" | "explicito" | "vazio"
  totalLidos: number
  validas: number
  invalidas: number
  atualizacoes: AtualizacaoLinkLote[]
  erros: string[]
  snippetTs: string
  snippetCsv: string
}

export function gerarLotePendentesLoja(
  lojaId: LojaId,
  tamanhoBloco = 25,
  opcoes?: { incluirConfigurados?: boolean }
): LotePendentesResult {
  const safeSize = Math.max(1, Math.min(100, Math.floor(tamanhoBloco)))
  const incluirConfigurados = Boolean(opcoes?.incluirConfigurados)
  const itens: ItemLotePendente[] = []

  for (const produto of produtos) {
    const oferta = produto.ofertas.find((o) => o.lojaId === lojaId)
    const jaConfigurado =
      oferta &&
      oferta.statusLink === "afiliado_configurado" &&
      Boolean(oferta.urlAfiliado?.trim())
    if (jaConfigurado && !incluirConfigurados) continue

    const termo =
      oferta?.termoBusca ?? produto.ofertas[0]?.termoBusca ?? produto.nome
    itens.push({
      indice: itens.length + 1,
      produtoId: produto.id,
      produtoNome: produto.nome,
      categoriaSlug: produto.categoriaSlug,
      urlOficial: construirUrlBuscaOficial(lojaId, termo),
    })
  }

  const blocos: BlocoLotePendente[] = []
  for (let i = 0; i < itens.length; i += safeSize) {
    const slice = itens.slice(i, i + safeSize)
    blocos.push({
      numero: blocos.length + 1,
      inicio: i + 1,
      fim: i + slice.length,
      itens: slice,
      urlsTexto: slice.map((item) => item.urlOficial).join("\n"),
    })
  }

  return {
    lojaId,
    totalPendentes: itens.length,
    tamanhoBloco: safeSize,
    incluirConfigurados,
    itens,
    blocos,
  }
}

export function gerarLoteMigracaoLoja(
  lojaId: LojaId,
  tamanhoBloco = 25
): LotePendentesResult {
  return gerarLotePendentesLoja(lojaId, tamanhoBloco, {
    incluirConfigurados: true,
  })
}

export function processarRetornoLoteLinks(
  lojaId: LojaId,
  produtoIdsNaOrdem: string[],
  textoBruto: string
): ResultadoRetornoLote {
  const linhas = textoBruto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("#") && !l.startsWith("//"))

  if (linhas.length === 0) {
    return {
      valido: false,
      modoDetectado: "vazio",
      totalLidos: 0,
      validas: 0,
      invalidas: 0,
      atualizacoes: [],
      erros: ["Cole ao menos 1 URL gerada pelo painel oficial da loja."],
      snippetTs: "",
      snippetCsv: "",
    }
  }

  const produtosSet = new Set(produtos.map((p) => p.id))
  const modoExplicito = linhas.some((l) => /^[a-z0-9-]+\s*[;,\t]\s*https?:\/\//i.test(l))
  const modoDetectado = modoExplicito ? "explicito" : "posicional"

  const erros: string[] = []
  const atualizacoes: AtualizacaoLinkLote[] = []
  const vistos = new Set<string>()

  if (!modoExplicito && linhas.length > produtoIdsNaOrdem.length) {
    erros.push(
      `Foram coladas ${linhas.length} URLs, mas este lote possui apenas ${produtoIdsNaOrdem.length} produtos na ordem esperada.`
    )
  }

  linhas.forEach((linha, idx) => {
    let produtoId = ""
    let url = ""

    if (modoExplicito) {
      const match = linha.match(/^([a-z0-9-]+)\s*[;,\t]\s*(.+)$/i)
      if (!match) {
        erros.push(
          `Linha ${idx + 1}: formato inválido. Use "produtoId;https://..." ou cole apenas URLs puras na ordem do lote.`
        )
        return
      }
      produtoId = match[1].trim()
      url = match[2].trim()
    } else {
      produtoId = produtoIdsNaOrdem[idx] ?? ""
      url = linha
      if (!produtoId) return
    }

    if (!produtosSet.has(produtoId)) {
      erros.push(`Linha ${idx + 1}: produto "${produtoId}" não existe em data/produtos.ts.`)
      return
    }

    if (vistos.has(produtoId)) {
      erros.push(`Linha ${idx + 1}: produto duplicado "${produtoId}" no mesmo lote.`)
      return
    }
    vistos.add(produtoId)

    const check = validarUrlLoja(url, lojaId)
    if (!check.valido) {
      erros.push(
        `Linha ${idx + 1} (${produtoId}): ${check.motivo ?? "URL inválida para a loja."}`
      )
      return
    }

    atualizacoes.push({
      produtoId,
      lojaId,
      urlAfiliado: url,
    })
  })

  const snippetTs = atualizacoes
    .map(
      (u) =>
        `  "${u.produtoId}": {\n    ${u.lojaId}: ${JSON.stringify(u.urlAfiliado)},\n  },`
    )
    .join("\n")

  const snippetCsv = [
    "produtoId;lojaId;urlAfiliado",
    ...atualizacoes.map((u) => `${u.produtoId};${u.lojaId};${u.urlAfiliado}`),
  ].join("\n")

  return {
    valido: erros.length === 0 && atualizacoes.length > 0,
    modoDetectado,
    totalLidos: linhas.length,
    validas: atualizacoes.length,
    invalidas: erros.length,
    atualizacoes,
    erros,
    snippetTs,
    snippetCsv,
  }
}

export function aplicarAtualizacoesNoArquivoLinks(
  conteudoAtual: string,
  atualizacoes: AtualizacaoLinkLote[]
): {
  conteudo: string
  aplicados: number
  naoEncontrados: string[]
} {
  let conteudo = conteudoAtual
  let aplicados = 0
  const naoEncontrados: string[] = []

  for (const item of atualizacoes) {
    const escapedId = item.produtoId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const blockRegex = new RegExp(
      `("${escapedId}"\\s*:\\s*\\{[^}]*\\})`,
      "m"
    )
    const match = conteudo.match(blockRegex)
    if (!match) {
      naoEncontrados.push(item.produtoId)
      continue
    }

    const originalBlock = match[1]
    const keyRegex = new RegExp(`(${item.lojaId}\\s*:\\s*)"([^"]*)"`)
    const safeUrlLiteral = JSON.stringify(item.urlAfiliado)

    let updatedBlock: string
    if (keyRegex.test(originalBlock)) {
      updatedBlock = originalBlock.replace(keyRegex, `$1${safeUrlLiteral}`)
    } else if (originalBlock.includes("\n")) {
      updatedBlock = originalBlock.replace(
        /\n(\s*)\}$/,
        `\n    ${item.lojaId}: ${safeUrlLiteral},\n$1}`
      )
    } else {
      updatedBlock = originalBlock.replace(
        /\s*\}$/,
        `, ${item.lojaId}: ${safeUrlLiteral} }`
      )
    }

    conteudo = conteudo.replace(originalBlock, updatedBlock)
    aplicados += 1
  }

  return { conteudo, aplicados, naoEncontrados }
}
