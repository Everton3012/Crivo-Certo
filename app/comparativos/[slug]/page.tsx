import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRightLeft, BookOpen, Check } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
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

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          <header className="border-b border-[#E5DFD5] pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5762]">
              {categoria && (
                <Link
                  href={`/${categoria.slug}`}
                  className="rounded-full bg-[#E8F2F4] px-3 py-1 font-semibold text-[#0F4C5C] hover:bg-[#d8e8ec]"
                >
                  {categoria.nome}
                </Link>
              )}
              <span className="tabular-nums">
                Atualizado em {comp.atualizadoEm.split("-").reverse().join("/")}
              </span>
            </div>
            <h1 className="font-editorial mt-4 text-3xl font-bold tracking-tight text-[#182026] sm:text-4xl">
              {comp.titulo}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#3B4752] sm:text-lg">
              {comp.resumo}
            </p>
          </header>

          <div className="editorial-prose mt-6 space-y-3">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Tabela lado a lado responsiva */}
          <section className="mt-8">
            <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#182026]">
              Comparação lado a lado
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white shadow-2xs">
              <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD5] bg-[#F2EFE9]/70 px-4 py-2 text-[11px] font-semibold text-[#4B5762] sm:hidden">
                <span className="inline-flex items-center gap-1.5">
                  <ArrowRightLeft className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
                  Deslize para ver as duas opções
                </span>
                <span aria-hidden="true" className="text-[#0F4C5C]">→</span>
              </div>
              <div className="relative">
                <div className="w-full overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Comparação lado a lado entre {comp.opcaoANome} e{" "}
                      {comp.opcaoBNome}
                    </caption>
                    <thead>
                      <tr className="border-b border-[#E5DFD5] bg-[#F2EFE9] text-xs font-bold uppercase tracking-wider text-[#3B4752]">
                        <th
                          scope="col"
                          className="sticky left-0 z-10 w-[128px] max-w-[140px] bg-[#F2EFE9] px-3 py-3 shadow-[1px_0_0_0_#e5dfd5] sm:w-auto sm:max-w-none sm:px-4 sm:py-3.5"
                        >
                          Critério
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-[#0F4C5C]">
                          {comp.opcaoANome}
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-[#1F4E3A]">
                          {comp.opcaoBNome}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EFE9]">
                      {comp.tabela.map((row) => (
                        <tr key={row.criterio} className="hover:bg-[#FAF8F4]">
                          <th
                            scope="row"
                            className="sticky left-0 z-10 w-[128px] max-w-[140px] bg-white px-3 py-3 font-semibold leading-snug text-[#182026] shadow-[1px_0_0_0_#e5dfd5] sm:w-auto sm:max-w-none sm:px-4 sm:py-3.5"
                          >
                            {row.criterio}
                          </th>
                          <td className="px-4 py-3.5 text-[#2C363F]">
                            {row.opcaoA}
                          </td>
                          <td className="px-4 py-3.5 text-[#2C363F]">
                            {row.opcaoB}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/75 to-transparent sm:hidden"
                />
              </div>
            </div>
          </section>

          <AdInArticle />

          {/* Vantagens de cada opção */}
          <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#CBDCE2] bg-white p-5">
              <span className="inline-block rounded-full bg-[#E8F2F4] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#0F4C5C]">
                Opção A
              </span>
              <h2 className="font-editorial mt-2 text-xl font-bold text-[#182026]">
                {comp.opcaoANome}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#2C363F]">
                {comp.prosOpcaoA.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#0F4C5C]"
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl bg-[#E8F2F4]/60 p-3 text-xs leading-relaxed text-[#2C363F]">
                <strong className="text-[#0F4C5C]">Quando escolher:</strong>{" "}
                {comp.quandoEscolherA}
              </p>
            </div>

            <div className="rounded-2xl border border-[#CCE0D4] bg-white p-5">
              <span className="inline-block rounded-full bg-[#ECF4F0] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1F4E3A]">
                Opção B
              </span>
              <h2 className="font-editorial mt-2 text-xl font-bold text-[#182026]">
                {comp.opcaoBNome}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#2C363F]">
                {comp.prosOpcaoB.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#2D6A4F]"
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl bg-[#ECF4F0]/70 p-3 text-xs leading-relaxed text-[#2C363F]">
                <strong className="text-[#1F4E3A]">Quando escolher:</strong>{" "}
                {comp.quandoEscolherB}
              </p>
            </div>
          </section>

          {/* Veredito */}
          <section className="mt-8 rounded-2xl border border-[#0F4C5C]/25 bg-[#E8F2F4]/60 p-6">
            <h2 className="font-editorial text-xl font-bold text-[#182026]">
              Veredito prático
            </h2>
            <p className="mt-2 text-[15px] leading-7 text-[#2C363F]">
              {comp.veredito}
            </p>
          </section>

          {/* FAQ unificado */}
          <section className="mt-10">
            <FaqAccordion items={comp.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10 border-t border-[#E5DFD5] pt-8">
              <h2 className="font-editorial text-xl font-bold text-[#182026]">
                Explore também
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
                  >
                    <span className="text-xs font-semibold text-[#0F4C5C]">
                      Ranking relacionado
                    </span>
                    <div className="font-editorial mt-1 text-base font-bold text-[#182026]">
                      {r.titulo}
                    </div>
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                      <BookOpen className="size-3.5" aria-hidden="true" />
                      Guia relacionado
                    </span>
                    <div className="font-editorial mt-1 text-base font-bold text-[#182026]">
                      {g.titulo}
                    </div>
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
