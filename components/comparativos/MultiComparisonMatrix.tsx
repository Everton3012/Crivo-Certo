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
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* Controles */}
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

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {onlyDifferences && hiddenCount > 0 ? (
            <span className="font-mono font-semibold text-primary">
              {hiddenCount} especificação igual oculta
            </span>
          ) : (
            <span className="font-mono">
              {produtos.length} modelos · {visibleRows.length} atributos
            </span>
          )}
          <span className="hidden items-center gap-1 font-semibold text-primary sm:inline-flex lg:hidden">
            <ArrowRightLeft className="size-3.5" aria-hidden="true" />
            Deslize →
          </span>
        </div>
      </div>

      {/* MOBILE (<sm): Comparação em dupla limpa */}
      <div className="p-4 sm:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase text-primary">
              Modelo A
            </span>
            <select
              value={mobilePair[0]}
              onChange={(e) =>
                setMobilePair([Number(e.target.value), mobilePair[1]])
              }
              className="mt-1 min-h-[44px] w-full rounded-xl border border-primary/40 bg-surface-subtle px-2.5 text-xs font-semibold text-foreground"
            >
              {produtos.map((p, idx) => (
                <option key={p.id} value={idx}>
                  {p.marca} {p.modelo}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase text-positive">
              Modelo B
            </span>
            <select
              value={mobilePair[1]}
              onChange={(e) =>
                setMobilePair([mobilePair[0], Number(e.target.value)])
              }
              className="mt-1 min-h-[44px] w-full rounded-xl border border-positive-border bg-surface-subtle px-2.5 text-xs font-semibold text-foreground"
            >
              {produtos.map((p, idx) => (
                <option key={p.id} value={idx}>
                  {p.marca} {p.modelo}
                </option>
              ))}
            </select>
          </label>
        </div>

        <dl className="mt-4 divide-y divide-border border-t border-border">
          {visibleRows.map((row) => (
            <div key={row.col} className="py-3">
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {row.col}
              </dt>
              <dd className="mt-1.5 grid grid-cols-2 gap-3 text-xs leading-snug text-foreground">
                <div className="rounded-lg border-l-3 border-primary bg-surface-subtle p-2">
                  <div className="font-mono font-semibold tabular-nums">
                    {row.values[mobilePair[0]]}
                  </div>
                </div>
                <div className="rounded-lg border-l-3 border-positive bg-surface-subtle p-2">
                  <div className="font-mono font-semibold tabular-nums">
                    {row.values[mobilePair[1]]}
                  </div>
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* DESKTOP / TABLET (sm+) */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Matriz técnica lado a lado dos modelos selecionados
          </caption>
          <thead>
            <tr className="border-b border-border bg-surface-subtle">
              <th
                scope="col"
                className="sticky left-0 z-10 w-[180px] border-r border-border bg-surface-subtle px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Especificação
              </th>
              {produtos.map((prod, idx) => (
                <th
                  key={prod.id}
                  scope="col"
                  className="border-l border-border px-4 py-3.5 align-top"
                >
                  <span className="inline-flex rounded-full bg-accent px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-foreground tabular-nums">
                    #{idx + 1} · {prod.marca}
                  </span>
                  <div className="font-heading mt-1.5 text-sm font-bold leading-snug text-foreground">
                    <Link
                      href={`#produto-${prod.id}`}
                      className="hover:text-primary hover:underline underline-offset-4"
                    >
                      {prod.nome}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {visibleRows.map((row) => (
              <tr
                key={row.col}
                className="transition-colors hover:bg-surface-elevated/60"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 w-[180px] border-r border-border bg-card px-4 py-3.5 text-xs font-bold text-foreground"
                >
                  {row.col}
                </th>
                {produtos.map((prod, colIdx) => {
                  const val = row.values[colIdx] ?? "Confira na ficha"
                  const scale = row.scales[colIdx]
                  return (
                    <td
                      key={prod.id}
                      className="border-l border-border/70 px-4 py-3.5 align-top text-xs leading-relaxed text-muted-foreground"
                    >
                      <div className="font-mono font-semibold text-foreground tabular-nums">
                        {val}
                      </div>
                      {scale && (
                        <div
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-full max-w-[130px] overflow-hidden rounded-full bg-surface-elevated"
                        >
                          <div
                            className={cn(
                              "h-full rounded-full",
                              scale.percent === 100
                                ? "bg-positive"
                                : "bg-primary"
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

      <div className="border-t border-border bg-surface-subtle px-4 py-2.5 text-xs text-muted-foreground">
        Barras proporcionais exibidas apenas quando os modelos compartilham a
        mesma unidade física oficial. Sem notas artificiais.
      </div>
    </div>
  )
}
