"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, Search, X } from "lucide-react"

export type SearchIndexItem = {
  tipo:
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
    label: "Apartamento pequeno",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
  },
  {
    label: "Estudar com foco",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    label: "Alternativas ao Galaxy A55",
    href: "/alternativas/alternativas-samsung-galaxy-a55-5g",
  },
  {
    label: "Air fryers por patamar",
    href: "/orcamento/air-fryers-entrada-intermediaria-e-oven",
  },
  {
    label: "Volta às aulas",
    href: "/selecoes/volta-as-aulas-e-faculdade",
  },
]

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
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
    return items
      .filter((item) =>
        normalizeText(`${item.titulo} ${item.tipo} ${item.detalhe}`).includes(
          clean
        )
      )
      .slice(0, 8)
  }, [items, query])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    onClose()
    router.push(trimmed ? `/buscar?q=${encodeURIComponent(trimmed)}` : "/buscar")
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar no acervo editorial"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111111]/65 px-4 pt-12 pb-6 backdrop-blur-[1px] sm:pt-20"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-2xl border-2 border-[#111111] bg-[#F7F5F0]">
        {/* Campo de busca */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-[#111111] bg-white px-4 py-3"
        >
          <Search className="size-4 shrink-0 text-[#52504B]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar produto, ranking, comparativo ou dúvida..."
            aria-label="Pesquisar no Crivo Certo"
            className="h-10 w-full bg-transparent text-base text-[#111111] placeholder:text-[#6B6861] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="inline-flex size-10 shrink-0 items-center justify-center border border-[#D6D1C7] text-[#111111] hover:border-[#111111]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </form>

        {/* Sugestões / Resultados instantâneos */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          {!query.trim() && (
            <div className="mb-6">
              <div className="rubric text-[#52504B]">Atalhos por necessidade</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_SCENARIOS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="inline-flex min-h-[38px] items-center border border-[#D6D1C7] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-b border-[#D6D1C7] pb-2">
            <span className="rubric text-[#52504B]">
              {query.trim()
                ? `Correspondências no índice (${filtered.length})`
                : "Destaques do acervo"}
            </span>
            <Link
              href={
                query.trim()
                  ? `/buscar?q=${encodeURIComponent(query.trim())}`
                  : "/buscar"
              }
              onClick={onClose}
              className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#A63429] hover:underline underline-offset-4"
            >
              Busca completa (47 modelos) →
            </Link>
          </div>

          {filtered.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-[#52504B]">
                Nenhum título no índice para &ldquo;{query.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  const trimmed = query.trim()
                  onClose()
                  router.push(`/buscar?q=${encodeURIComponent(trimmed)}`)
                }}
                className="font-mono-tech mt-3 inline-flex min-h-[44px] items-center gap-2 border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] hover:bg-[#A63429] hover:border-[#A63429]"
              >
                Pesquisar nos produtos e fichas técnicas
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#D6D1C7]">
              {filtered.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex min-h-[48px] items-center justify-between gap-4 py-3 transition-colors hover:bg-[#EDEAE2]/60"
                  >
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A63429]">
                        {item.tipo}
                      </span>
                      <div className="font-editorial text-lg font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                        {item.titulo}
                      </div>
                      <div className="text-xs text-[#52504B]">{item.detalhe}</div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-[#52504B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#111111]"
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
