import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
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

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-bold text-primary">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Guia de compra
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-surface-elevated px-3 py-1 font-semibold text-foreground/90 hover:bg-accent hover:text-primary"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            {guia.tempoLeituraMin} min de leitura
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground tabular-nums">
            Atualizado em {guia.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
          {guia.titulo}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {guia.resumo}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          {/* Sumário mobile (<lg) */}
          <nav
            aria-label="Neste guia"
            className="mb-6 rounded-2xl border border-border bg-accent p-5 lg:hidden"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-primary">
              Neste guia
            </div>
            <ol className="mt-3 space-y-2 text-sm">
              {guia.secoes.map((secao, idx) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="inline-flex items-baseline gap-2.5 font-semibold text-foreground hover:text-primary"
                  >
                    <span className="text-xs font-bold text-primary tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>{secao.titulo}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Corpo do guia */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
            <div className="guide-prose space-y-5">
              {guia.introducao.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}

              {guia.secoes.map((secao, idx) => (
                <div key={secao.id}>
                  <section id={secao.id} className="scroll-mt-32">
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
          </div>

          {/* Checklist prático */}
          <section className="mt-8 rounded-2xl border border-positive-border bg-positive-soft p-6 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-bold text-positive">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Checklist rápido
            </span>
            <h2 className="font-heading mt-2.5 text-2xl font-extrabold text-foreground">
              O que conferir antes de comprar
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/90">
              {guia.checklist.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-card p-3.5 shadow-2xs"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-positive-border bg-positive-soft font-mono text-xs font-bold text-positive tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <FaqAccordion items={guia.faq} />
          </section>

          {(rankingsRel.length > 0 || comparativosRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-foreground">
                Próximas leituras recomendadas
              </h2>
              <div className="mt-4 space-y-3">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-warning-soft px-2.5 py-0.5 text-[11px] font-bold text-warning">
                        Ranking completo
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-foreground group-hover:text-primary">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                {comparativosRel.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/comparativos/${c.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/70"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-positive-soft px-2.5 py-0.5 text-[11px] font-bold text-positive">
                        Comparativo A vs B
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-foreground group-hover:text-positive">
                        {c.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-positive"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sidebar desktop */}
        <aside className="space-y-6">
          <nav
            aria-label="Sumário do guia"
            className="hidden rounded-2xl border border-border bg-card p-5 shadow-2xs lg:block"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-primary">
              Neste guia
            </div>
            <ol className="mt-3 space-y-2.5 text-sm">
              {guia.secoes.map((secao, idx) => (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    className="flex items-baseline gap-2.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="text-xs font-bold text-primary tabular-nums">
                      {idx + 1}.
                    </span>
                    <span className="leading-snug font-medium">
                      {secao.titulo}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {rankingsRel.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-2xs">
              <div className="text-xs font-bold uppercase tracking-wider text-positive">
                Modelos selecionados
              </div>
              <ul className="mt-3 divide-y divide-border/70">
                {rankingsRel.map((r) => (
                  <li key={r.id} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={`/${r.categoriaSlug}/${r.slug}`}
                      className="font-heading text-sm font-bold leading-snug text-foreground hover:text-primary"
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
