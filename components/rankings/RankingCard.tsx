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
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-white p-5 transition-all hover:border-[#0F4C5C]/50 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-[#E8F2F4] px-2.5 py-0.5 font-semibold text-[#0F4C5C]">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 text-[#4B5762]">
            <Calendar className="size-3.5" aria-hidden="true" />
            {dataBr}
          </span>
        </div>

        <h3 className="font-editorial mt-3 text-xl font-bold leading-snug text-[#182026] group-hover:text-[#0F4C5C]">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5762]">
          {ranking.subtitulo}
        </p>

        {topProduto && (
          <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[#FAF8F4] px-3 py-2 text-xs text-[#2C363F] ring-1 ring-[#E5DFD5]/80">
            <Award
              className="mt-0.5 size-3.5 shrink-0 text-[#C85A3A]"
              aria-hidden="true"
            />
            <span className="leading-snug">
              <strong className="text-[#182026]">#1 na lista:</strong>{" "}
              {topProduto.nome}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#F2EFE9] pt-3">
        <span className="tabular-nums text-xs font-medium text-[#4B5762]">
          {ranking.itens.length} modelos comparados
        </span>
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-[#0F4C5C] hover:text-[#0A3844]"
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
