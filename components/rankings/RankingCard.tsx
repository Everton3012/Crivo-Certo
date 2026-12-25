import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { getCategoriaBySlug, getProdutoById } from "@/lib/catalogo"
import type { Ranking } from "@/lib/validators/catalogo"

export function RankingCard({ ranking }: { ranking: Ranking }) {
  const categoria = getCategoriaBySlug(ranking.categoriaSlug)
  const topItem = [...ranking.itens].sort((a, b) => a.posicao - b.posicao)[0]
  const topProduto = topItem ? getProdutoById(topItem.produtoId) : undefined
  const dataBr = ranking.atualizadoEm.split("-").reverse().join("/")
  const formatoLabel = `Top ${ranking.itens.length}`

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB]/60 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {formatoLabel} · {dataBr}
          </span>
        </div>

        <h3 className="font-heading mt-3 text-lg font-bold leading-snug text-[#1F2937] transition-colors group-hover:text-[#2563EB]">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {ranking.subtitulo}
        </p>

        {topProduto && (
          <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1 font-bold text-[#15803D]">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              #1 na lista
            </span>
            <div className="mt-0.5 font-bold text-[#1F2937]">
              {topProduto.nome}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {ranking.itens.length} modelos comparados
        </span>
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-3 text-xs font-bold text-[#1D4ED8] transition-colors group-hover:bg-[#2563EB] group-hover:text-white"
        >
          Ver ranking
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
