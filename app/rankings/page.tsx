import type { Metadata } from "next"
import Link from "next/link"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Rankings de Produtos
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Curadorias ordenadas por perfil de uso e especificações oficiais dos
          fabricantes para ajudar na sua decisão de compra.
        </p>
      </header>

      <nav
        aria-label="Filtrar rankings por categoria"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/rankings"
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
            !filtroValido
              ? "border-teal-700 bg-teal-700 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-teal-400"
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
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                ativo
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-teal-400"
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
