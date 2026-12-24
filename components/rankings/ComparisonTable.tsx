"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRightLeft } from "lucide-react"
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
    <div className="border-t-2 border-[#111111] border-b border-[#D6D1C7] bg-white">
      {/* Barra de decisão objetiva (Direção C) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6D1C7] bg-[#EDEAE2]/65 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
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

          {selectedIds.length >= 2 && (
            <button
              type="button"
              onClick={() => setCompareSelectedOnly((prev) => !prev)}
              className={cn(
                "font-mono-tech inline-flex min-h-[38px] items-center gap-1.5 border px-3 text-[11px] uppercase tracking-[0.08em] transition-colors",
                compareSelectedOnly
                  ? "border-[#A63429] bg-[#A63429] text-white"
                  : "border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]"
              )}
            >
              {compareSelectedOnly
                ? `Mostrando ${selectedIds.length} selecionados (ver todos)`
                : `Isolar ${selectedIds.length} selecionados`}
            </button>
          )}

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedIds([])
                setCompareSelectedOnly(false)
              }}
              className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[#52504B] underline underline-offset-4 hover:text-[#111111]"
            >
              Limpar
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[#52504B]">
          {onlyDifferences && hiddenSameColumnsCount > 0 ? (
            <span className="font-mono-tech uppercase tracking-[0.06em] text-[#A63429]">
              {hiddenSameColumnsCount} coluna igual oculta
            </span>
          ) : (
            <span className="hidden font-mono-tech uppercase tracking-[0.06em] md:inline">
              Marque até 4 modelos para isolar diferenças
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-mono-tech uppercase tracking-[0.06em] md:hidden">
            <ArrowRightLeft className="size-3.5 text-[#A63429]" aria-hidden="true" />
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
              <tr className="border-b border-[#111111] bg-[#F7F5F0] font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[144px] max-w-[152px] bg-[#F7F5F0] px-3 py-3 shadow-[1px_0_0_0_#d6d1c7] sm:w-[240px] sm:max-w-none sm:px-4"
                >
                  # / Modelo
                </th>
                <th scope="col" className="px-4 py-3">
                  Perfil indicado
                </th>
                {visibleColumns.map((colInfo) => (
                  <th key={colInfo.col} scope="col" className="px-4 py-3">
                    {colInfo.col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDEAE2]">
              {visibleItems.map((entry, rowIdx) => {
                const isChecked = selectedIds.includes(entry.produto.id)
                return (
                  <tr
                    key={entry.produto.id}
                    className={cn(
                      "group transition-colors hover:bg-[#F7F5F0]/80",
                      isChecked ? "bg-[#F7EBE9]/45" : ""
                    )}
                  >
                    <td
                      className={cn(
                        "sticky left-0 z-10 w-[144px] max-w-[152px] px-3 py-3.5 align-top shadow-[1px_0_0_0_#d6d1c7] sm:w-[240px] sm:max-w-none sm:px-4",
                        isChecked
                          ? "bg-[#FAF2F0]"
                          : "bg-white group-hover:bg-[#F7F5F0]"
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelection(entry.produto.id)}
                          aria-label={`Selecionar ${entry.produto.nome} para comparar`}
                          className="mt-1 size-3.5 shrink-0 accent-[#111111]"
                        />
                        <Link
                          href={`#produto-${entry.produto.id}`}
                          className="min-w-0 text-xs font-medium leading-snug text-[#111111] hover:text-[#A63429] hover:underline underline-offset-4 sm:text-sm"
                        >
                          <span
                            className={cn(
                              "font-mono-tech tabular-nums mr-1.5 text-[11px] font-semibold",
                              entry.posicao === 1
                                ? "text-[#A63429]"
                                : "text-[#52504B]"
                            )}
                          >
                            {String(entry.posicao).padStart(2, "0")}
                          </span>
                          <span className="line-clamp-2 sm:line-clamp-none">
                            {entry.produto.nome}
                          </span>
                        </Link>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <span className="font-mono-tech text-[11px] font-medium text-[#111111]">
                        {entry.seloPerfil}
                      </span>
                    </td>

                    {visibleColumns.map((colInfo) => {
                      const val = colInfo.values[rowIdx] ?? "Confira na ficha"
                      const scale = colInfo.scales[rowIdx]
                      return (
                        <td
                          key={colInfo.col}
                          className="px-4 py-3.5 align-top text-xs text-[#222220] sm:text-sm"
                        >
                          <div className="tabular-nums font-medium">{val}</div>
                          {scale && (
                            <div
                              aria-hidden="true"
                              className="mt-1.5 h-[3px] w-full max-w-[120px] bg-[#EDEAE2]"
                            >
                              <div
                                className={cn(
                                  "h-full",
                                  scale.percent === 100
                                    ? "bg-[#A63429]"
                                    : "bg-[#111111]"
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
        {/* Fade lateral discreto no mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/75 to-transparent md:hidden"
        />
      </div>

      <div className="border-t border-[#EDEAE2] bg-[#F7F5F0]/70 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#52504B]">
        Barras horizontais representam escala proporcional factual entre os
        modelos desta lista (apenas quando compartilham a mesma unidade oficial).
      </div>
    </div>
  )
}
