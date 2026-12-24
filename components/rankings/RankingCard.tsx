import Link from "next/link"
import { ArrowRight, Award, Calendar } from "lucide-react"
import { getCategoriaBySlug, getProdutoById } from "@/lib/catalogo"
import type { Ranking } from "@/lib/validators/catalogo"

export function RankingCard({ ranking }: { ranking: Ranking }) {
  const categoria = getCategoriaBySlug(ranking.categoriaSlug)
  const topItem = [...ranking.itens].sort((a, b) => a.posicao - b.posicao)[0]
  const topProduto = topItem ? getProdutoById(topItem.produtoId) : undefined
  const dataBr = ranking.atualizadoEm.split("-").reverse().join("/")

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-teal-400 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-800 ring-1 ring-teal-200/80">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 text-slate-500">
            <Calendar className="size-3.5" aria-hidden="true" />
            {dataBr}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold leading-snug text-slate-950 group-hover:text-teal-800">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {ranking.subtitulo}
        </p>

        {topProduto && (
          <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
            <Award
              className="mt-0.5 size-3.5 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <span className="leading-snug">
              <strong className="text-slate-900">#1 na lista:</strong>{" "}
              {topProduto.nome}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="tabular-nums text-xs font-medium text-slate-500">
          {ranking.itens.length} modelos comparados
        </span>
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-teal-800 hover:text-teal-950"
        >
          Ver lista
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  )
}
