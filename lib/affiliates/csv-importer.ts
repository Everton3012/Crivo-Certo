import { z } from "zod"
import { getProvider } from "@/lib/affiliates/providers/registry"
import { getProdutoById, getTodasCategorias } from "@/lib/catalogo"
import {
  getDepartamentoBySlug,
  getTipoProdutoBySlug,
} from "@/lib/discovery"
import { LojaIdSchema, type FaixaPrecoReferencia } from "@/lib/validators/catalogo"

export const CSV_SAMPLE_TEMPLATE = [
  "produtoId;lojaId;urlAfiliado;termoBusca;nome;marca;modelo;categoriaSlug;fonteEspecificacoes",
  "mondial-afn-40-bi;mercadolivre;https://meli.la/EXEMPLO-REAL;Air Fryer Mondial AFN-40-BI;Mondial Family AFN-40-BI 4L;Mondial;AFN-40-BI;casa-e-cozinha;Ficha técnica oficial Mondial",
  "mondial-afn-40-bi;amazon;https://www.amazon.com.br/dp/B000000000;Air Fryer Mondial AFN-40-BI;Mondial Family AFN-40-BI 4L;Mondial;AFN-40-BI;casa-e-cozinha;Ficha técnica oficial Mondial",
].join("\n")

const CsvRowSchema = z.object({
  produtoId: z.string().regex(/^[a-z0-9-]+$/),
  lojaId: LojaIdSchema,
  urlAfiliado: z.string().url().optional(),
  termoBusca: z.string().min(2).optional(),
  nome: z.string().min(2).optional(),
  marca: z.string().min(1).optional(),
  modelo: z.string().min(1).optional(),
  categoriaSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  departamentoSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  tipoProdutoSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
  nivelContextualSlug: z.string().regex(/^[a-z0-9_-]+$/).optional(),
  fonteEspecificacoes: z.string().min(3).optional(),
  precoRefMin: z.string().optional(),
  precoRefMax: z.string().optional(),
  precoRefFonte: z.string().min(3).optional(),
})

function parseBrlInput(raw?: string): number | null {
  if (!raw?.trim()) return null
  const normalized = raw
    .replace(/R\$/gi, "")
    .replace(/\s+/g, "")
    .replace(/\.(?=\d{3}(?:[,.]|$))/g, "")
    .replace(",", ".")
  const value = Number(normalized)
  return Number.isFinite(value) && value > 0 ? value : null
}

export type CsvImportItem = {
  linha: number
  produtoId: string
  lojaId: string
  acao: "atualizar_oferta" | "novo_rascunho"
  valido: boolean
  duplicado: boolean
  erros: string[]
  avisos: string[]
  payload?: {
    produtoId: string
    lojaId: string
    termoBusca: string
    urlAfiliado?: string
    statusLink: "afiliado_configurado" | "busca_oficial_pendente"
    statusPublicacao: "rascunho"
    origem: "csv_import"
    atualizadoEm: string
    nome?: string
    marca?: string
    modelo?: string
    categoriaSlug?: string
    departamentoSlug?: string
    tipoProdutoSlug?: string
    nivelContextualSlug?: string
    fonteEspecificacoes?: string
    faixaPrecoReferencia?: FaixaPrecoReferencia
  }
}

export type CsvImportResult = {
  delimitadorDetectado: "," | ";"
  totalLinhas: number
  validas: number
  invalidas: number
  duplicadas: number
  itens: CsvImportItem[]
  snippetJson: string
}

function parseCsvLine(line: string, delimiter: "," | ";"): string[] {
  const result: string[] = []
  let current = ""
  let inQuotes = false

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim())
      current = ""
    } else {
      current += ch
    }
  }
  result.push(current.trim())
  return result
}

export function importarCsvAfiliados(csvBruto: string): CsvImportResult {
  const clean = csvBruto.replace(/^\uFEFF/, "").trim()
  if (!clean) {
    return {
      delimitadorDetectado: ";",
      totalLinhas: 0,
      validas: 0,
      invalidas: 0,
      duplicadas: 0,
      itens: [],
      snippetJson: "[]",
    }
  }

  const lines = clean
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  if (lines.length < 2) {
    return {
      delimitadorDetectado: lines[0]?.includes(";") ? ";" : ",",
      totalLinhas: 0,
      validas: 0,
      invalidas: 1,
      duplicadas: 0,
      itens: [
        {
          linha: 1,
          produtoId: "-",
          lojaId: "-",
          acao: "atualizar_oferta",
          valido: false,
          duplicado: false,
          erros: ["Envie um cabeçalho e ao menos uma linha de dados."],
          avisos: [],
        },
      ],
      snippetJson: "[]",
    }
  }

  const headerLine = lines[0]
  const delimiter: "," | ";" =
    (headerLine.match(/;/g)?.length ?? 0) >= (headerLine.match(/,/g)?.length ?? 0)
      ? ";"
      : ","

  const headers = parseCsvLine(headerLine, delimiter).map((h) => h.trim())
  const categoriasValidas = new Set(getTodasCategorias().map((c) => c.slug))
  const seenKeys = new Set<string>()
  const hoje = new Date().toISOString().slice(0, 10)
  const itens: CsvImportItem[] = []

  for (let i = 1; i < lines.length; i += 1) {
    const values = parseCsvLine(lines[i], delimiter)
    const raw: Record<string, string | undefined> = {}
    headers.forEach((h, idx) => {
      const val = values[idx]?.trim()
      raw[h] = val ? val : undefined
    })

    const erros: string[] = []
    const avisos: string[] = []
    const parsed = CsvRowSchema.safeParse(raw)

    const prodId = raw.produtoId ?? "(vazio)"
    const lojaIdStr = raw.lojaId ?? "(vazio)"
    const dedupeKey = `${prodId}::${lojaIdStr}`
    const duplicado = seenKeys.has(dedupeKey)
    seenKeys.add(dedupeKey)

    if (duplicado) {
      erros.push(`Linha duplicada para (${prodId}, ${lojaIdStr}).`)
    }

    if (!parsed.success) {
      erros.push(
        ...parsed.error.issues.map(
          (issue) => `${issue.path.join(".") || "campo"}: ${issue.message}`
        )
      )
      itens.push({
        linha: i + 1,
        produtoId: prodId,
        lojaId: lojaIdStr,
        acao: "atualizar_oferta",
        valido: false,
        duplicado,
        erros,
        avisos,
      })
      continue
    }

    const row = parsed.data
    const existente = getProdutoById(row.produtoId)
    const acao = existente ? "atualizar_oferta" : "novo_rascunho"

    if (row.urlAfiliado) {
      const provider = getProvider(row.lojaId)
      const check = provider.validateAffiliateUrl(row.urlAfiliado)
      if (!check.valido) {
        erros.push(check.motivo ?? "URL inválida para a loja.")
      }
    } else {
      avisos.push("Sem urlAfiliado — será mantido fallback de busca oficial.")
    }

    if (row.departamentoSlug && !getDepartamentoBySlug(row.departamentoSlug)) {
      erros.push(`Departamento inexistente: ${row.departamentoSlug}.`)
    }
    if (row.tipoProdutoSlug) {
      const tipo = getTipoProdutoBySlug(row.tipoProdutoSlug)
      if (!tipo) {
        erros.push(`Tipo de produto inexistente: ${row.tipoProdutoSlug}.`)
      } else if (
        row.nivelContextualSlug &&
        !tipo.escalaNiveis.some((n) => n.slug === row.nivelContextualSlug)
      ) {
        erros.push(
          `Nível "${row.nivelContextualSlug}" não pertence à escala de "${tipo.slug}".`
        )
      }
    }

    if (!existente) {
      if (!row.nome || !row.marca || !row.modelo || !row.categoriaSlug) {
        avisos.push(
          "Produto novo incompleto: informe nome, marca, modelo e categoriaSlug antes de adicionar em data/produtos.ts."
        )
      }
      if (row.categoriaSlug && !categoriasValidas.has(row.categoriaSlug)) {
        erros.push(`Categoria inexistente: ${row.categoriaSlug}.`)
      }
      if (!row.fonteEspecificacoes) {
        avisos.push("Informe fonteEspecificacoes oficial do fabricante.")
      }
    }

    let faixaPrecoReferencia: FaixaPrecoReferencia | undefined
    if (row.precoRefMin || row.precoRefMax) {
      const minBrl = parseBrlInput(row.precoRefMin)
      const maxBrl = parseBrlInput(row.precoRefMax)
      if (minBrl === null || maxBrl === null) {
        erros.push(
          "precoRefMin e precoRefMax devem ser números positivos válidos quando informados."
        )
      } else if (maxBrl < minBrl) {
        erros.push("precoRefMax deve ser maior ou igual a precoRefMin.")
      } else {
        faixaPrecoReferencia = {
          minBrl,
          maxBrl,
          verificadoEm: hoje,
          fonte: row.precoRefFonte ?? "Pesquisa manual nas lojas parceiras",
        }
      }
    }

    const valido = erros.length === 0
    itens.push({
      linha: i + 1,
      produtoId: row.produtoId,
      lojaId: row.lojaId,
      acao,
      valido,
      duplicado,
      erros,
      avisos,
      payload: valido
        ? {
            produtoId: row.produtoId,
            lojaId: row.lojaId,
            termoBusca: row.termoBusca ?? existente?.nome ?? row.nome ?? row.produtoId,
            urlAfiliado: row.urlAfiliado,
            statusLink: row.urlAfiliado
              ? "afiliado_configurado"
              : "busca_oficial_pendente",
            statusPublicacao: "rascunho",
            origem: "csv_import",
            atualizadoEm: hoje,
            nome: row.nome,
            marca: row.marca,
            modelo: row.modelo,
            categoriaSlug: row.categoriaSlug,
            departamentoSlug: row.departamentoSlug,
            tipoProdutoSlug: row.tipoProdutoSlug,
            nivelContextualSlug: row.nivelContextualSlug,
            fonteEspecificacoes: row.fonteEspecificacoes,
            ...(faixaPrecoReferencia ? { faixaPrecoReferencia } : {}),
          }
        : undefined,
    })
  }

  const validPayloads = itens
    .filter((item) => item.valido && item.payload)
    .map((item) => item.payload)

  return {
    delimitadorDetectado: delimiter,
    totalLinhas: itens.length,
    validas: itens.filter((i) => i.valido).length,
    invalidas: itens.filter((i) => !i.valido).length,
    duplicadas: itens.filter((i) => i.duplicado).length,
    itens,
    snippetJson: JSON.stringify(validPayloads, null, 2),
  }
}
