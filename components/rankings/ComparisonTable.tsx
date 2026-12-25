"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRightLeft, SlidersHorizontal } from "lucide-react"
import {
  columnHasDifferences,
  computeColumnScales,
} from "@/lib/rankings/spec-scales"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"
import { cn } from "@/lib/utils"

type ComparisonTableProps = {
  colunas: string[]
  itens: Array<{
    posicao: number
    seloPerfil: string
    produto: ProdutoCatalogo
  }>
}

function getSpecValue(produto: ProdutoCatalogo, chaveColuna: string): string {
  const target = chaveColuna.toLowerCase()
  const exact = produto.especificacoes.find(
    (s) => s.chave.toLowerCase() === target
  )
  if (exact) return exact.valor

  const partial = produto.especificacoes.find(
    (s) =>
      s.chave.toLowerCase().includes(target) ||
      target.includes(s.chave.toLowerCase())
  )
  return partial?.valor ?? "Confira na ficha"
}

export function ComparisonTable({ colunas, itens }: ComparisonTableProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [compareSelectedOnly, setCompareSelectedOnly] = useState(false)

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 4
          ? [...prev, id]
          : prev
      if (next.length < 2) {
        setCompareSelectedOnly(false)
      }
      return next
    })
  }

  const visibleItems = useMemo(() => {
    if (compareSelectedOnly && selectedIds.length >= 2) {
      return itens.filter((entry) => selectedIds.includes(entry.produto.id))
    }
    return itens
  }, [itens, compareSelectedOnly, selectedIds])

  const columnData = useMemo(() => {
    return colunas.map((col) => {
      const values = visibleItems.map((entry) =>
        getSpecValue(entry.produto, col)
      )
      const differs = columnHasDifferences(values)
      const scales = computeColumnScales(values)
      return {
        col,
        values,
        differs,
        scales,
      }
    })
  }, [colunas, visibleItems])

  const visibleColumns = useMemo(() => {
    if (!onlyDifferences) return columnData
    const filtered = columnData.filter((c) => c.differs)
    return filtered.length > 0 ? filtered : columnData
  }, [columnData, onlyDifferences])

  const hiddenSameColumnsCount = onlyDifferences
    ? columnData.length - visibleColumns.length
    : 0

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      {/* Barra de controles amigáveis */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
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

          {selectedIds.length >= 2 && (
            <button
              type="button"
              onClick={() => setCompareSelectedOnly((prev) => !prev)}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                compareSelectedOnly
                  ? "border-[#16A34A] bg-[#16A34A] text-white"
                  : "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#2563EB] hover:text-white"
              )}
            >
              {compareSelectedOnly
                ? `Mostrando ${selectedIds.length} escolhidos (ver todos)`
                : `Comparar ${selectedIds.length} marcados`}
            </button>
          )}

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedIds([])
                setCompareSelectedOnly(false)
              }}
              className="text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-[#1F2937]"
            >
              Limpar seleção
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          {onlyDifferences && hiddenSameColumnsCount > 0 ? (
            <span className="font-semibold text-[#2563EB]">
              {hiddenSameColumnsCount} coluna igual oculta
            </span>
          ) : (
            <span className="hidden md:inline">
              Marque até 4 modelos para comparar só os seus favoritos
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-semibold text-[#2563EB] md:hidden">
            <ArrowRightLeft className="size-3.5" aria-hidden="true" />
            Deslize →
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Tabela comparativa de especificações oficiais dos produtos
              selecionados
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[156px] max-w-[164px] bg-slate-50 px-3 py-3 shadow-[1px_0_0_0_#e2e8f0] sm:w-[248px] sm:max-w-none sm:px-4"
                >
                  # / Modelo
                </th>
                <th scope="col" className="px-4 py-3">
                  Destaque
                </th>
                {visibleColumns.map((colInfo) => (
                  <th key={colInfo.col} scope="col" className="px-4 py-3">
                    {colInfo.col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleItems.map((entry, rowIdx) => {
                const isChecked = selectedIds.includes(entry.produto.id)
                return (
                  <tr
                    key={entry.produto.id}
                    className={cn(
                      "group transition-colors hover:bg-[#F8FAFC]",
                      isChecked ? "bg-[#EFF6FF]/60" : ""
                    )}
                  >
                    <td
                      className={cn(
                        "sticky left-0 z-10 w-[156px] max-w-[164px] px-3 py-3.5 align-top shadow-[1px_0_0_0_#e2e8f0] sm:w-[248px] sm:max-w-none sm:px-4",
                        isChecked
                          ? "bg-[#EFF6FF]"
                          : "bg-white group-hover:bg-[#F8FAFC]"
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelection(entry.produto.id)}
                          aria-label={`Selecionar ${entry.produto.nome} para comparar`}
                          className="mt-1 size-4 shrink-0 rounded accent-[#2563EB]"
                        />
                        <Link
                          href={`#produto-${entry.produto.id}`}
                          className="min-w-0 text-xs font-bold leading-snug text-[#1F2937] hover:text-[#2563EB] hover:underline underline-offset-4 sm:text-sm"
                        >
                          <span
                            className={cn(
                              "mr-1.5 inline-flex rounded-md px-1.5 py-0.5 text-[11px] font-extrabold tabular-nums",
                              entry.posicao === 1
                                ? "bg-[#FACC15] text-[#1F2937]"
                                : "bg-slate-100 text-slate-600"
                            )}
                          >
                            #{entry.posicao}
                          </span>
                          <span className="line-clamp-2 sm:line-clamp-none">
                            {entry.produto.nome}
                          </span>
                        </Link>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
                        {entry.seloPerfil}
                      </span>
                    </td>

                    {visibleColumns.map((colInfo) => {
                      const val = colInfo.values[rowIdx] ?? "Confira na ficha"
                      const scale = colInfo.scales[rowIdx]
                      return (
                        <td
                          key={colInfo.col}
                          className="px-4 py-3.5 align-top text-xs text-slate-700 sm:text-sm"
                        >
                          <div className="tabular-nums font-semibold text-[#1F2937]">
                            {val}
                          </div>
                          {scale && (
                            <div
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-slate-100"
                            >
                              <div
                                className={cn(
                                  "h-full rounded-full",
                                  scale.percent === 100
                                    ? "bg-[#16A34A]"
                                    : "bg-[#2563EB]"
                                )}
                                style={{ width: `${scale.percent}%` }}
                              />
                            </div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/75 to-transparent md:hidden"
        />
      </div>

      <div className="border-t border-slate-100 bg-[#F8FAFC] px-4 py-2.5 text-xs text-slate-500">
        As barras coloridas comparam proporcionalmente os números oficiais entre
        os modelos desta tabela (sem notas inventadas).
      </div>
    </div>
  )
}
