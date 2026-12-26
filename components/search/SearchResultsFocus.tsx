"use client"

import { useEffect } from "react"

export const FOCUS_SEARCH_RESULTS_EVENT = "crivo:focus-search-results"

export function focusSearchResultsElement() {
  const el = document.getElementById("resultados-busca")
  if (!el) return

  if (
    document.activeElement instanceof HTMLElement &&
    document.activeElement !== el
  ) {
    document.activeElement.blur()
  }

  el.scrollIntoView({ behavior: "smooth", block: "start" })
  el.focus({ preventScroll: true })
}

export function SearchResultsFocus({ query }: { query: string }) {
  useEffect(() => {
    if (!query.trim()) return
    const raf = window.requestAnimationFrame(() => {
      focusSearchResultsElement()
    })
    return () => window.cancelAnimationFrame(raf)
  }, [query])

  useEffect(() => {
    const handler = () => focusSearchResultsElement()
    window.addEventListener(FOCUS_SEARCH_RESULTS_EVENT, handler)
    return () => window.removeEventListener(FOCUS_SEARCH_RESULTS_EVENT, handler)
  }, [])

  return null
}
