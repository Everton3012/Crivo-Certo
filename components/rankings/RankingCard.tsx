import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { getCategoriaBySlug } from "@/lib/catalogo"
import type { Ranking } from "@/lib/validators/catalogo"

export function RankingCard({ ranking }: { ranking: Ranking }) {
  const categoria = getCategoriaBySlug(ranking.categoriaSlug)

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-teal-300 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-800 ring-1 ring-teal-200/70">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Calendar className="size-3.5" aria-hidden="true" />
            {ranking.itens.length} opções
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 group-hover:text-teal-800">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {ranking.subtitulo}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
        >
          Ver ranking completo
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
