import Link from "next/link"
import { ArrowRightLeft } from "lucide-react"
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
    <div className="overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white shadow-2xs">
      {/* P0-5: Indicação visual de rolagem horizontal em telas menores */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD5] bg-[#F2EFE9]/70 px-4 py-2 text-[11px] font-semibold text-[#4B5762] md:hidden">
        <span className="inline-flex items-center gap-1.5">
          <ArrowRightLeft className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
          Deslize para comparar todas as especificações
        </span>
        <span aria-hidden="true" className="text-[#0F4C5C]">→</span>
      </div>

      <div className="relative">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Tabela comparativa de especificações dos produtos selecionados
            </caption>
            <thead>
              <tr className="border-b border-[#E5DFD5] bg-[#F2EFE9] text-[11px] font-bold uppercase tracking-wider text-[#3B4752]">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[136px] max-w-[144px] bg-[#F2EFE9] px-3 py-3 shadow-[1px_0_0_0_#e5dfd5] sm:w-auto sm:max-w-none sm:px-4 sm:py-3.5"
                >
                  # / Modelo
                </th>
                <th scope="col" className="px-3.5 py-3 sm:px-4 sm:py-3.5">
                  Perfil indicado
                </th>
                {colunas.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="px-3.5 py-3 sm:px-4 sm:py-3.5"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE9]">
              {itens.map((entry) => (
                <tr
                  key={entry.produto.id}
                  className="group transition-colors hover:bg-[#E8F2F4]/40"
                >
                  <td className="sticky left-0 z-10 w-[136px] max-w-[144px] bg-white px-3 py-3 font-semibold leading-snug text-[#182026] shadow-[1px_0_0_0_#e5dfd5] group-hover:bg-[#F3F8F9] sm:w-auto sm:max-w-none sm:px-4 sm:py-3.5">
                    <Link
                      href={`#produto-${entry.produto.id}`}
                      className="inline-flex items-start gap-1.5 text-xs hover:text-[#0F4C5C] hover:underline underline-offset-2 sm:text-sm"
                    >
                      <span
                        className={`tabular-nums mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded text-[11px] font-bold text-white ${
                          entry.posicao === 1 ? "bg-[#C85A3A]" : "bg-[#182026]"
                        }`}
                      >
                        {entry.posicao}
                      </span>
                      <span className="line-clamp-2 sm:line-clamp-none">
                        {entry.produto.nome}
                      </span>
                    </Link>
                  </td>
                  <td className="px-3.5 py-3 sm:px-4 sm:py-3.5">
                    <span className="inline-block rounded-full bg-[#ECF4F0] px-2.5 py-0.5 text-xs font-semibold text-[#1F4E3A] ring-1 ring-[#2D6A4F]/20">
                      {entry.seloPerfil}
                    </span>
                  </td>
                  {colunas.map((col) => (
                    <td
                      key={col}
                      className="tabular-nums px-3.5 py-3 text-xs text-[#2C363F] sm:px-4 sm:py-3.5 sm:text-sm"
                    >
                      {getSpecValue(entry.produto, col)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Fade lateral discreto indicando mais colunas no mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/75 to-transparent md:hidden"
        />
      </div>
    </div>
  )
}
