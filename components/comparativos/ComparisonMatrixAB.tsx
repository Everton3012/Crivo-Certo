"use client"

import { useMemo, useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import type { LinhaComparativo } from "@/lib/validators/catalogo"
import { cn } from "@/lib/utils"

type ComparisonMatrixABProps = {
  opcaoANome: string
  opcaoBNome: string
  tabela: LinhaComparativo[]
}

function normalizeForCompare(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
}

export function ComparisonMatrixAB({
  opcaoANome,
  opcaoBNome,
  tabela,
}: ComparisonMatrixABProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const [mobileFocus, setMobileFocus] = useState<"ambos" | "a" | "b">("ambos")

  const rows = useMemo(() => {
    const annotated = tabela.map((row) => ({
      ...row,
      differs:
        normalizeForCompare(row.opcaoA) !== normalizeForCompare(row.opcaoB),
    }))
    if (!onlyDifferences) return annotated
    const filtered = annotated.filter((r) => r.differs)
    return filtered.length > 0 ? filtered : annotated
  }, [tabela, onlyDifferences])

  const identicalCount = tabela.filter(
    (row) => normalizeForCompare(row.opcaoA) === normalizeForCompare(row.opcaoB)
  ).length

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      {/* Controles de decisão */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
        <button
          type="button"
          role="switch"
          aria-checked={onlyDifferences}
          onClick={() => setOnlyDifferences((prev) => !prev)}
          className={cn(
            "inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
            onlyDifferences
              ? "border-[#2563EB] bg-[#2563EB] text-white"
              : "border-slate-200 bg-white text-[#1F2937] hover:border-[#2563EB]"
          )}
        >
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Mostrar somente diferenças
        </button>

        {/* Seletor de foco no mobile (<sm) */}
        <div
          role="group"
          aria-label="Modo de exibição no celular"
          className="inline-flex overflow-hidden rounded-xl border border-slate-200 bg-white sm:hidden"
        >
          {(
            [
              { id: "ambos", label: "A vs B" },
              { id: "a", label: "Só A" },
              { id: "b", label: "Só B" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMobileFocus(mode.id)}
              className={cn(
                "min-h-[38px] px-3 text-xs font-semibold transition-colors",
                mobileFocus === mode.id
                  ? "bg-[#2563EB] text-white"
                  : "text-slate-600"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <span className="hidden text-xs font-medium text-slate-500 sm:inline">
          {onlyDifferences && identicalCount > 0
            ? `${identicalCount} critério igual oculto`
            : `${rows.length} critérios comparados`}
        </span>
      </div>

      {/* Grade comparativa */}
      <div className="divide-y divide-slate-200">
        {/* Cabeçalho desktop */}
        <div className="hidden grid-cols-[190px_1fr_1fr] bg-slate-50 text-xs font-bold sm:grid">
          <div className="px-4 py-3 text-slate-500">Critério</div>
          <div className="border-l border-slate-200 px-4 py-3 text-[#1D4ED8]">
            A · {opcaoANome}
          </div>
          <div className="border-l border-slate-200 px-4 py-3 text-[#15803D]">
            B · {opcaoBNome}
          </div>
        </div>

        {rows.map((row) => (
          <div
            key={row.criterio}
            className="grid grid-cols-1 sm:grid-cols-[190px_1fr_1fr]"
          >
            <div className="bg-[#F8FAFC] px-4 py-3 text-xs font-bold text-[#1F2937] sm:bg-transparent sm:py-4 sm:text-sm">
              {row.criterio}
            </div>

            {mobileFocus !== "b" && (
              <div className="border-t border-slate-100 px-4 py-3 text-sm leading-relaxed text-slate-700 sm:border-t-0 sm:border-l sm:border-slate-200 sm:py-4">
                <span className="mb-1 inline-flex rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8] sm:hidden">
                  A · {opcaoANome}
                </span>
                <div>{row.opcaoA}</div>
              </div>
            )}

            {mobileFocus !== "a" && (
              <div className="border-t border-slate-100 px-4 py-3 text-sm leading-relaxed text-slate-700 sm:border-t-0 sm:border-l sm:border-slate-200 sm:py-4">
                <span className="mb-1 inline-flex rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-bold text-[#15803D] sm:hidden">
                  B · {opcaoBNome}
                </span>
                <div>{row.opcaoB}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
