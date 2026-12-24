import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckSquare, Clock, Scale } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getComparativoBySlug,
  getGuiaBySlug,
  getGuiasPublicados,
  getRankingBySlug,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getGuiasPublicados().map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const guia = getGuiaBySlug(slug)
  if (!guia) return { title: "Guia não encontrado" }

  return {
    title: guia.tituloSeo,
    description: guia.metaDescription,
    alternates: { canonical: `/guias/${guia.slug}` },
    openGraph: {
      type: "article",
      title: guia.tituloSeo,
      description: guia.metaDescription,
      publishedTime: guia.publicadoEm,
      modifiedTime: guia.atualizadoEm,
      locale: "pt_BR",
    },
  }
}

export default async function GuiaDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const guia = getGuiaBySlug(slug)
  if (!guia) notFound()

  const categoria = getCategoriaBySlug(guia.categoriaSlug)
  const path = `/guias/${guia.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Guias", path: "/guias" },
    { name: guia.titulo, path },
  ]

  const rankingsRel = guia.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const comparativosRel = guia.comparativosRelacionados
    .map((s) => getComparativoBySlug(s))
    .filter((c) => c !== undefined)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: guia.titulo,
          description: guia.metaDescription,
          path,
          datePublished: guia.publicadoEm,
          dateModified: guia.atualizadoEm,
        })}
      />
      <JsonLd data={buildFaqJsonLd(guia.faq)} />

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
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" aria-hidden="true" />
                {guia.tempoLeituraMin} min de leitura
              </span>
              <span>Atualizado em {guia.atualizadoEm.split("-").reverse().join("/")}</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {guia.titulo}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {guia.resumo}
            </p>
          </header>

          {/* Sumário */}
          <nav
            aria-label="Neste guia"
            className="mt-6 rounded-xl border border-slate-200 bg-white p-4"
          >
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Neste guia
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {guia.secoes.map((secao) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="font-medium text-teal-800 hover:underline underline-offset-2"
                  >
                    {secao.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="editorial-prose mt-6 space-y-4">
            {guia.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}

            {guia.secoes.map((secao, idx) => (
              <div key={secao.id}>
                <section id={secao.id} className="scroll-mt-24">
                  <h2>{secao.titulo}</h2>
                  <div className="space-y-3">
                    {secao.paragrafos.map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                  </div>
                  {secao.topicos && secao.topicos.length > 0 && (
                    <ul>
                      {secao.topicos.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </section>
                {idx === 1 && <AdInArticle />}
              </div>
            ))}
          </div>

          {/* Checklist */}
          <section className="mt-10 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
            <h2 className="inline-flex items-center gap-2 text-lg font-bold text-slate-900">
              <CheckSquare className="size-5 text-teal-700" aria-hidden="true" />
              Checklist antes de finalizar a compra
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {guia.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-teal-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Perguntas frequentes
            </h2>
            <div className="mt-4 space-y-3">
              {guia.faq.map((item) => (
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

          {/* Relacionados */}
          {(rankingsRel.length > 0 || comparativosRel.length > 0) && (
            <section className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-xl font-bold text-slate-900">
                Rankings e comparativos relacionados
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <span className="text-xs font-semibold text-teal-800">
                      Ranking completo
                    </span>
                    <div className="mt-1 font-bold text-slate-900">{r.titulo}</div>
                  </Link>
                ))}
                {comparativosRel.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/comparativos/${c.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                      <Scale className="size-3.5" aria-hidden="true" />
                      Comparativo
                    </span>
                    <div className="mt-1 font-bold text-slate-900">{c.titulo}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6">
          {rankingsRel.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                Veja os modelos
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {rankingsRel.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/${r.categoriaSlug}/${r.slug}`}
                      className="font-semibold text-teal-800 hover:underline underline-offset-2"
                    >
                      {r.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <AdSidebar />
        </aside>
      </div>
    </div>
  )
}
