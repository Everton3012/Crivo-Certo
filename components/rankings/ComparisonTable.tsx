import Link from "next/link"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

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
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full min-w-[620px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Tabela comparativa de especificações dos produtos selecionados
        </caption>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
            <th
              scope="col"
              className="sticky left-0 z-10 bg-slate-50 px-4 py-3.5 shadow-[1px_0_0_0_#e2e8f0]"
            >
              # / Modelo
            </th>
            <th scope="col" className="px-4 py-3.5">
              Perfil indicado
            </th>
            {colunas.map((col) => (
              <th key={col} scope="col" className="px-4 py-3.5">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {itens.map((entry) => (
            <tr key={entry.produto.id} className="group hover:bg-teal-50/30">
              <td className="sticky left-0 z-10 bg-white px-4 py-3.5 font-semibold text-slate-900 shadow-[1px_0_0_0_#e2e8f0] group-hover:bg-teal-50/30">
                <Link
                  href={`#produto-${entry.produto.id}`}
                  className="hover:text-teal-800 hover:underline underline-offset-2"
                >
                  <span className="tabular-nums mr-1.5 inline-flex size-5 items-center justify-center rounded bg-slate-900 text-[11px] font-bold text-white">
                    {entry.posicao}
                  </span>
                  {entry.produto.nome}
                </Link>
              </td>
              <td className="px-4 py-3.5">
                <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 ring-1 ring-teal-200/70">
                  {entry.seloPerfil}
                </span>
              </td>
              {colunas.map((col) => (
                <td
                  key={col}
                  className="tabular-nums px-4 py-3.5 text-slate-700"
                >
                  {getSpecValue(entry.produto, col)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
