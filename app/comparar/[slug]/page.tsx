import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Award, Scale } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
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

      <header className="rounded-3xl border border-green-200 bg-gradient-to-br from-[#F0FDF4] via-white to-[#EFF6FF] p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-bold text-[#15803D] shadow-2xs">
            <Scale className="size-3.5" aria-hidden="true" />
            Comparação múltipla ({produtos.length} modelos)
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-white px-3 py-1 font-semibold text-slate-700 shadow-2xs hover:text-[#2563EB]"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="text-slate-500 tabular-nums">
            Atualizado em {comp.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl">
          {comp.titulo}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          {comp.resumo}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map((prod, idx) => (
            <a
              key={prod.id}
              href={`#produto-${prod.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
            >
              <span className="inline-flex rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                #{idx + 1} · {prod.marca}
              </span>
              <div className="font-heading mt-1.5 text-sm font-bold leading-snug text-[#1F2937] group-hover:text-[#2563EB]">
                {prod.modelo}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {prod.destaquesCurtos.join(" · ")}
              </div>
            </a>
          ))}
        </div>
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      <section id="matriz-multipla" className="mt-8 scroll-mt-32">
        <div className="mb-4">
          <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
            Lado a lado
          </span>
          <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-[#1F2937]">
            Tabela de especificações oficiais
          </h2>
        </div>
        <MultiComparisonMatrix
          colunas={comp.colunasComparativo}
          produtos={produtos}
        />
      </section>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            {comp.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Destaques por critério */}
          <section className="mt-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEFCE8] px-3 py-1 text-xs font-bold text-[#854D0E]">
              <Award className="size-3.5" aria-hidden="true" />
              Destaque por atributo
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold text-[#1F2937]">
              Onde cada modelo se destaca
            </h2>
            <div className="mt-4 space-y-3">
              {comp.destaquesPorCriterio.map((item) => {
                const prod = getProdutoById(item.produtoId)
                return (
                  <div
                    key={item.criterio}
                    className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:grid-cols-[210px_1fr]"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#2563EB]">
                        {item.criterio}
                      </div>
                      {prod && (
                        <a
                          href={`#produto-${prod.id}`}
                          className="font-heading mt-1 block text-base font-extrabold text-[#1F2937] hover:text-[#2563EB]"
                        >
                          {prod.nome}
                        </a>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.justificativa}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          <AdInArticle />

          {/* Fichas e botões */}
          <section className="mt-10 space-y-5">
            <div>
              <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
                Onde conferir
              </span>
              <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-[#1F2937]">
                Os {produtos.length} modelos desta comparação
              </h2>
            </div>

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
                  className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr]">
                    <ProductVisual produto={produto} posicao={idx + 1} />
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        #{idx + 1} · {produto.marca}
                      </span>
                      <h3 className="font-heading mt-2 text-xl font-extrabold text-[#1F2937]">
                        {produto.nome}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {produto.resumo}
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        <strong className="font-bold text-[#1F2937]">
                          Ideal para:
                        </strong>{" "}
                        {produto.idealPara}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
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
          </section>

          {/* Veredito por perfil */}
          <section className="mt-10 rounded-2xl border border-green-200 bg-[#F0FDF4] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-[#15803D]">
              Resumo por perfil
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold text-[#1F2937]">
              Qual escolher conforme o seu uso
            </h2>
            <ul className="mt-4 space-y-3">
              {comp.vereditosPorPerfil.map((veredito) => {
                const prod = getProdutoById(veredito.produtoId)
                return (
                  <li
                    key={veredito.perfil}
                    className="rounded-xl bg-white p-4 shadow-2xs"
                  >
                    <div className="text-xs font-bold text-slate-500">
                      {veredito.perfil}
                    </div>
                    {prod && (
                      <div className="font-heading mt-0.5 text-lg font-extrabold text-[#15803D]">
                        → {prod.nome}
                      </div>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {veredito.motivo}
                    </p>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="mt-10">
            <FaqAccordion items={comp.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Continue pesquisando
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
                        Guia de compra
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
