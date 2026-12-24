"use client"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    adsbygoogle?: Array<Record<string, unknown>>
  }
}

export function trackAffiliateClick(params: {
  produtoId: string
  produtoNome: string
  lojaId: string
  tipoLink: "afiliado_direto" | "busca_oficial"
  contexto?: string
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return
  }

  window.gtag("event", "affiliate_click", {
    item_id: params.produtoId,
    item_name: params.produtoNome,
    store_id: params.lojaId,
    link_type: params.tipoLink,
    page_context: params.contexto ?? "ranking",
  })
}

export function trackSearch(termo: string, resultados: number) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return
  }

  window.gtag("event", "search", {
    search_term: termo,
    results_count: resultados,
  })
}
