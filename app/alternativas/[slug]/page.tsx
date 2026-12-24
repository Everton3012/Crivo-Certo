import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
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

      <header className="max-w-4xl border-b-2 border-[#111111] pb-6">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">
            Comparativo de alternativas
          </span>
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
          <span className="tabular-nums">
            Atualizado em {item.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-3 text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#111111] sm:text-5xl">
          {item.titulo}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3A3936]">
          {item.resumo}
        </p>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      {/* CARTÃO DO MODELO DE REFERÊNCIA FIXO NO TOPO */}
      <section
        aria-label="Modelo de referência"
        className="mt-8 border-t-2 border-[#A63429] bg-[#141413] p-6 text-[#F7F5F0] sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#E6887D]">
              Modelo de referência · Base de comparação
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl font-medium text-[#F7F5F0]">
              {referencia.nome}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#C9C4BA]">
              {referencia.resumo}
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-white/15 pt-4 text-xs sm:grid-cols-3">
              {referencia.especificacoes.slice(0, 3).map((spec) => (
                <div key={spec.chave}>
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#B5B0A6]">
                    {spec.chave}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#F7F5F0]">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap gap-2">
            {ofertasRef.slice(0, 2).map((oferta) => (
              <AffiliateButton
                key={oferta.lojaId}
                oferta={oferta}
                produtoId={referencia.id}
                produtoNome={referencia.nome}
                contexto={`alternativas-ref:${item.slug}`}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      {/* O QUE MANTER vs. O QUE PODE ABRIR MÃO */}
      <section className="mt-6 grid grid-cols-1 border border-[#D6D1C7] bg-white md:grid-cols-2">
        <div className="p-6">
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#1B5E43]">
            O que vale manter na troca
          </span>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#222220]">
            {item.oQueManter.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono-tech font-bold text-[#1B5E43]">
                  +
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-[#D6D1C7] bg-[#F7F5F0]/70 p-6 md:border-t-0 md:border-l">
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
            O que você pode abrir mão para economizar ou ganhar conforto
          </span>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3A3936]">
            {item.oQuePodeAbrirMao.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono-tech font-bold text-[#A63429]">
                  ~
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {item.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* TABELA DELTA CONTRA A REFERÊNCIA (Desktop tabela, Mobile blocos claros) */}
          <section className="mt-10">
            <div className="mb-4">
              <span className="rubric text-[#A63429]">Comparativo delta</span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Resumo contra o {referencia.modelo}
              </h2>
            </div>

            <div className="border-t-2 border-[#111111] border-b border-[#D6D1C7] bg-white">
              <div className="hidden grid-cols-[190px_1fr_1fr] border-b border-[#111111] bg-[#F7F5F0] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B] sm:grid">
                <div className="px-4 py-3">Alternativa</div>
                <div className="border-l border-[#D6D1C7] px-4 py-3 text-[#1B5E43]">
                  O que iguala
                </div>
                <div className="border-l border-[#D6D1C7] px-4 py-3 text-[#A63429]">
                  O que muda
                </div>
              </div>
              <div className="divide-y divide-[#D6D1C7]">
                {alternativasResolvidas.map((alt) => (
                  <div
                    key={alt.produto.id}
                    className="grid grid-cols-1 sm:grid-cols-[190px_1fr_1fr]"
                  >
                    <div className="bg-[#F7F5F0]/60 px-4 py-3.5 sm:bg-transparent">
                      <a
                        href={`#produto-${alt.produto.id}`}
                        className="font-editorial text-lg font-medium text-[#111111] hover:text-[#A63429]"
                      >
                        {alt.produto.nome}
                      </a>
                      <div className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-[0.06em] text-[#52504B]">
                        {alt.perfilAlternativa}
                      </div>
                    </div>
                    <div className="border-t border-[#EDEAE2] px-4 py-3.5 text-xs leading-relaxed text-[#222220] sm:border-t-0 sm:border-l sm:border-[#D6D1C7]">
                      <span className="font-mono-tech mb-1 block text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1B5E43] sm:hidden">
                        O que iguala
                      </span>
                      {alt.oQueIguala}
                    </div>
                    <div className="border-t border-[#EDEAE2] px-4 py-3.5 text-xs leading-relaxed text-[#3A3936] sm:border-t-0 sm:border-l sm:border-[#D6D1C7]">
                      <span className="font-mono-tech mb-1 block text-[10px] font-semibold uppercase tracking-[0.08em] text-[#A63429] sm:hidden">
                        O que muda
                      </span>
                      {alt.oQueMuda}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <AdInArticle />

          {/* Fichas detalhadas de cada alternativa */}
          <section className="mt-12">
            <div className="border-b-2 border-[#111111] pb-3">
              <span className="rubric text-[#52504B]">
                Análise individual dos substitutos
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                {alternativasResolvidas.length} alternativas reais ao{" "}
                {referencia.modelo}
              </h2>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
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
                    className="scroll-mt-20 py-8"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr]">
                      <ProductVisual produto={produto} posicao={idx + 1} />
                      <div className="min-w-0">
                        <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                          0{idx + 1} · {alt.perfilAlternativa}
                        </span>
                        <h3 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                          {produto.nome}
                        </h3>
                        <p className="mt-2 border-l-2 border-[#111111] pl-3 text-sm leading-relaxed text-[#222220]">
                          <strong className="font-semibold text-[#111111]">
                            Para quem compensa:
                          </strong>{" "}
                          {alt.paraQuemCompensa}
                        </p>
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
            </div>
          </section>

          <section className="mt-14">
            <FaqAccordion items={item.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Explore a categoria completa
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
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                        Guia de compra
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
