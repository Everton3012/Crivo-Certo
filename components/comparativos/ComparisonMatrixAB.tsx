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
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* Controles de decisão */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-4 py-3">
        <button
          type="button"
          role="switch"
          aria-checked={onlyDifferences}
          onClick={() => setOnlyDifferences((prev) => !prev)}
          className={cn(
            "inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            onlyDifferences
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/70"
          )}
        >
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Mostrar somente diferenças
        </button>

        {/* Seletor de foco no mobile (<sm) */}
        <div
          role="group"
          aria-label="Modo de exibição no celular"
          className="inline-flex overflow-hidden rounded-xl border border-border bg-card sm:hidden"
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
                "min-h-[38px] px-3 text-xs font-bold transition-colors",
                mobileFocus === mode.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <span className="hidden font-mono text-xs font-medium text-muted-foreground sm:inline">
          {onlyDifferences && identicalCount > 0
            ? `${identicalCount} critério igual oculto`
            : `${rows.length} critérios comparados`}
        </span>
      </div>

      {/* Grade comparativa */}
      <div className="divide-y divide-border">
        {/* Cabeçalho desktop */}
        <div className="hidden grid-cols-[190px_1fr_1fr] bg-surface-subtle font-mono text-xs font-bold uppercase tracking-wider sm:grid">
          <div className="px-4 py-3 text-muted-foreground">Critério</div>
          <div className="border-l border-border px-4 py-3 text-primary">
            A · {opcaoANome}
          </div>
          <div className="border-l border-border px-4 py-3 text-positive">
            B · {opcaoBNome}
          </div>
        </div>

        {rows.map((row) => (
          <div
            key={row.criterio}
            className="grid grid-cols-1 sm:grid-cols-[190px_1fr_1fr]"
          >
            <div className="bg-surface-subtle px-4 py-3 text-xs font-bold text-foreground sm:bg-transparent sm:py-4 sm:text-sm">
              {row.criterio}
            </div>

            {mobileFocus !== "b" && (
              <div className="border-t border-border/70 px-4 py-3 text-sm leading-relaxed text-foreground/90 sm:border-t-0 sm:border-l sm:border-border sm:py-4">
                <span className="mb-1 inline-flex rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground sm:hidden">
                  A · {opcaoANome}
                </span>
                <div>{row.opcaoA}</div>
              </div>
            )}

            {mobileFocus !== "a" && (
              <div className="border-t border-border/70 px-4 py-3 text-sm leading-relaxed text-foreground/90 sm:border-t-0 sm:border-l sm:border-border sm:py-4">
                <span className="mb-1 inline-flex rounded-full bg-positive-soft px-2 py-0.5 text-[11px] font-bold text-positive sm:hidden">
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
