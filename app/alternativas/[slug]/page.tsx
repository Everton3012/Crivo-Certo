import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, RefreshCw } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { ProductVisual } from "@/components/products/ProductVisual"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
import { JsonLd } from "@/components/seo/JsonLd"
import { getLoja } from "@/data/lojas"
import { resolverLinkOferta } from "@/lib/affiliates"
import {
  getAlternativaBySlug,
  getAlternativasPublicadas,
  getCategoriaBySlug,
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductsItemListJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getAlternativasPublicadas().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getAlternativaBySlug(slug)
  if (!item) return { title: "Alternativas não encontradas" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/alternativas/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.tituloSeo,
      description: item.metaDescription,
      publishedTime: item.publicadoEm,
      modifiedTime: item.atualizadoEm,
      locale: "pt_BR",
    },
  }
}

export default async function AlternativasDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const item = getAlternativaBySlug(slug)
  if (!item) notFound()

  const referencia = getProdutoById(item.produtoReferenciaId)
  if (!referencia) notFound()

  const categoria = getCategoriaBySlug(item.categoriaSlug)
  const alternativasResolvidas = item.alternativas
    .map((alt) => {
      const produto = getProdutoById(alt.produtoId)
      return produto ? { ...alt, produto } : null
    })
    .filter((entry) => entry !== null)

  const path = `/alternativas/${item.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Alternativas", path: "/alternativas" },
    { name: `Alternativas ao ${referencia.nome}`, path },
  ]

  const rankingsRel = item.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const guiasRel = item.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)

  const ofertasRef = referencia.ofertas
    .filter((o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo")
    .map((o) => resolverLinkOferta(o, referencia))

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: item.titulo,
          description: item.metaDescription,
          path,
          datePublished: item.publicadoEm,
          dateModified: item.atualizadoEm,
        })}
      />
      <JsonLd
        data={buildProductsItemListJsonLd({
          name: item.titulo,
          path,
          produtos: alternativasResolvidas.map((a) => a.produto),
        })}
      />
      <JsonLd data={buildFaqJsonLd(item.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 font-bold text-warning">
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Alternativas reais
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-surface-elevated px-3 py-1 font-semibold text-foreground/90 hover:text-primary"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="text-muted-foreground tabular-nums">
            Atualizado em {item.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-3.5 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
          {item.titulo}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {item.resumo}
        </p>
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      {/* CARTÃO DO MODELO DE REFERÊNCIA */}
      <section
        aria-label="Modelo de referência"
        className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-7"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
              Modelo de referência
            </span>
            <h2 className="font-heading mt-2.5 text-2xl font-extrabold text-foreground sm:text-3xl">
              {referencia.nome}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {referencia.resumo}
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 text-xs sm:grid-cols-3">
              {referencia.especificacoes.slice(0, 3).map((spec) => (
                <div key={spec.chave}>
                  <dt className="font-semibold text-muted-foreground">{spec.chave}</dt>
                  <dd className="mt-0.5 font-bold text-foreground">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap gap-2">
            {ofertasRef.slice(0, 2).map((oferta, oIdx) => (
              <AffiliateButton
                key={oferta.lojaId}
                oferta={oferta}
                produtoId={referencia.id}
                produtoNome={referencia.nome}
                contexto={`alternativas-ref:${item.slug}`}
                compact
                emphasis={oIdx === 0 ? "primary" : "secondary"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* O que manter vs o que pode abrir mão */}
      <section className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-positive-border bg-positive-soft p-5">
          <span className="text-xs font-bold text-positive">
            O que vale manter na troca
          </span>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
            {item.oQueManter.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-positive"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <span className="text-xs font-bold text-muted-foreground">
            O que você pode abrir mão para economizar ou ganhar conforto
          </span>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {item.oQuePodeAbrirMao.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-border bg-card p-6 shadow-2xs">
            {item.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* TABELA DELTA */}
          <section className="mt-8">
            <div className="mb-4">
              <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary">
                O que iguala e o que muda
              </span>
              <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-foreground">
                Resumo contra o {referencia.modelo}
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xs">
              <div className="hidden grid-cols-[195px_1fr_1fr] border-b border-border bg-surface-subtle text-xs font-bold sm:grid">
                <div className="px-4 py-3 text-muted-foreground">Alternativa</div>
                <div className="border-l border-border px-4 py-3 text-positive">
                  O que iguala
                </div>
                <div className="border-l border-border px-4 py-3 text-attention">
                  O que muda
                </div>
              </div>
              <div className="divide-y divide-border">
                {alternativasResolvidas.map((alt) => (
                  <div
                    key={alt.produto.id}
                    className="grid grid-cols-1 sm:grid-cols-[195px_1fr_1fr]"
                  >
                    <div className="bg-surface-subtle px-4 py-3.5 sm:bg-transparent">
                      <a
                        href={`#produto-${alt.produto.id}`}
                        className="font-heading text-base font-bold text-foreground hover:text-primary"
                      >
                        {alt.produto.nome}
                      </a>
                      <div className="mt-0.5 text-[11px] font-semibold text-muted-foreground">
                        {alt.perfilAlternativa}
                      </div>
                    </div>
                    <div className="border-t border-border/70 px-4 py-3.5 text-xs leading-relaxed text-foreground/90 sm:border-t-0 sm:border-l sm:border-border">
                      <span className="mb-1 inline-flex rounded-full bg-positive-soft px-2 py-0.5 text-[10px] font-bold text-positive sm:hidden">
                        O que iguala
                      </span>
                      <div>{alt.oQueIguala}</div>
                    </div>
                    <div className="border-t border-border/70 px-4 py-3.5 text-xs leading-relaxed text-foreground/90 sm:border-t-0 sm:border-l sm:border-border">
                      <span className="mb-1 inline-flex rounded-full bg-attention-soft px-2 py-0.5 text-[10px] font-bold text-attention sm:hidden">
                        O que muda
                      </span>
                      <div>{alt.oQueMuda}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <AdInArticle />

          {/* Fichas das alternativas */}
          <section className="mt-8 space-y-5">
            <div>
              <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary">
                Em detalhes
              </span>
              <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-foreground">
                {alternativasResolvidas.length} alternativas reais ao{" "}
                {referencia.modelo}
              </h2>
            </div>

            {alternativasResolvidas.map((alt, idx) => {
              const { produto } = alt
              const ofertas = produto.ofertas
                .filter(
                  (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
                )
                .map((o) => resolverLinkOferta(o, produto))

              return (
                <section
                  key={produto.id}
                  id={`produto-${produto.id}`}
                  className="scroll-mt-32 rounded-2xl border border-border bg-card p-5 shadow-2xs sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr]">
                    <ProductVisual produto={produto} posicao={idx + 1} />
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        #{idx + 1} · {alt.perfilAlternativa}
                      </span>
                      <h3 className="font-heading mt-2 text-xl font-extrabold text-foreground">
                        {produto.nome}
                      </h3>
                      <div className="mt-3 rounded-xl border-l-4 border-primary bg-surface-subtle p-3.5 text-sm leading-relaxed text-foreground/90">
                        <strong className="font-bold text-foreground">
                          Para quem compensa:
                        </strong>{" "}
                        {alt.paraQuemCompensa}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {ofertas.map((oferta, oIdx) => (
                          <AffiliateButton
                            key={oferta.lojaId}
                            oferta={oferta}
                            produtoId={produto.id}
                            produtoNome={produto.nome}
                            contexto={`alternativas:${item.slug}`}
                            compact
                            emphasis={oIdx === 0 ? "primary" : "secondary"}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )
            })}
          </section>

          <section className="mt-10">
            <FaqAccordion items={item.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-foreground">
                Explore a categoria completa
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
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        Guia de compra
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-foreground group-hover:text-primary">
                        {g.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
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
