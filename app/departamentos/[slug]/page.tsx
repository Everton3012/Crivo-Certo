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
  getRankingsPorCategoria,
} from "@/lib/catalogo"
import {
  getDepartamentoAtivoBySlug,
  getDepartamentosAtivos,
  getProdutosEnriquecidos,
  getTiposProdutoPorDepartamento,
} from "@/lib/discovery"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getDepartamentosAtivos().map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const dept = getDepartamentoAtivoBySlug(slug)
  if (!dept) return { title: "Departamento não encontrado" }

  return {
    title: `${dept.nome}: Categorias, Tipos e Filtros`,
    description: dept.descricaoSeo,
    alternates: { canonical: `/departamentos/${dept.slug}` },
    openGraph: {
      title: `${dept.nome} | ${SITE_NAME}`,
      description: dept.descricaoSeo,
      type: "website",
      locale: "pt_BR",
    },
  }
}

export default async function DepartamentoDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const dept = getDepartamentoAtivoBySlug(slug)
  if (!dept) notFound()

  const tipos = getTiposProdutoPorDepartamento(dept.slug).filter(
    (t) => t.status === "ativo"
  )
  const rankingsDept = dept.categoriasSlugs.flatMap((cSlug) =>
    getRankingsPorCategoria(cSlug)
  )
  const produtosDept = getProdutosEnriquecidos().filter(
    (e) => e.departamento.slug === dept.slug
  )

  const path = `/departamentos/${dept.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Departamentos", path: "/departamentos" },
    { name: dept.nome, path },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-5 border-b-2 border-[#111111] pb-6 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="rubric text-[#A63429]">
            Departamento · {produtosDept.length} modelos classificados
          </span>
          <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
            {dept.nome}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#52504B]">
            {dept.descricaoSeo}
          </p>
        </div>

        <Link
          href={`/explorar?departamento=${dept.slug}`}
          className="font-mono-tech inline-flex min-h-[44px] shrink-0 items-center border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] hover:border-[#A63429] hover:bg-[#A63429]"
        >
          Filtrar {dept.nome} →
        </Link>
      </header>

      {/* TIPOS DE PRODUTO COM ESCALAS CONTEXTUAIS E ATRIBUTOS PRÓPRIOS */}
      <section className="mt-10">
        <div className="border-b border-[#D6D1C7] pb-3">
          <span className="rubric text-[#52504B]">
            Taxonomia configurável por tipo
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
            Tipos de produto, níveis contextuais e atributos
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {tipos.map((tipo) => {
            const count = produtosDept.filter(
              (p) => p.tipoProduto.slug === tipo.slug
            ).length
            return (
              <div
                key={tipo.slug}
                className="border-t-2 border-[#111111] bg-white p-6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-2xl font-medium text-[#111111]">
                    {tipo.nomePlural}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#A63429] tabular-nums">
                    {count} modelos
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#52504B]">
                  {tipo.descricao}
                </p>

                <div className="mt-4 border-t border-[#EDEAE2] pt-3">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                    Escala própria de níveis
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {tipo.escalaNiveis.map((n) => (
                      <Link
                        key={n.slug}
                        href={`/explorar?tipo=${tipo.slug}&nivel=${n.slug}`}
                        className="font-mono-tech border border-[#D6D1C7] bg-[#F7F5F0] px-2.5 py-1 text-[10.5px] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]"
                      >
                        {n.rotulo}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-[#EDEAE2] pt-3">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                    Atributos comparáveis
                  </span>
                  <p className="font-mono-tech mt-1 text-[11px] text-[#3A3936]">
                    {tipo.atributosDefinidos.map((a) => a.rotulo).join(" · ")}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6D1C7] pt-3">
                  <Link
                    href={`/explorar?tipo=${tipo.slug}`}
                    className="font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] hover:text-[#A63429]"
                  >
                    Filtrar e comparar {tipo.nomePlural.toLowerCase()}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  {tipo.categoriaSlug && (
                    <Link
                      href={`/${tipo.categoriaSlug}`}
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[#52504B] hover:text-[#111111]"
                    >
                      Categoria{" "}
                      {getCategoriaBySlug(tipo.categoriaSlug)?.nome ??
                        tipo.categoriaSlug}{" "}
                      →
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <AdBanner slotKey="category_mid" />

      {/* RANKINGS PUBLICADOS DO DEPARTAMENTO */}
      {rankingsDept.length > 0 && (
        <section className="mt-12">
          <div className="flex items-end justify-between border-b border-[#D6D1C7] pb-3">
            <h2 className="font-editorial text-2xl font-medium text-[#111111]">
              Rankings publicados em {dept.nome}
            </h2>
            <span className="font-mono-tech text-xs text-[#52504B] tabular-nums">
              {rankingsDept.length} selecionado
              {rankingsDept.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rankingsDept.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
