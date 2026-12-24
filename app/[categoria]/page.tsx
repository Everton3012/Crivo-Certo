import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpen, Scale } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
import { RankingCard } from "@/components/rankings/RankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getCategoriasAtivas,
  getComparativosPorCategoria,
  getGuiasPorCategoria,
  getRankingsPorCategoria,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

type Params = { categoria: string }

export function generateStaticParams(): Params[] {
  return getCategoriasAtivas().map((cat) => ({ categoria: cat.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { categoria: slug } = await params
  const categoria = getCategoriaBySlug(slug)

  if (!categoria) {
    return { title: "Categoria não encontrada" }
  }

  return {
    title: `${categoria.nome}: Rankings, Guias e Comparativos`,
    description: categoria.descricaoSeo,
    alternates: { canonical: `/${categoria.slug}` },
    openGraph: {
      title: `${categoria.nome} | ${SITE_NAME}`,
      description: categoria.descricaoSeo,
      type: "website",
    },
  }
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { categoria: slug } = await params
  const categoria = getCategoriaBySlug(slug)

  if (!categoria) {
    notFound()
  }

  const rankings = getRankingsPorCategoria(categoria.slug)
  const guias = getGuiasPorCategoria(categoria.slug)
  const comparativos = getComparativosPorCategoria(categoria.slug)

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Categorias", path: "/categorias" },
    { name: categoria.nome, path: `/${categoria.slug}` },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-teal-700/10 text-teal-800">
          <CategoryIcon name={categoria.icone} className="size-7" />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {categoria.nome}
          </h1>
          <p className="mt-1.5 text-base text-slate-600">
            {categoria.descricaoSeo}
          </p>
        </div>
      </header>

      {rankings.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Rankings em {categoria.nome}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rankings.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      )}

      <AdBanner slotKey="category_mid" />

      {(guias.length > 0 || comparativos.length > 0) && (
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {guias.length > 0 && (
            <div>
              <h2 className="inline-flex items-center gap-2 text-xl font-bold text-slate-900">
                <BookOpen className="size-5 text-teal-700" aria-hidden="true" />
                Guias de compra
              </h2>
              <div className="mt-4 space-y-3">
                {guias.map((guia) => (
                  <article
                    key={guia.slug}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <h3 className="font-bold text-slate-900">
                      <Link href={`/guias/${guia.slug}`} className="hover:text-teal-800">
                        {guia.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{guia.resumo}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {comparativos.length > 0 && (
            <div>
              <h2 className="inline-flex items-center gap-2 text-xl font-bold text-slate-900">
                <Scale className="size-5 text-teal-700" aria-hidden="true" />
                Comparativos
              </h2>
              <div className="mt-4 space-y-3">
                {comparativos.map((comp) => (
                  <article
                    key={comp.slug}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <h3 className="font-bold text-slate-900">
                      <Link
                        href={`/comparativos/${comp.slug}`}
                        className="hover:text-teal-800"
                      >
                        {comp.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{comp.resumo}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
