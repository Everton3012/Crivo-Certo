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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Acervo editorial</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Rankings de Produtos
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Curadorias ordenadas por perfil de uso e especificações oficiais dos
          fabricantes — sem preços ou notas fabricadas.
        </p>
      </header>

      <nav
        aria-label="Filtrar rankings por categoria"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/rankings"
          className={cn(
            "font-mono-tech inline-flex min-h-[40px] items-center border px-3.5 text-[11px] uppercase tracking-[0.08em] transition-colors",
            !filtroValido
              ? "border-[#111111] bg-[#111111] text-[#F7F5F0]"
              : "border-[#D6D1C7] bg-white text-[#111111] hover:border-[#111111]"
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
                "font-mono-tech inline-flex min-h-[40px] items-center border px-3.5 text-[11px] uppercase tracking-[0.08em] transition-colors",
                ativo
                  ? "border-[#111111] bg-[#111111] text-[#F7F5F0]"
                  : "border-[#D6D1C7] bg-white text-[#111111] hover:border-[#111111]"
              )}
            >
              {cat.nome} ({count})
            </Link>
          )
        })}
      </nav>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {rankings.map((ranking) => (
          <RankingCard key={ranking.id} ranking={ranking} />
        ))}
      </div>
    </div>
  )
}
