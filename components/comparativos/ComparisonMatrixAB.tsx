"use client"

import { useMemo, useState } from "react"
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
    <div className="border-t-2 border-[#111111] border-b border-[#D6D1C7] bg-white">
      {/* Controles de decisão objetiva */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6D1C7] bg-[#EDEAE2]/65 px-4 py-3">
        <button
          type="button"
          role="switch"
          aria-checked={onlyDifferences}
          onClick={() => setOnlyDifferences((prev) => !prev)}
          className={cn(
            "font-mono-tech inline-flex min-h-[38px] items-center gap-2 border px-3 text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]",
            onlyDifferences
              ? "border-[#111111] bg-[#111111] text-[#F7F5F0]"
              : "border-[#B8B2A6] bg-white text-[#111111] hover:border-[#111111]"
          )}
        >
          <span
            className={cn(
              "size-2",
              onlyDifferences ? "bg-[#A63429]" : "border border-[#52504B]"
            )}
            aria-hidden="true"
          />
          Mostrar somente diferenças
        </button>

        {/* Seletor de foco no mobile (<sm) para leitura sem esmagar colunas */}
        <div
          role="group"
          aria-label="Modo de exibição no celular"
          className="inline-flex border border-[#B8B2A6] bg-white sm:hidden"
        >
          {(
            [
              { id: "ambos", label: "A × B" },
              { id: "a", label: "Só A" },
              { id: "b", label: "Só B" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMobileFocus(mode.id)}
              className={cn(
                "font-mono-tech min-h-[36px] px-2.5 text-[10px] uppercase tracking-[0.08em]",
                mobileFocus === mode.id
                  ? "bg-[#111111] text-[#F7F5F0]"
                  : "text-[#52504B]"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <span className="hidden font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[#52504B] sm:inline">
          {onlyDifferences && identicalCount > 0
            ? `${identicalCount} critério equivalente oculto`
            : `${rows.length} critérios comparados`}
        </span>
      </div>

      {/* Tabela desktop e mobile limpa */}
      <div className="divide-y divide-[#D6D1C7]">
        {/* Cabeçalho desktop */}
        <div className="hidden grid-cols-[180px_1fr_1fr] border-b border-[#111111] bg-[#F7F5F0] font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] sm:grid">
          <div className="px-4 py-3 text-[#52504B]">Critério</div>
          <div className="border-l border-[#D6D1C7] px-4 py-3 text-[#111111]">
            A · {opcaoANome}
          </div>
          <div className="border-l border-[#D6D1C7] px-4 py-3 text-[#A63429]">
            B · {opcaoBNome}
          </div>
        </div>

        {rows.map((row) => (
          <div
            key={row.criterio}
            className="grid grid-cols-1 sm:grid-cols-[180px_1fr_1fr]"
          >
            <div className="bg-[#F7F5F0]/70 px-4 py-3 text-xs font-semibold text-[#111111] sm:bg-transparent sm:py-4 sm:text-sm">
              {row.criterio}
            </div>

            {mobileFocus !== "b" && (
              <div className="border-t border-[#EDEAE2] px-4 py-3 text-sm leading-relaxed text-[#222220] sm:border-t-0 sm:border-l sm:border-[#D6D1C7] sm:py-4">
                <span className="font-mono-tech mb-1 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B] sm:hidden">
                  A · {opcaoANome}
                </span>
                {row.opcaoA}
              </div>
            )}

            {mobileFocus !== "a" && (
              <div className="border-t border-[#EDEAE2] px-4 py-3 text-sm leading-relaxed text-[#222220] sm:border-t-0 sm:border-l sm:border-[#D6D1C7] sm:py-4">
                <span className="font-mono-tech mb-1 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429] sm:hidden">
                  B · {opcaoBNome}
                </span>
                {row.opcaoB}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
