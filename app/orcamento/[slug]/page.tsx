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
  getCategoriaBySlug,
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
  getSelecaoOrcamentoBySlug,
  getSelecoesOrcamentoPublicadas,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductsItemListJsonLd,
} from "@/lib/seo/jsonld"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type Params = { slug: string }

const NIVEL_CODE: Record<"entrada" | "intermediario" | "premium", string> = {
  entrada: "DEGRAU 01 · ENTRADA",
  intermediario: "DEGRAU 02 · INTERMEDIÁRIO",
  premium: "DEGRAU 03 · AVANÇADO",
}

export function generateStaticParams(): Params[] {
  return getSelecoesOrcamentoPublicadas().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getSelecaoOrcamentoBySlug(slug)
  if (!item) return { title: "Patamares não encontrados" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/orcamento/${item.slug}` },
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

export default async function PorOrcamentoDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const selecao = getSelecaoOrcamentoBySlug(slug)
  if (!selecao) notFound()

  const categoria = getCategoriaBySlug(selecao.categoriaSlug)
  const todosProdutos: ProdutoCatalogo[] = []
  for (const patamar of selecao.patamares) {
    for (const pid of patamar.produtoIds) {
      const p = getProdutoById(pid)
      if (p) todosProdutos.push(p)
    }
  }

  const path = `/orcamento/${selecao.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Orçamento", path: "/orcamento" },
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

      <header className="max-w-4xl border-b-2 border-[#111111] pb-6">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">
            Escada de patamares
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

        {/* Navegação direta para os degraus */}
        <nav
          aria-label="Navegar entre patamares"
          className="mt-6 flex flex-wrap gap-2"
        >
          {selecao.patamares.map((p) => (
            <a
              key={p.nivel}
              href={`#patamar-${p.nivel}`}
              className="font-mono-tech inline-flex min-h-[40px] items-center border border-[#111111] bg-white px-3.5 text-[11px] uppercase tracking-[0.08em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F7F5F0]"
            >
              {NIVEL_CODE[p.nivel]}
            </a>
          ))}
        </nav>
      </header>

      {/* Nota explícita de honestidade sobre preços dinâmicos */}
      <div
        role="note"
        className="mt-6 border border-[#D6D1C7] border-l-[3px] border-l-[#111111] bg-[#EDEAE2] p-4 text-xs leading-relaxed text-[#222220]"
      >
        <strong className="font-mono-tech mr-2 text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
          Sem preços congelados
        </strong>
        {selecao.avisoVolatilidade}
      </div>

      <div className="mt-4">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="editorial-prose space-y-4">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* ESCADA DE PATAMARES — ESTRUTURA VERTICAL EM DEGRAUS */}
          <div className="mt-10 space-y-10">
            {selecao.patamares.map((patamar) => {
              const prods = patamar.produtoIds
                .map((id) => getProdutoById(id))
                .filter((p) => p !== undefined)

              return (
                <section
                  key={patamar.nivel}
                  id={`patamar-${patamar.nivel}`}
                  className="scroll-mt-20 border-t-2 border-[#111111] bg-white p-6 sm:p-8"
                >
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A63429]">
                    {NIVEL_CODE[patamar.nivel]}
                  </span>
                  <h2 className="font-editorial mt-1.5 text-2xl font-medium text-[#111111] sm:text-3xl">
                    {patamar.rotulo}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A3936]">
                    {patamar.resumoTecnico}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#D6D1C7] py-4 sm:grid-cols-2">
                    <div>
                      <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1B5E43]">
                        O que você ganha neste patamar
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#222220]">
                        {patamar.oQueGanhaAoSubir}
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-[#D6D1C7] sm:pl-4">
                      <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                        Compromissos técnicos
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52504B]">
                        {patamar.compromissos}
                      </p>
                    </div>
                  </div>

                  {/* Modelos representativos deste degrau */}
                  <div className="mt-5 divide-y divide-[#EDEAE2]">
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
                          className="scroll-mt-24 py-5 first:pt-1 last:pb-0"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-editorial text-xl font-medium text-[#111111]">
                              {produto.nome}
                            </h3>
                            <span className="font-mono-tech text-[11px] text-[#52504B]">
                              {produto.destaquesCurtos.join(" · ")}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#52504B]">
                            {produto.resumo}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {ofertas.map((oferta, oIdx) => (
                              <AffiliateButton
                                key={oferta.lojaId}
                                oferta={oferta}
                                produtoId={produto.id}
                                produtoNome={produto.nome}
                                contexto={`orcamento:${selecao.slug}`}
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

          {/* Regra de ouro: quando investir mais vs. quando economizar */}
          <section className="mt-12 grid grid-cols-1 gap-8 border-t-2 border-[#111111] pt-6 sm:grid-cols-2 sm:gap-0">
            <div className="sm:pr-8">
              <span className="rubric text-[#A63429]">Subir de degrau</span>
              <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                Quando vale investir mais
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#222220]">
                {selecao.quandoInvestirMais}
              </p>
            </div>
            <div className="border-t border-[#D6D1C7] pt-6 sm:border-t-0 sm:border-l sm:pl-8 sm:pt-0">
              <span className="rubric text-[#1B5E43]">Economia inteligente</span>
              <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                Quando economizar sem perder o essencial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#222220]">
                {selecao.quandoEconomizar}
              </p>
            </div>
          </section>

          <section className="mt-14">
            <FaqAccordion items={selecao.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Continue pesquisando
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
