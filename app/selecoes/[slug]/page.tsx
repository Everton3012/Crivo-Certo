import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Gift } from "lucide-react"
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
    { name: "Kits e Seleções", path: "/selecoes" },
    { name: selecao.titulo, path },
  ]

  const rankingsRel = selecao.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const guiasRel = selecao.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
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

      <header className="rounded-2xl border border-orange-200 bg-gradient-to-br from-[#FFF1EE] via-white to-[#FEFCE8] p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-bold text-[#C2410C] shadow-2xs">
            <Gift className="size-3.5" aria-hidden="true" />
            {selecao.sazonalidade}
          </span>
          <span className="text-slate-600 tabular-nums">
            Próxima revisão:{" "}
            {selecao.proximaRevisao.split("-").reverse().join("/")}
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600 tabular-nums">
            Validade:{" "}
            {selecao.validadeEditorial.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-3.5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl">
          {selecao.titulo}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          {selecao.resumo}
        </p>

        <nav
          aria-label="Blocos desta seleção"
          className="mt-5 flex flex-wrap gap-2"
        >
          {selecao.grupos.map((g) => (
            <a
              key={g.id}
              href={`#grupo-${g.id}`}
              className="inline-flex min-h-[38px] items-center rounded-full border border-slate-200 bg-white px-3.5 text-xs font-bold text-[#1F2937] shadow-2xs transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8]"
            >
              {g.titulo}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {selecao.grupos.map((grupo) => {
              const prods = grupo.produtoIds
                .map((id) => getProdutoById(id))
                .filter((p) => p !== undefined)

              return (
                <section
                  key={grupo.id}
                  id={`grupo-${grupo.id}`}
                  className="scroll-mt-32"
                >
                  <h2 className="font-heading text-2xl font-extrabold text-[#1F2937]">
                    {grupo.titulo}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {grupo.descricao}
                  </p>

                  <div className="mt-4 space-y-3">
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
                          className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                                {produto.marca}
                              </span>
                              <h3 className="font-heading mt-1.5 text-lg font-extrabold text-[#1F2937]">
                                {produto.nome}
                              </h3>
                            </div>
                            <span className="text-xs font-semibold text-slate-500">
                              {produto.destaquesCurtos.join(" · ")}
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {produto.resumo}
                          </p>
                          <p className="mt-1.5 text-xs text-slate-500">
                            <strong className="font-bold text-[#1F2937]">
                              Ideal para:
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

          <section className="mt-10 rounded-2xl border border-blue-200 bg-[#EFF6FF]/70 p-6 sm:p-7">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              Antes de comprar
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold text-[#1F2937]">
              Checklist rápido
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {selecao.checklistCompra.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-white p-3.5 shadow-2xs"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <FaqAccordion items={selecao.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Rankings e guias completos
              </h2>
              <div className="mt-4 space-y-3">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#FEFCE8] px-2.5 py-0.5 text-[11px] font-bold text-[#854D0E]">
                        Ranking completo
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-slate-400 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        Guia permanente
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                        {g.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-slate-400 group-hover:text-[#2563EB]"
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
