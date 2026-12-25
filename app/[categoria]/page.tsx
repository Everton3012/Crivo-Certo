import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BookOpen, Scale, SlidersHorizontal } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
            Categoria
          </span>
          <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
            {categoria.nome}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            {categoria.descricaoSeo}
          </p>
        </div>

        <Link
          href={`/explorar?categoria=${categoria.slug}`}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filtrar em {categoria.nome}
        </Link>
      </header>

      {rankings.length > 0 && (
        <section className="mt-10">
          <div className="flex items-end justify-between gap-2">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2937]">
              Rankings em {categoria.nome}
            </h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 tabular-nums">
              {rankings.length} selecionado{rankings.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rankings.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      )}

      <AdBanner slotKey="category_mid" />

      {(guias.length > 0 || comparativos.length > 0) && (
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {guias.length > 0 && (
            <div>
              <h2 className="font-heading flex items-center gap-2 text-xl font-extrabold text-[#1F2937]">
                <BookOpen className="size-5 text-[#2563EB]" aria-hidden="true" />
                Guias de compra
              </h2>
              <div className="mt-4 space-y-3">
                {guias.map((guia) => (
                  <article
                    key={guia.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                  >
                    <h3 className="font-heading text-lg font-bold text-[#1F2937]">
                      <Link
                        href={`/guias/${guia.slug}`}
                        className="hover:text-[#2563EB]"
                      >
                        {guia.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {guia.resumo}
                    </p>
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
                    >
                      Ler guia ({guia.tempoLeituraMin} min)
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {comparativos.length > 0 && (
            <div>
              <h2 className="font-heading flex items-center gap-2 text-xl font-extrabold text-[#1F2937]">
                <Scale className="size-5 text-[#16A34A]" aria-hidden="true" />
                Comparativos diretos
              </h2>
              <div className="mt-4 space-y-3">
                {comparativos.map((comp) => (
                  <article
                    key={comp.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#16A34A] hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#15803D]">
                      <span>{comp.opcaoANome}</span>
                      <span>vs</span>
                      <span>{comp.opcaoBNome}</span>
                    </div>
                    <h3 className="font-heading mt-1.5 text-lg font-bold text-[#1F2937]">
                      <Link
                        href={`/comparativos/${comp.slug}`}
                        className="hover:text-[#15803D]"
                      >
                        {comp.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {comp.resumo}
                    </p>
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
