import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpen, Check } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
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
          <header className="border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              {categoria && (
                <Link
                  href={`/${categoria.slug}`}
                  className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800 ring-1 ring-teal-200"
                >
                  {categoria.nome}
                </Link>
              )}
              <span>
                Atualizado em {comp.atualizadoEm.split("-").reverse().join("/")}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {comp.titulo}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {comp.resumo}
            </p>
          </header>

          <div className="editorial-prose mt-6 space-y-3">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Tabela lado a lado */}
          <section className="mt-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Comparação lado a lado
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
                    <th scope="col" className="px-4 py-3.5">
                      Critério
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-teal-900">
                      {comp.opcaoANome}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-slate-900">
                      {comp.opcaoBNome}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comp.tabela.map((row) => (
                    <tr key={row.criterio}>
                      <th
                        scope="row"
                        className="px-4 py-3.5 font-semibold text-slate-900"
                      >
                        {row.criterio}
                      </th>
                      <td className="px-4 py-3.5 text-slate-700">
                        {row.opcaoA}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {row.opcaoB}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <AdInArticle />

          {/* Vantagens de cada opção */}
          <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Vantagens: {comp.opcaoANome}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {comp.prosOpcaoA.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                <strong>Quando escolher:</strong> {comp.quandoEscolherA}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Vantagens: {comp.opcaoBNome}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {comp.prosOpcaoB.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                <strong>Quando escolher:</strong> {comp.quandoEscolherB}
              </p>
            </div>
          </section>

          {/* Veredito */}
          <section className="mt-8 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
            <h2 className="text-xl font-bold text-slate-900">Veredito prático</h2>
            <p className="mt-2 text-[15px] leading-7 text-slate-700">
              {comp.veredito}
            </p>
          </section>

          {/* FAQ */}
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Perguntas frequentes
            </h2>
            <div className="mt-4 space-y-3">
              {comp.faq.map((item) => (
                <details
                  key={item.pergunta}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <summary className="cursor-pointer font-semibold text-slate-900">
                    {item.pergunta}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {item.resposta}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-xl font-bold text-slate-900">
                Explore também
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <span className="text-xs font-semibold text-teal-800">
                      Ranking relacionado
                    </span>
                    <div className="mt-1 font-bold text-slate-900">{r.titulo}</div>
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                      <BookOpen className="size-3.5" aria-hidden="true" />
                      Guia relacionado
                    </span>
                    <div className="mt-1 font-bold text-slate-900">{g.titulo}</div>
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
