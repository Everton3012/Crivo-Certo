import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { MultiComparisonMatrix } from "@/components/comparativos/MultiComparisonMatrix"
import { ProductVisual } from "@/components/products/ProductVisual"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
import { JsonLd } from "@/components/seo/JsonLd"
import { getLoja } from "@/data/lojas"
import { resolverLinkOferta } from "@/lib/affiliates"
import {
  getCategoriaBySlug,
  getComparacaoMultiplaBySlug,
  getComparacoesMultiplasPublicadas,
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
  return getComparacoesMultiplasPublicadas().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const comp = getComparacaoMultiplaBySlug(slug)
  if (!comp) return { title: "Comparação não encontrada" }

  return {
    title: comp.tituloSeo,
    description: comp.metaDescription,
    alternates: { canonical: `/comparar/${comp.slug}` },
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

export default async function ComparacaoMultiplaDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const comp = getComparacaoMultiplaBySlug(slug)
  if (!comp) notFound()

  const categoria = getCategoriaBySlug(comp.categoriaSlug)
  const produtos = comp.produtoIds
    .map((id) => getProdutoById(id))
    .filter((p) => p !== undefined)

  const path = `/comparar/${comp.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Comparar Modelos", path: "/comparar" },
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
      <JsonLd
        data={buildProductsItemListJsonLd({
          name: comp.titulo,
          path,
          produtos,
        })}
      />
      <JsonLd data={buildFaqJsonLd(comp.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      {/* Placar de finalistas em tinta profunda */}
      <header className="border-t-2 border-[#A63429] bg-[#141413] px-6 py-8 text-[#F7F5F0] sm:px-10 sm:py-10">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#B5B0A6]">
          <span className="text-[#E6887D]">
            Comparação múltipla ({produtos.length} modelos)
          </span>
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

        {/* Índice horizontal rápido dos finalistas */}
        <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/15 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map((prod, idx) => (
            <a
              key={prod.id}
              href={`#produto-${prod.id}`}
              className="group border border-white/15 bg-white/[0.03] px-3.5 py-3 transition-colors hover:border-[#E6887D]"
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#E6887D] tabular-nums">
                0{idx + 1} · {prod.marca}
              </span>
              <div className="font-editorial mt-0.5 text-base font-medium leading-snug text-[#F7F5F0] group-hover:text-[#E6887D]">
                {prod.modelo}
              </div>
              <div className="font-mono-tech mt-1 text-[10.5px] text-[#B5B0A6]">
                {prod.destaquesCurtos.join(" · ")}
              </div>
            </a>
          ))}
        </div>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      {/* Matriz principal em largura completa para máxima legibilidade */}
      <section id="matriz-multipla" className="mt-8 scroll-mt-20">
        <div className="mb-4">
          <span className="rubric text-[#A63429]">Régua técnica única</span>
          <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
            Matriz de especificações oficiais
          </h2>
        </div>
        <MultiComparisonMatrix
          colunas={comp.colunasComparativo}
          produtos={produtos}
        />
      </section>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Vencedor técnico por critério objetivo */}
          <section className="mt-10 border-t-2 border-[#111111] pt-6">
            <span className="rubric text-[#A63429]">
              Destaque por atributo oficial
            </span>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
              Onde cada finalista lidera na ficha técnica
            </h2>
            <div className="mt-6 divide-y divide-[#D6D1C7] border-y border-[#D6D1C7] bg-white">
              {comp.destaquesPorCriterio.map((item) => {
                const prod = getProdutoById(item.produtoId)
                return (
                  <div
                    key={item.criterio}
                    className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-[200px_1fr]"
                  >
                    <div>
                      <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#A63429]">
                        {item.criterio}
                      </div>
                      {prod && (
                        <a
                          href={`#produto-${prod.id}`}
                          className="font-editorial mt-1 block text-lg font-medium text-[#111111] hover:text-[#A63429]"
                        >
                          {prod.nome}
                        </a>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[#3A3936]">
                      {item.justificativa}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          <AdInArticle />

          {/* Fichas resumidas + CTAs multilojas */}
          <section className="mt-12">
            <div className="border-b-2 border-[#111111] pb-3">
              <span className="rubric text-[#52504B]">
                Resumo e conferência em lojas
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Os {produtos.length} modelos desta comparação
              </h2>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
              {produtos.map((produto, idx) => {
                const ofertasResolvidas = produto.ofertas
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
                          0{idx + 1} · {produto.marca}
                        </span>
                        <h3 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                          {produto.nome}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#3A3936]">
                          {produto.resumo}
                        </p>
                        <p className="mt-2 text-xs text-[#52504B]">
                          <strong className="font-semibold text-[#111111]">
                            Ideal para:
                          </strong>{" "}
                          {produto.idealPara}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {ofertasResolvidas.map((oferta, oIdx) => (
                            <AffiliateButton
                              key={oferta.lojaId}
                              oferta={oferta}
                              produtoId={produto.id}
                              produtoNome={produto.nome}
                              contexto={`comparar:${comp.slug}`}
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

          {/* Veredito por perfil */}
          <section className="mt-10 border-t-2 border-[#A63429] bg-[#EDEAE2] p-6 sm:p-8">
            <span className="rubric text-[#A63429]">Síntese por perfil</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
              Qual escolher conforme o seu uso
            </h2>
            <ul className="mt-5 divide-y divide-[#D6D1C7]">
              {comp.vereditosPorPerfil.map((veredito) => {
                const prod = getProdutoById(veredito.produtoId)
                return (
                  <li key={veredito.perfil} className="py-4 first:pt-0 last:pb-0">
                    <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111111]">
                      {veredito.perfil}
                    </div>
                    {prod && (
                      <div className="font-editorial mt-0.5 text-xl font-medium text-[#A63429]">
                        → {prod.nome}
                      </div>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-[#3A3936]">
                      {veredito.motivo}
                    </p>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="mt-14">
            <FaqAccordion items={comp.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Aprofunde neste cluster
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
