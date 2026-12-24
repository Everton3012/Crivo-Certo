import {
  fetchJsonWithTimeout,
  type IntegrationStatusItem,
} from "@/lib/integrations/types"

export type EditorialImageAsset = {
  id: string
  url: string
  alt: string
  width: number
  height: number
  photographer: string
  photographerUrl: string
  sourceName: "Pexels" | "Unsplash"
  sourceUrl: string
  editorialOnly: true
}

export type EditorialImageSearchResult =
  | {
      status: "ok"
      provider: "pexels" | "unsplash"
      items: EditorialImageAsset[]
    }
  | {
      status: "pending_credentials" | "error"
      provider: "none" | "pexels" | "unsplash"
      items: []
      message: string
    }

type PexelsResponse = {
  photos?: Array<{
    id: number
    width: number
    height: number
    url: string
    alt?: string
    photographer: string
    photographer_url: string
    src?: { large?: string; medium?: string }
  }>
}

type UnsplashResponse = {
  results?: Array<{
    id: string
    width: number
    height: number
    alt_description?: string | null
    urls?: { regular?: string; small?: string }
    links?: { html?: string }
    user?: { name?: string; links?: { html?: string } }
  }>
}

export function getEditorialMediaStatusReport(
  env: Record<string, string | undefined> = process.env
): IntegrationStatusItem[] {
  const hasPexels = Boolean(env.PEXELS_API_KEY?.trim())
  const hasUnsplash = Boolean(env.UNSPLASH_ACCESS_KEY?.trim())

  return [
    {
      id: "pexels-editorial-media",
      nome: "Pexels API (Somente banners editoriais)",
      categoria: "midia_editorial",
      prioridade: "OPCIONAL",
      status: hasPexels ? "ativo" : "pending_credentials",
      custo: "Gratuita (200 req/hora · 20.000/mês)",
      autenticacao: "API Key (server-side)",
      resumo: hasPexels
        ? "Chave configurada para buscar imagens editoriais de ambientação com atribuição obrigatória."
        : "Não configurada. O portal usa fichas técnicas ilustradas por categoria sem depender desta API.",
      variaveisEnv: ["PEXELS_API_KEY"],
      observacao:
        "Uso estritamente editorial (capas/ambientação). NUNCA apresentar como foto real de produto específico.",
    },
    {
      id: "unsplash-editorial-media",
      nome: "Unsplash API (Somente banners editoriais)",
      categoria: "midia_editorial",
      prioridade: "OPCIONAL",
      status: hasUnsplash ? "ativo" : "pending_credentials",
      custo: "Gratuita (50 req/hora demo · 5.000/hora prod)",
      autenticacao: "Access Key (server-side)",
      resumo: hasUnsplash
        ? "Chave configurada para imagens editoriais com hotlink oficial e atribuição ao fotógrafo."
        : "Não configurada. Fallback seguro para cartões editoriais por categoria.",
      variaveisEnv: ["UNSPLASH_ACCESS_KEY"],
      observacao:
        "Uso estritamente editorial (capas/ambientação). NUNCA apresentar como foto real de produto específico.",
    },
  ]
}

export async function searchEditorialImages(
  query: string,
  env: Record<string, string | undefined> = process.env,
  limit = 6
): Promise<EditorialImageSearchResult> {
  const cleanQuery = query.trim()
  if (!cleanQuery) {
    return {
      status: "error",
      provider: "none",
      items: [],
      message: "Informe um termo editorial para pesquisa de imagem.",
    }
  }

  const safeLimit = Math.min(Math.max(limit, 1), 12)
  const pexelsKey = env.PEXELS_API_KEY?.trim()
  const unsplashKey = env.UNSPLASH_ACCESS_KEY?.trim()

  if (pexelsKey) {
    const endpoint = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
      cleanQuery
    )}&per_page=${safeLimit}&locale=pt-BR`
    const result = await fetchJsonWithTimeout<PexelsResponse>(endpoint, {
      headers: { Authorization: pexelsKey },
      next: { revalidate: 3600 },
    } as RequestInit)

    if (!result.ok) {
      return {
        status: "error",
        provider: "pexels",
        items: [],
        message: result.error,
      }
    }

    const items: EditorialImageAsset[] = []
    for (const photo of result.data.photos ?? []) {
      const url = photo.src?.large ?? photo.src?.medium
      if (!url) continue
      items.push({
        id: `pexels-${photo.id}`,
        url,
        alt: photo.alt?.trim() || cleanQuery,
        width: photo.width,
        height: photo.height,
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url,
        sourceName: "Pexels",
        sourceUrl: photo.url,
        editorialOnly: true,
      })
    }

    return { status: "ok", provider: "pexels", items }
  }

  if (unsplashKey) {
    const endpoint = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      cleanQuery
    )}&per_page=${safeLimit}&lang=pt`
    const result = await fetchJsonWithTimeout<UnsplashResponse>(endpoint, {
      headers: { Authorization: `Client-ID ${unsplashKey}` },
      next: { revalidate: 3600 },
    } as RequestInit)

    if (!result.ok) {
      return {
        status: "error",
        provider: "unsplash",
        items: [],
        message: result.error,
      }
    }

    const items: EditorialImageAsset[] = []
    for (const photo of result.data.results ?? []) {
      const url = photo.urls?.regular ?? photo.urls?.small
      if (!url) continue
      items.push({
        id: `unsplash-${photo.id}`,
        url,
        alt: photo.alt_description?.trim() || cleanQuery,
        width: photo.width,
        height: photo.height,
        photographer: photo.user?.name?.trim() || "Autor Unsplash",
        photographerUrl: photo.user?.links?.html || "https://unsplash.com/",
        sourceName: "Unsplash",
        sourceUrl: photo.links?.html || "https://unsplash.com/",
        editorialOnly: true,
      })
    }

    return { status: "ok", provider: "unsplash", items }
  }

  return {
    status: "pending_credentials",
    provider: "none",
    items: [],
    message:
      "Nenhuma API de imagem editorial configurada (PEXELS_API_KEY ou UNSPLASH_ACCESS_KEY). Usando fichas técnicas ilustradas por categoria.",
  }
}
