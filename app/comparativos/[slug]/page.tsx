import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, Scale } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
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

      {/* Placar amigável A vs B */}
      <header className="rounded-3xl border border-blue-200 bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDF4] p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-bold text-[#1D4ED8] shadow-2xs">
            <Scale className="size-3.5" aria-hidden="true" />
            Comparativo A vs B
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-white px-3 py-1 font-semibold text-slate-700 shadow-2xs hover:text-[#2563EB]"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="text-slate-500 tabular-nums">
            Atualizado em {comp.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl">
          {comp.titulo}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          {comp.resumo}
        </p>

        <div className="mt-6 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-2xl border border-blue-200 bg-white p-4 shadow-2xs">
            <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
              Opção A
            </span>
            <div className="font-heading mt-1.5 text-xl font-extrabold text-[#1F2937]">
              {comp.opcaoANome}
            </div>
          </div>

          <span
            aria-hidden="true"
            className="mx-auto inline-flex size-10 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white shadow-2xs"
          >
            VS
          </span>

          <div className="rounded-2xl border border-green-200 bg-white p-4 shadow-2xs">
            <span className="inline-flex rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
              Opção B
            </span>
            <div className="font-heading mt-1.5 text-xl font-extrabold text-[#1F2937]">
              {comp.opcaoBNome}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Matriz comparativa interativa A vs B */}
          <section className="mt-8">
            <div className="mb-4">
              <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
                Diferenças reais
              </span>
              <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-[#1F2937]">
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

          {/* Vantagens lado a lado */}
          <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-2xs">
              <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
                Opção A
              </span>
              <h2 className="font-heading mt-2 text-xl font-extrabold text-[#1F2937]">
                Vantagens: {comp.opcaoANome}
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                {comp.prosOpcaoA.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-xl bg-[#EFF6FF]/70 p-3.5 text-xs leading-relaxed text-slate-700">
                <strong className="font-bold text-[#1D4ED8]">
                  Quando escolher:
                </strong>{" "}
                {comp.quandoEscolherA}
              </div>
            </div>

            <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-2xs">
              <span className="inline-flex rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                Opção B
              </span>
              <h2 className="font-heading mt-2 text-xl font-extrabold text-[#1F2937]">
                Vantagens: {comp.opcaoBNome}
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                {comp.prosOpcaoB.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[#16A34A]"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-xl bg-[#F0FDF4]/80 p-3.5 text-xs leading-relaxed text-slate-700">
                <strong className="font-bold text-[#15803D]">
                  Quando escolher:
                </strong>{" "}
                {comp.quandoEscolherB}
              </div>
            </div>
          </section>

          {/* Veredito prático */}
          <section className="mt-8 rounded-2xl border border-yellow-300 bg-[#FEFCE8] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#1F2937]">
              Resumo da decisão
            </span>
            <h2 className="font-heading mt-2.5 text-2xl font-extrabold text-[#1F2937]">
              Veredito prático
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {comp.veredito}
            </p>
          </section>

          <section className="mt-10">
            <FaqAccordion items={comp.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Continue pesquisando
              </h2>
              <div className="mt-4 space-y-3">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#FEFCE8] px-2.5 py-0.5 text-[11px] font-bold text-[#854D0E]">
                        Ranking relacionado
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-slate-400 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        Guia relacionado
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                        {g.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-slate-400 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6">
          <AdSidebar />
        </aside>
      </div>
    </div>
  )
}
