import type { Metadata } from "next"
import Link from "next/link"
import { Award } from "lucide-react"
import { RankingCard } from "@/components/rankings/RankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getRankingsPorCategoria,
  getRankingsPublicados,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Rankings de Produtos",
  description: `Lista completa de rankings curados do ${SITE_NAME}: air fryers, celulares, notebooks, fones Bluetooth, aspiradores robôs, cafeteiras e periféricos gamer.`,
  alternates: { canonical: "/rankings" },
}

export default async function RankingsPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>
}) {
  const { categoria: categoriaFiltro } = await searchParams
  const categorias = getCategoriasAtivas()
  const filtroValido =
    categoriaFiltro && categorias.some((c) => c.slug === categoriaFiltro)
      ? categoriaFiltro
      : undefined
  const rankings = filtroValido
    ? getRankingsPorCategoria(filtroValido)
    : getRankingsPublicados()

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Rankings", path: "/rankings" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-xs font-bold text-warning">
          <Award className="size-3.5" aria-hidden="true" />
          Curadoria por categoria
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Rankings de Produtos
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Listas claras ordenadas por perfil de uso e fichas técnicas oficiais —
          sem preços congelados ou notas inventadas.
        </p>
      </header>

      <nav
        aria-label="Filtrar rankings por categoria"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/rankings"
          className={cn(
            "inline-flex min-h-[40px] items-center rounded-full border px-4 text-xs font-semibold transition-colors",
            !filtroValido
              ? "border-primary bg-primary text-primary-foreground shadow-2xs"
              : "border-border bg-card text-foreground/90 hover:border-primary hover:text-primary"
          )}
        >
          Todas ({getRankingsPublicados().length})
        </Link>
        {categorias.map((cat) => {
          const count = getRankingsPorCategoria(cat.slug).length
          if (count === 0) return null
          const ativo = filtroValido === cat.slug
          return (
            <Link
              key={cat.slug}
              href={`/rankings?categoria=${cat.slug}`}
              className={cn(
                "inline-flex min-h-[40px] items-center rounded-full border px-4 text-xs font-semibold transition-colors",
                ativo
                  ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                  : "border-border bg-card text-foreground/90 hover:border-primary hover:text-primary"
              )}
            >
              {cat.nome} ({count})
            </Link>
          )
        })}
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rankings.map((ranking) => (
          <RankingCard key={ranking.id} ranking={ranking} />
        ))}
      </div>
    </div>
  )
}
