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

type MultiComparisonMatrixProps = {
  colunas: string[]
  produtos: ProdutoCatalogo[]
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

export function MultiComparisonMatrix({
  colunas,
  produtos,
}: MultiComparisonMatrixProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const [mobilePair, setMobilePair] = useState<[number, number]>([
    0,
    Math.min(1, Math.max(0, produtos.length - 1)),
  ])

  // Matriz transposta: linhas = atributos técnicos, colunas = modelos (3–5)
  const rows = useMemo(() => {
    return colunas.map((col) => {
      const values = produtos.map((prod) => getSpecValue(prod, col))
      const differs = columnHasDifferences(values)
      const scales = computeColumnScales(values)
      return {
        col,
        values,
        differs,
        scales,
      }
    })
  }, [colunas, produtos])

  const visibleRows = useMemo(() => {
    if (!onlyDifferences) return rows
    const filtered = rows.filter((r) => r.differs)
    return filtered.length > 0 ? filtered : rows
  }, [rows, onlyDifferences])

  const hiddenCount = onlyDifferences ? rows.length - visibleRows.length : 0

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

        <div className="flex items-center gap-3 text-[11px] text-[#52504B]">
          {onlyDifferences && hiddenCount > 0 ? (
            <span className="font-mono-tech uppercase tracking-[0.06em] text-[#A63429]">
              {hiddenCount} especificação igual oculta
            </span>
          ) : (
            <span className="font-mono-tech uppercase tracking-[0.06em]">
              {produtos.length} modelos · {visibleRows.length} atributos
            </span>
          )}
          <span className="hidden items-center gap-1 font-mono-tech uppercase tracking-[0.06em] sm:inline-flex lg:hidden">
            <ArrowRightLeft className="size-3.5 text-[#A63429]" aria-hidden="true" />
            Deslize →
          </span>
        </div>
      </div>

      {/* MOBILE (<sm): Comparação em dupla limpa sem esmagar 4 colunas em 320px */}
      <div className="p-4 sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
              Modelo A
            </span>
            <select
              value={mobilePair[0]}
              onChange={(e) =>
                setMobilePair([Number(e.target.value), mobilePair[1]])
              }
              className="mt-1 min-h-[44px] w-full border border-[#111111] bg-[#F7F5F0] px-2 text-xs font-medium text-[#111111]"
            >
              {produtos.map((p, idx) => (
                <option key={p.id} value={idx}>
                  {p.marca} {p.modelo}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
              Modelo B
            </span>
            <select
              value={mobilePair[1]}
              onChange={(e) =>
                setMobilePair([mobilePair[0], Number(e.target.value)])
              }
              className="mt-1 min-h-[44px] w-full border border-[#A63429] bg-[#F7F5F0] px-2 text-xs font-medium text-[#111111]"
            >
              {produtos.map((p, idx) => (
                <option key={p.id} value={idx}>
                  {p.marca} {p.modelo}
                </option>
              ))}
            </select>
          </label>
        </div>

        <dl className="mt-4 divide-y divide-[#D6D1C7] border-t border-[#111111]">
          {visibleRows.map((row) => (
            <div key={row.col} className="py-3">
              <dt className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                {row.col}
              </dt>
              <dd className="mt-1.5 grid grid-cols-2 gap-3 text-xs leading-snug text-[#111111]">
                <div className="border-l-2 border-[#111111] pl-2">
                  <div className="tabular-nums font-medium">
                    {row.values[mobilePair[0]]}
                  </div>
                </div>
                <div className="border-l-2 border-[#A63429] pl-2">
                  <div className="tabular-nums font-medium">
                    {row.values[mobilePair[1]]}
                  </div>
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* DESKTOP / TABLET (sm+): Matriz transposta completa com escalas factuais */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Matriz técnica lado a lado dos modelos selecionados
          </caption>
          <thead>
            <tr className="border-b border-[#111111] bg-[#F7F5F0]">
              <th
                scope="col"
                className="sticky left-0 z-10 w-[180px] bg-[#F7F5F0] px-4 py-3.5 font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52504B] shadow-[1px_0_0_0_#d6d1c7]"
              >
                Especificação
              </th>
              {produtos.map((prod, idx) => (
                <th
                  key={prod.id}
                  scope="col"
                  className="border-l border-[#D6D1C7] px-4 py-3.5 align-top"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#A63429] tabular-nums">
                    0{idx + 1} · {prod.marca}
                  </span>
                  <div className="font-editorial mt-0.5 text-base font-medium leading-snug text-[#111111]">
                    <Link
                      href={`#produto-${prod.id}`}
                      className="hover:text-[#A63429] hover:underline underline-offset-4"
                    >
                      {prod.nome}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDEAE2]">
            {visibleRows.map((row) => (
              <tr
                key={row.col}
                className="transition-colors hover:bg-[#F7F5F0]/75"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 w-[180px] bg-white px-4 py-3.5 text-xs font-semibold text-[#111111] shadow-[1px_0_0_0_#d6d1c7]"
                >
                  {row.col}
                </th>
                {produtos.map((prod, colIdx) => {
                  const val = row.values[colIdx] ?? "Confira na ficha"
                  const scale = row.scales[colIdx]
                  return (
                    <td
                      key={prod.id}
                      className="border-l border-[#EDEAE2] px-4 py-3.5 align-top text-xs leading-relaxed text-[#222220]"
                    >
                      <div className="tabular-nums font-medium">{val}</div>
                      {scale && (
                        <div
                          aria-hidden="true"
                          className="mt-1.5 h-[3px] w-full max-w-[130px] bg-[#EDEAE2]"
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
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[#EDEAE2] bg-[#F7F5F0]/70 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#52504B]">
        Barras proporcionais exibidas apenas quando os modelos compartilham a
        mesma unidade física oficial. Sem notas artificiais.
      </div>
    </div>
  )
}
