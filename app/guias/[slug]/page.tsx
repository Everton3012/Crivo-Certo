import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckSquare, Clock, Scale } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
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
          <header className="max-w-[68ch] border-b border-[#E5DFD5] pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5762]">
              {categoria && (
                <Link
                  href={`/${categoria.slug}`}
                  className="rounded-full bg-[#E8F2F4] px-3 py-1 font-semibold text-[#0F4C5C] hover:bg-[#d8e8ec]"
                >
                  {categoria.nome}
                </Link>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
                {guia.tempoLeituraMin} min de leitura
              </span>
              <span className="tabular-nums">
                Atualizado em {guia.atualizadoEm.split("-").reverse().join("/")}
              </span>
            </div>
            <h1 className="font-editorial mt-4 text-3xl font-bold tracking-tight text-[#182026] sm:text-4xl">
              {guia.titulo}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#3B4752] sm:text-lg">
              {guia.resumo}
            </p>
          </header>

          {/* Sumário */}
          <nav
            aria-label="Neste guia"
            className="mt-6 max-w-[68ch] rounded-xl border border-[#E5DFD5] bg-white p-5"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
              Neste guia
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm">
              {guia.secoes.map((secao) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="inline-flex min-h-[32px] items-center font-medium text-[#2C363F] hover:text-[#0F4C5C] hover:underline underline-offset-2"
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
                {/* P0-2: scroll-mt-32 compensa o cabeçalho sticky de 2 camadas */}
                <section id={secao.id} className="scroll-mt-32">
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
          <section className="mt-10 max-w-[68ch] rounded-2xl border border-[#CCE0D4] bg-[#ECF4F0]/65 p-6">
            <h2 className="font-editorial inline-flex items-center gap-2 text-xl font-bold text-[#182026]">
              <CheckSquare className="size-5 text-[#2D6A4F]" aria-hidden="true" />
              Checklist antes de finalizar a compra
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#2C363F]">
              {guia.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2D6A4F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ unificado */}
          <section className="mt-10 max-w-[68ch]">
            <FaqAccordion items={guia.faq} />
          </section>

          {/* Relacionados */}
          {(rankingsRel.length > 0 || comparativosRel.length > 0) && (
            <section className="mt-10 max-w-[68ch] border-t border-[#E5DFD5] pt-8">
              <h2 className="font-editorial text-xl font-bold text-[#182026]">
                Rankings e comparativos relacionados
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
                  >
                    <span className="text-xs font-semibold text-[#0F4C5C]">
                      Ranking completo
                    </span>
                    <div className="font-editorial mt-1 text-base font-bold text-[#182026]">
                      {r.titulo}
                    </div>
                  </Link>
                ))}
                {comparativosRel.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/comparativos/${c.slug}`}
                    className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                      <Scale className="size-3.5" aria-hidden="true" />
                      Comparativo
                    </span>
                    <div className="font-editorial mt-1 text-base font-bold text-[#182026]">
                      {c.titulo}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6">
          {rankingsRel.length > 0 && (
            <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
                Veja os modelos
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {rankingsRel.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/${r.categoriaSlug}/${r.slug}`}
                      className="font-semibold text-[#182026] hover:text-[#0F4C5C] hover:underline underline-offset-2"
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
