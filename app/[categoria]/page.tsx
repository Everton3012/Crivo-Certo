import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Caderno temático</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          {categoria.nome}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#52504B] sm:text-lg">
          {categoria.descricaoSeo}
        </p>
      </header>

      {rankings.length > 0 && (
        <section className="mt-10">
          <div className="flex items-end justify-between border-b border-[#D6D1C7] pb-3">
            <h2 className="font-editorial text-2xl font-medium text-[#111111]">
              Rankings em {categoria.nome}
            </h2>
            <span className="font-mono-tech text-xs text-[#52504B] tabular-nums">
              {rankings.length} selecionado{rankings.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rankings.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      )}

      <AdBanner slotKey="category_mid" />

      {(guias.length > 0 || comparativos.length > 0) && (
        <section className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {guias.length > 0 && (
            <div>
              <h2 className="rubric border-b-2 border-[#111111] pb-2.5 text-[#111111]">
                Guias de compra
              </h2>
              <div className="divide-y divide-[#D6D1C7]">
                {guias.map((guia) => (
                  <article key={guia.slug} className="py-5">
                    <h3 className="font-editorial text-2xl font-medium text-[#111111]">
                      <Link
                        href={`/guias/${guia.slug}`}
                        className="hover:text-[#A63429]"
                      >
                        {guia.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-[#52504B]">
                      {guia.resumo}
                    </p>
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="font-mono-tech mt-3 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-[#A63429]"
                    >
                      Ler guia ({guia.tempoLeituraMin} min)
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {comparativos.length > 0 && (
            <div>
              <h2 className="rubric border-b-2 border-[#111111] pb-2.5 text-[#111111]">
                Comparativos diretos
              </h2>
              <div className="divide-y divide-[#D6D1C7]">
                {comparativos.map((comp) => (
                  <article key={comp.slug} className="py-5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
                      {comp.opcaoANome} × {comp.opcaoBNome}
                    </div>
                    <h3 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                      <Link
                        href={`/comparativos/${comp.slug}`}
                        className="hover:text-[#A63429]"
                      >
                        {comp.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-[#52504B]">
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
