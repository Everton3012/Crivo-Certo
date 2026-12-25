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
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/70">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent-foreground">
            {categoria?.nome ?? ranking.categoriaSlug}
          </span>
          <span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
            {formatoLabel} · {dataBr}
          </span>
        </div>

        <h3 className="font-heading mt-3 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          <Link href={`/${ranking.categoriaSlug}/${ranking.slug}`}>
            {ranking.titulo}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {ranking.subtitulo}
        </p>

        {topProduto && (
          <div className="mt-4 rounded-xl border border-border/80 bg-surface-subtle px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-positive">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              #1 na lista
            </span>
            <div className="mt-0.5 font-semibold text-foreground">
              {topProduto.nome}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
        <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
          {ranking.itens.length} modelos
        </span>
        <Link
          href={`/${ranking.categoriaSlug}/${ranking.slug}`}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-accent px-3 text-xs font-bold text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
        >
          Ver ranking
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
