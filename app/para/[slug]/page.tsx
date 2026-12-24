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
  getCategoriaBySlug,
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
  getSelecaoNecessidadeBySlug,
  getSelecoesNecessidadePublicadas,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductsItemListJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getSelecoesNecessidadePublicadas().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getSelecaoNecessidadeBySlug(slug)
  if (!item) return { title: "Seleção não encontrada" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/para/${item.slug}` },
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

export default async function PorNecessidadeDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const selecao = getSelecaoNecessidadeBySlug(slug)
  if (!selecao) notFound()

  const categoria = getCategoriaBySlug(selecao.categoriaSlug)
  const itensResolvidos = selecao.itens
    .map((entry) => {
      const produto = getProdutoById(entry.produtoId)
      return produto ? { ...entry, produto } : null
    })
    .filter((entry) => entry !== null)

  const path = `/para/${selecao.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Necessidade", path: "/para" },
    { name: selecao.cenario, path },
  ]

  const rankingsRel = selecao.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const guiasRel = selecao.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: selecao.titulo,
          description: selecao.metaDescription,
          path,
          datePublished: selecao.publicadoEm,
          dateModified: selecao.atualizadoEm,
        })}
      />
      <JsonLd
        data={buildProductsItemListJsonLd({
          name: selecao.titulo,
          path,
          produtos: itensResolvidos.map((i) => i.produto),
        })}
      />
      <JsonLd data={buildFaqJsonLd(selecao.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-4xl border-b-2 border-[#111111] pb-6">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">
            Cenário · {selecao.cenario}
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
            Atualizado em {selecao.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-3 text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#111111] sm:text-5xl">
          {selecao.titulo}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3A3936]">
          {selecao.resumo}
        </p>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      {/* BLOCO DISTINTIVO DO FORMATO: Requisitos obrigatórios vs. Desqualificadores ANTES da lista */}
      <section
        aria-label="Requisitos técnicos do cenário"
        className="mt-8 grid grid-cols-1 border-y-2 border-[#111111] bg-white md:grid-cols-2"
      >
        <div className="p-6 sm:p-7">
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#1B5E43]">
            ✓ O que é obrigatório neste cenário
          </span>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222220]">
            {selecao.requisitosObrigatorios.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="font-mono-tech font-bold text-[#1B5E43]"
                >
                  +
                </span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#D6D1C7] bg-[#F7F5F0]/70 p-6 sm:p-7 md:border-t-0 md:border-l">
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
            × O que desqualifica um modelo aqui
          </span>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222220]">
            {selecao.oQueDesqualifica.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="font-mono-tech font-bold text-[#A63429]"
                >
                  −
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Escolhas justificadas por aderência ao cenário */}
          <section className="mt-10">
            <div className="border-b-2 border-[#111111] pb-3">
              <span className="rubric text-[#A63429]">
                Seleção filtrada ({itensResolvidos.length} modelos)
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Modelos que passam nos critérios do cenário
              </h2>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
              {itensResolvidos.map((entry, idx) => {
                const { produto } = entry
                const ofertas = produto.ofertas
                  .filter(
                    (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
                  )
                  .map((o) => resolverLinkOferta(o, produto))

                return (
                  <section
                    key={produto.id}
                    id={`produto-${produto.id}`}
                    className="scroll-mt-20 py-9"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-[210px_1fr]">
                      <ProductVisual produto={produto} posicao={idx + 1} />

                      <div className="min-w-0">
                        <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                          {entry.papelNoCenario} · {produto.marca}
                        </div>
                        <h3 className="font-editorial mt-1 text-2xl font-medium text-[#111111] sm:text-3xl">
                          {produto.nome}
                        </h3>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="border-l-2 border-[#1B5E43] bg-white p-3.5 text-sm leading-relaxed text-[#222220]">
                            <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1B5E43]">
                              Por que atende
                            </div>
                            <p className="mt-1">{entry.porQueAtende}</p>
                          </div>

                          <div className="border-l-2 border-[#A63429] bg-[#F7F5F0] p-3.5 text-sm leading-relaxed text-[#3A3936]">
                            <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                              Quando NÃO serve
                            </div>
                            <p className="mt-1">{entry.quandoNaoServe}</p>
                          </div>
                        </div>

                        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#EDEAE2] py-2.5 text-xs">
                          {produto.especificacoes.slice(0, 3).map((spec) => (
                            <div key={spec.chave}>
                              <dt className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#52504B]">
                                {spec.chave}
                              </dt>
                              <dd className="font-medium text-[#111111]">
                                {spec.valor}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {ofertas.map((oferta, oIdx) => (
                            <AffiliateButton
                              key={oferta.lojaId}
                              oferta={oferta}
                              produtoId={produto.id}
                              produtoNome={produto.nome}
                              contexto={`para:${selecao.slug}`}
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

          <AdInArticle />

          {/* Checklist de ambiente/compatibilidade */}
          <section className="mt-10 border-t-2 border-[#111111] bg-[#EDEAE2] p-6 sm:p-8">
            <span className="rubric text-[#A63429]">Antes de fechar pedido</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
              Checklist de ambiente e compatibilidade
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222220]">
              {selecao.checklistAmbiente.map((item, i) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[#A63429] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <FaqAccordion items={selecao.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Rankings e guias completos do cluster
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
