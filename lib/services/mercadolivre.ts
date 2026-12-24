import { MlSearchResponseSchema, type MlItem, type Produto } from "@/lib/validators/produto"
import { normalizarProdutoMl } from "@/lib/normalizers/produto"

const ML_BASE = "https://api.mercadolibre.com"
const REQUEST_TIMEOUT_MS = 5000

export type BuscaMlResultado = {
  items: Produto[]
  status: "ok" | "unconfigured" | "error"
  message?: string
}

function buildHeaders(accessToken?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
  }

  if (accessToken && accessToken.trim().length > 0) {
    headers.Authorization = `Bearer ${accessToken.trim()}`
  }

  return headers
}

async function fetchJson(url: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  const text = await res.text()

  if (!res.ok) {
    throw new Error(
      `MercadoLivre API erro: ${res.status} ${res.statusText} | body: ${text.slice(0, 200)}`
    )
  }

  try {
    return JSON.parse(text)
  } catch {
    throw new Error(
      `MercadoLivre API retornou não-JSON | body: ${text.slice(0, 200)}`
    )
  }
}

export async function buscarProdutosMl(
  query: string,
  limit = 12
): Promise<MlItem[]> {
  const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 50)
  const accessToken = process.env.MERCADOLIVRE_ACCESS_TOKEN
  const headers = buildHeaders(accessToken)

  const url = new URL(`${ML_BASE}/sites/MLB/search`)
  url.searchParams.set("q", query)
  url.searchParams.set("limit", String(safeLimit))

  const json = await fetchJson(url.toString(), {
    next: { revalidate: 60 * 30 },
    headers,
  })

  const parsed = MlSearchResponseSchema.safeParse(json)
  if (!parsed.success) {
    throw new Error("Resposta da API do Mercado Livre fora do schema esperado")
  }

  return parsed.data.results
}

export async function buscarProdutosMlSeguro(
  query: string,
  limit = 12
): Promise<BuscaMlResultado> {
  const accessToken = process.env.MERCADOLIVRE_ACCESS_TOKEN?.trim()

  if (!accessToken) {
    return {
      items: [],
      status: "unconfigured",
      message:
        "MERCADOLIVRE_ACCESS_TOKEN não configurado. Usando apenas o catálogo editorial validado.",
    }
  }

  try {
    const rawItems = await buscarProdutosMl(query, limit)
    return {
      items: rawItems.map(normalizarProdutoMl),
      status: "ok",
    }
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Falha desconhecida ao consultar API do Mercado Livre"
    return {
      items: [],
      status: "error",
      message,
    }
  }
}
