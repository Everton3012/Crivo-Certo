import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { AdInArticle } from "@/components/ads/AdInArticle"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
import { JsonLd } from "@/components/seo/JsonLd"
import { getLoja } from "@/data/lojas"
import { resolverLinkOferta } from "@/lib/affiliates"
import {
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
  getSelecaoEditorialBySlug,
  getSelecoesEditoriaisPublicadas,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductsItemListJsonLd,
} from "@/lib/seo/jsonld"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getSelecoesEditoriaisPublicadas().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getSelecaoEditorialBySlug(slug)
  if (!item) return { title: "Seleção editorial não encontrada" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/selecoes/${item.slug}` },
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

export default async function SelecaoEditorialDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const selecao = getSelecaoEditorialBySlug(slug)
  if (!selecao) notFound()

  const todosProdutos: ProdutoCatalogo[] = []
  for (const g of selecao.grupos) {
    for (const pid of g.produtoIds) {
      const p = getProdutoById(pid)
      if (p) todosProdutos.push(p)
    }
  }

  const path = `/selecoes/${selecao.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Seleções Editoriais", path: "/selecoes" },
    { name: selecao.titulo, path },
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
          produtos: todosProdutos,
        })}
      />
      <JsonLd data={buildFaqJsonLd(selecao.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="border-b-2 border-[#111111] pb-6">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">
            {selecao.sazonalidade}
          </span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Revisão programada:{" "}
            {selecao.proximaRevisao.split("-").reverse().join("/")}
          </span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Validade editorial:{" "}
            {selecao.validadeEditorial.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-3 max-w-4xl text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#111111] sm:text-5xl">
          {selecao.titulo}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3A3936]">
          {selecao.resumo}
        </p>

        {/* Navegação rápida entre blocos temáticos */}
        <nav
          aria-label="Blocos desta seleção"
          className="mt-6 flex flex-wrap gap-2"
        >
          {selecao.grupos.map((g) => (
            <a
              key={g.id}
              href={`#grupo-${g.id}`}
              className="font-mono-tech inline-flex min-h-[40px] items-center border border-[#111111] bg-white px-3.5 text-[11px] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F7F5F0]"
            >
              {g.titulo}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* VITRINE EDITORIAL ORGANIZADA POR GRUPOS TEMÁTICOS */}
          <div className="mt-10 space-y-12">
            {selecao.grupos.map((grupo) => {
              const prods = grupo.produtoIds
                .map((id) => getProdutoById(id))
                .filter((p) => p !== undefined)

              return (
                <section
                  key={grupo.id}
                  id={`grupo-${grupo.id}`}
                  className="scroll-mt-20 border-t-2 border-[#111111] pt-6"
                >
                  <h2 className="font-editorial text-2xl font-medium text-[#111111] sm:text-3xl">
                    {grupo.titulo}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52504B]">
                    {grupo.descricao}
                  </p>

                  <div className="mt-6 divide-y divide-[#D6D1C7] border-y border-[#D6D1C7] bg-white">
                    {prods.map((produto) => {
                      const ofertas = produto.ofertas
                        .filter(
                          (o) =>
                            getLoja(o.lojaId).ativo &&
                            o.statusLink !== "inativo"
                        )
                        .map((o) => resolverLinkOferta(o, produto))

                      return (
                        <div
                          key={produto.id}
                          id={`produto-${produto.id}`}
                          className="scroll-mt-24 p-5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                                {produto.marca}
                              </span>
                              <h3 className="font-editorial text-xl font-medium text-[#111111]">
                                {produto.nome}
                              </h3>
                            </div>
                            <span className="font-mono-tech text-[11px] text-[#52504B]">
                              {produto.destaquesCurtos.join(" · ")}
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-[#3A3936]">
                            {produto.resumo}
                          </p>
                          <p className="mt-1.5 text-xs text-[#52504B]">
                            <strong className="font-semibold text-[#111111]">
                              Perfil indicado:
                            </strong>{" "}
                            {produto.idealPara}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {ofertas.map((oferta, oIdx) => (
                              <AffiliateButton
                                key={oferta.lojaId}
                                oferta={oferta}
                                produtoId={produto.id}
                                produtoNome={produto.nome}
                                contexto={`selecao:${selecao.slug}`}
                                compact
                                emphasis={oIdx === 0 ? "primary" : "secondary"}
                              />
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>

          <AdInArticle />

          {/* Checklist prático de compra (prazo, voltagem, troca) */}
          <section className="mt-12 border-t-2 border-[#A63429] bg-[#EDEAE2] p-6 sm:p-8">
            <span className="rubric text-[#A63429]">Conferência rápida</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
              Checklist antes de finalizar o pedido
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222220]">
              {selecao.checklistCompra.map((item, i) => (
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
                Rankings e guias permanentes (evergreen)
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
                        Ranking evergreen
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
                        Guia permanente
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
