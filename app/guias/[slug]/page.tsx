import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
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

      {/* CABEÇALHO DE ENSAIO EDITORIAL */}
      <header className="max-w-4xl border-b-2 border-[#111111] pb-8">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">Guia de compra</span>
          {categoria && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={`/${categoria.slug}`}
                className="text-[#111111] hover:text-[#A63429]"
              >
                {categoria.nome}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span>{guia.tempoLeituraMin} min de leitura</span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Atualizado em {guia.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#111111] sm:text-5xl">
          {guia.titulo}
        </h1>

        <p className="mt-4 max-w-[65ch] text-lg leading-[1.68] text-[#3A3936]">
          {guia.resumo}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,65ch)_1fr]">
        <article className="min-w-0">
          {/* Sumário mobile (<lg) */}
          <nav
            aria-label="Neste guia"
            className="mb-8 border-y border-[#D6D1C7] py-4 lg:hidden"
          >
            <div className="rubric text-[#A63429]">Neste guia</div>
            <ol className="mt-3 space-y-2 text-sm">
              {guia.secoes.map((secao, idx) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="inline-flex items-baseline gap-2.5 text-[#111111] hover:text-[#A63429]"
                  >
                    <span className="font-mono-tech text-[11px] text-[#8D877C] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{secao.titulo}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Texto corrido com largura de leitura otimizada */}
          <div className="editorial-prose space-y-5">
            {guia.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}

            {guia.secoes.map((secao, idx) => (
              <div key={secao.id}>
                <section id={secao.id} className="scroll-mt-24">
                  <h2>{secao.titulo}</h2>
                  <div className="space-y-4">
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

          {/* Checklist editorial em Pedra */}
          <section className="mt-12 border-t-2 border-[#111111] bg-[#EDEAE2] p-6 sm:p-7">
            <span className="rubric text-[#A63429]">Conferência prática</span>
            <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
              Checklist antes de finalizar a compra
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222220]">
              {guia.checklist.map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-mono-tech text-[11px] font-semibold text-[#A63429] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ unificado */}
          <section className="mt-14">
            <FaqAccordion items={guia.faq} />
          </section>

          {/* Relacionados */}
          {(rankingsRel.length > 0 || comparativosRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Próxima leitura recomendada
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
                        Ranking completo
                      </span>
                      <div className="font-editorial mt-0.5 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#52504B]" aria-hidden="true" />
                  </Link>
                ))}
                {comparativosRel.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/comparativos/${c.slug}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                        Comparativo A × B
                      </span>
                      <div className="font-editorial mt-0.5 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                        {c.titulo}
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#52504B]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Coluna lateral editorial (lg+): Sumário + Rankings + AdSidebar */}
        <aside className="space-y-8 lg:border-l lg:border-[#D6D1C7] lg:pl-8">
          <nav aria-label="Sumário do guia" className="hidden lg:block">
            <div className="rubric border-b border-[#111111] pb-2 text-[#111111]">
              Sumário do guia
            </div>
            <ol className="mt-3 space-y-2.5 text-sm">
              {guia.secoes.map((secao, idx) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="flex items-baseline gap-2.5 text-[#52504B] transition-colors hover:text-[#A63429]"
                  >
                    <span className="font-mono-tech text-[10px] text-[#8D877C] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="leading-snug">{secao.titulo}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {rankingsRel.length > 0 && (
            <div className="border-t border-[#D6D1C7] pt-5">
              <div className="rubric text-[#A63429]">Modelos selecionados</div>
              <ul className="mt-3 divide-y divide-[#EDEAE2]">
                {rankingsRel.map((r) => (
                  <li key={r.id} className="py-2.5">
                    <Link
                      href={`/${r.categoriaSlug}/${r.slug}`}
                      className="font-editorial text-lg font-medium leading-snug text-[#111111] hover:text-[#A63429]"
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
