import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { ComparisonMatrixAB } from "@/components/comparativos/ComparisonMatrixAB"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getComparativoBySlug,
  getComparativosPublicados,
  getGuiaBySlug,
  getRankingBySlug,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getComparativosPublicados().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const comp = getComparativoBySlug(slug)
  if (!comp) return { title: "Comparativo não encontrado" }

  return {
    title: comp.tituloSeo,
    description: comp.metaDescription,
    alternates: { canonical: `/comparativos/${comp.slug}` },
    openGraph: {
      type: "article",
      title: comp.tituloSeo,
      description: comp.metaDescription,
      publishedTime: comp.publicadoEm,
      modifiedTime: comp.atualizadoEm,
      locale: "pt_BR",
    },
  }
}

export default async function ComparativoDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const comp = getComparativoBySlug(slug)
  if (!comp) notFound()

  const categoria = getCategoriaBySlug(comp.categoriaSlug)
  const path = `/comparativos/${comp.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Comparativos", path: "/comparativos" },
    { name: comp.titulo, path },
  ]

  const rankingsRel = comp.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const guiasRel = comp.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: comp.titulo,
          description: comp.metaDescription,
          path,
          datePublished: comp.publicadoEm,
          dateModified: comp.atualizadoEm,
        })}
      />
      <JsonLd data={buildFaqJsonLd(comp.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      {/* PLACAR FRENTE A FRENTE — DISTINÇÃO TOTAL EM RELAÇÃO A GUIAS E RANKINGS */}
      <header className="border-t-2 border-[#A63429] bg-[#141413] px-6 py-8 text-[#F7F5F0] sm:px-10 sm:py-10">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#B5B0A6]">
          <span className="text-[#E6887D]">Comparativo direto</span>
          {categoria && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={`/${categoria.slug}`}
                className="text-[#F7F5F0] hover:underline underline-offset-4"
              >
                {categoria.nome}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Atualizado em {comp.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#F7F5F0] sm:text-5xl">
          {comp.titulo}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#C9C4BA]">
          {comp.resumo}
        </p>

        {/* Barra de duelo A × B */}
        <div className="mt-7 grid grid-cols-1 items-center gap-3 border-t border-white/15 pt-6 sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#B5B0A6]">
              Opção A
            </span>
            <div className="font-editorial mt-0.5 text-2xl font-medium text-[#F7F5F0]">
              {comp.opcaoANome}
            </div>
          </div>

          <span
            aria-hidden="true"
            className="font-editorial text-2xl italic text-[#E6887D] sm:px-6"
          >
            ×
          </span>

          <div className="sm:text-right">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#E6887D]">
              Opção B
            </span>
            <div className="font-editorial mt-0.5 text-2xl font-medium text-[#F7F5F0]">
              {comp.opcaoBNome}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Matriz comparativa interativa A vs B */}
          <section className="mt-10">
            <div className="mb-4">
              <span className="rubric text-[#A63429]">Diferenças objetivas</span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Comparação critério a critério
              </h2>
            </div>
            <ComparisonMatrixAB
              opcaoANome={comp.opcaoANome}
              opcaoBNome={comp.opcaoBNome}
              tabela={comp.tabela}
            />
          </section>

          <AdInArticle />

          {/* Duelo aberto em duas colunas sem cards arredondados */}
          <section className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-0">
            <div className="border-t-2 border-[#111111] pt-5 sm:pr-8">
              <span className="rubric text-[#52504B]">Opção A</span>
              <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                Vantagens: {comp.opcaoANome}
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#222220]">
                {comp.prosOpcaoA.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono-tech font-semibold text-[#111111]"
                    >
                      +
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 border-[#111111] pl-3.5 text-xs leading-relaxed text-[#3A3936]">
                <strong className="font-mono-tech uppercase tracking-[0.06em] text-[#111111]">
                  Quando escolher:
                </strong>{" "}
                {comp.quandoEscolherA}
              </p>
            </div>

            <div className="border-t-2 border-[#A63429] pt-5 sm:border-l sm:border-l-[#D6D1C7] sm:pl-8">
              <span className="rubric text-[#A63429]">Opção B</span>
              <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                Vantagens: {comp.opcaoBNome}
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#222220]">
                {comp.prosOpcaoB.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono-tech font-semibold text-[#A63429]"
                    >
                      +
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 border-[#A63429] pl-3.5 text-xs leading-relaxed text-[#3A3936]">
                <strong className="font-mono-tech uppercase tracking-[0.06em] text-[#A63429]">
                  Quando escolher:
                </strong>{" "}
                {comp.quandoEscolherB}
              </p>
            </div>
          </section>

          {/* Veredito prático */}
          <section className="mt-12 border-t-2 border-[#A63429] bg-[#EDEAE2] p-6 sm:p-8">
            <span className="rubric text-[#A63429]">Síntese de decisão</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
              Veredito prático
            </h2>
            <p className="mt-3 max-w-[65ch] text-[16px] leading-[1.75] text-[#222220]">
              {comp.veredito}
            </p>
          </section>

          {/* FAQ */}
          <section className="mt-14">
            <FaqAccordion items={comp.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Continue no mesmo tema
              </h2>
              <div className="mt-4 divide-y divide-[#D6D1C7]">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
                        Ranking relacionado
                      </span>
                      <div className="font-editorial mt-0.5 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#52504B]" aria-hidden="true" />
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                        Guia relacionado
                      </span>
                      <div className="font-editorial mt-0.5 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                        {g.titulo}
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#52504B]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6 lg:border-l lg:border-[#D6D1C7] lg:pl-8">
          <AdSidebar />
        </aside>
      </div>
    </div>
  )
}
