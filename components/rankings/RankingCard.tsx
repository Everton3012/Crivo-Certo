import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getCategoriaBySlug, getProdutoById } from "@/lib/catalogo"
import type { Ranking } from "@/lib/validators/catalogo"

export function RankingCard({ ranking }: { ranking: Ranking }) {
  const categoria = getCategoriaBySlug(ranking.categoriaSlug)
  const topItem = [...ranking.itens].sort((a, b) => a.posicao - b.posicao)[0]
  const topProduto = topItem ? getProdutoById(topItem.produtoId) : undefined
  const dataBr = ranking.atualizadoEm.split("-").reverse().join("/")
  const formatoLabel =
    ranking.itens.length > 5
      ? `Top ${ranking.itens.length}`
      : `Top ${ranking.itens.length}`

  return (
    <article className="group flex h-full flex-col justify-between border-t-2 border-[#111111] bg-transparent pt-4 pb-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rubric text-[#A63429]">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="font-mono-tech tabular-nums text-[11px] uppercase tracking-[0.06em] text-[#52504B]">
            {formatoLabel} · {dataBr}
          </span>
        </div>

        <h3 className="font-editorial mt-2.5 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52504B]">
          {ranking.subtitulo}
        </p>

        {topProduto && (
          <div className="mt-4 border-l-2 border-[#A63429] bg-white px-3 py-2 text-xs text-[#222220]">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#A63429]">
              #01 na lista
            </span>
            <div className="mt-0.5 font-medium text-[#111111]">
              {topProduto.nome}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#D6D1C7] pt-3">
        <span className="font-mono-tech tabular-nums text-[11px] uppercase tracking-[0.06em] text-[#52504B]">
          {ranking.itens.length} modelos
        </span>
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="font-mono-tech inline-flex min-h-[36px] items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
        >
          Abrir matriz
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
