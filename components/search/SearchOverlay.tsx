"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, Search, Sparkles, X } from "lucide-react"

export type SearchIndexItem = {
  tipo:
    | "Produto"
    | "Departamento"
    | "Tipo de produto"
    | "Ranking"
    | "Guia"
    | "Comparativo"
    | "Categoria"
    | "Comparação múltipla"
    | "Por necessidade"
    | "Por orçamento"
    | "Alternativas"
    | "Análise técnica"
    | "Seleção editorial"
  titulo: string
  href: string
  detalhe: string
}

const QUICK_SCENARIOS = [
  {
    label: "Notebook para estudar",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    label: "Apartamento pequeno",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
  },
  {
    label: "Air fryer por orçamento",
    href: "/orcamento/air-fryers-entrada-intermediaria-e-oven",
  },
  {
    label: "Alternativas ao Galaxy A55",
    href: "/alternativas/alternativas-samsung-galaxy-a55-5g",
  },
  {
    label: "Volta às aulas",
    href: "/selecoes/volta-as-aulas-e-faculdade",
  },
  {
    label: "Filtrar todos os produtos",
    href: "/explorar",
  },
]

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

function getTipoBadgeClass(tipo: SearchIndexItem["tipo"]): string {
  switch (tipo) {
    case "Produto":
      return "bg-accent text-accent-foreground"
    case "Ranking":
      return "bg-warning-soft text-warning"
    case "Departamento":
    case "Categoria":
    case "Tipo de produto":
      return "bg-positive-soft text-positive"
    case "Por necessidade":
    case "Seleção editorial":
      return "bg-attention-soft text-attention"
    default:
      return "bg-surface-elevated text-muted-foreground"
  }
}

export function SearchOverlay({
  open,
  onClose,
  items,
}: {
  open: boolean
  onClose: () => void
  items: SearchIndexItem[]
}) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 10)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  const filtered = useMemo(() => {
    const clean = normalizeText(query)
    if (!clean) return items.slice(0, 6)
    const tokens = clean.split(/\s+/).filter(Boolean)
    return items
      .filter((item) => {
        const hay = normalizeText(`${item.titulo} ${item.tipo} ${item.detalhe}`)
        return tokens.every((t) => hay.includes(t))
      })
      .slice(0, 8)
  }, [items, query])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      inputRef.current?.focus()
      return
    }
    onClose()
    router.push(`/buscar?q=${encodeURIComponent(trimmed)}#resultados-busca`)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar produtos, rankings e guias"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-12 pb-6 backdrop-blur-sm sm:pt-20"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-border bg-card px-4 py-3"
        >
          <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que você procura? Ex: air fryer, notebook, fone..."
            aria-label="Pesquisar no Crivo Certo"
            className="h-11 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[70vh] overflow-y-auto p-5">
          {!query.trim() && (
            <div className="mb-5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                Sugestões populares
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_SCENARIOS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-subtle px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {query.trim()
                ? `Sugestões rápidas (${filtered.length})`
                : "Em destaque no catálogo"}
            </span>
            <Link
              href={
                query.trim()
                  ? `/buscar?q=${encodeURIComponent(query.trim())}#resultados-busca`
                  : "/buscar"
              }
              onClick={onClose}
              className="text-xs font-semibold text-primary hover:underline underline-offset-4"
            >
              Ver busca completa →
            </Link>
          </div>

          {filtered.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Nenhuma sugestão rápida para &ldquo;{query.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  const trimmed = query.trim()
                  onClose()
                  router.push(
                    `/buscar?q=${encodeURIComponent(trimmed)}#resultados-busca`
                  )
                }}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Buscar em todos os produtos e fichas
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="mt-2 space-y-1">
              {filtered.map((item) => (
                <li key={`${item.tipo}-${item.href}-${item.titulo}`}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex min-h-[48px] items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-elevated"
                  >
                    <div className="min-w-0">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${getTipoBadgeClass(item.tipo)}`}
                      >
                        {item.tipo}
                      </span>
                      <div className="font-heading mt-1 text-sm font-bold leading-snug text-foreground group-hover:text-primary">
                        {item.titulo}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        {item.detalhe}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
