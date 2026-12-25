import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Info,
} from "lucide-react"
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
  getAnaliseBySlug,
  getAnalisesPublicadas,
  getCategoriaBySlug,
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductAnalysisJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getAnalisesPublicadas().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getAnaliseBySlug(slug)
  if (!item) return { title: "Análise técnica não encontrada" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/analises/${item.slug}` },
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

export default async function AnaliseIndividualDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const analise = getAnaliseBySlug(slug)
  if (!analise) notFound()

  const produto = getProdutoById(analise.produtoId)
  if (!produto) notFound()

  const categoria = getCategoriaBySlug(analise.categoriaSlug)
  const concorrentes = analise.concorrentesIds
    .map((id) => getProdutoById(id))
    .filter((p) => p !== undefined)

  const path = `/analises/${analise.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Análises Técnicas", path: "/analises" },
    { name: produto.nome, path },
  ]

  const rankingsRel = analise.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)
  const guiasRel = analise.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)

  const ofertas = produto.ofertas
    .filter((o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo")
    .map((o) => resolverLinkOferta(o, produto))

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: analise.titulo,
          description: analise.metaDescription,
          path,
          datePublished: analise.publicadoEm,
          dateModified: analise.atualizadoEm,
        })}
      />
      <JsonLd data={buildProductAnalysisJsonLd(produto, path)} />
      <JsonLd data={buildFaqJsonLd(analise.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 font-bold text-[#1D4ED8]">
            <FileCheck2 className="size-3.5" aria-hidden="true" />
            Análise técnica · Ficha oficial
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700 hover:text-[#2563EB]"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="text-slate-500 tabular-nums">
            Conferida em {analise.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-3.5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl">
          {analise.titulo}
        </h1>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 size-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
          <p>
            <strong className="font-bold text-[#1F2937]">Metodologia: </strong>
            {analise.notaMetodologia}
          </p>
        </div>
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {/* Resumo */}
          <section className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/70 p-6">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              Resumo direto
            </span>
            <p className="font-heading mt-2.5 text-lg font-bold leading-relaxed text-[#1F2937] sm:text-xl">
              {analise.vereditoResumo}
            </p>
          </section>

          <div className="guide-prose mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            {analise.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Faz sentido / Não faz sentido */}
          <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-[#F0FDF4] p-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Faz sentido para
              </span>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                {analise.fazSentidoPara.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[#16A34A]"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-orange-200 bg-[#FFF1EE] p-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
                <AlertCircle className="size-4" aria-hidden="true" />
                Não faz sentido para
              </span>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                {analise.naoFazSentidoPara.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#F97360]"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Pontos técnicos */}
          <section className="mt-8 space-y-4">
            <div>
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                Ponto a ponto
              </span>
              <h2 className="font-heading mt-2 text-2xl font-extrabold text-[#1F2937]">
                Detalhes da ficha técnica
              </h2>
            </div>

            {analise.analiseTecnica.map((bloco, idx) => (
              <div
                key={bloco.topico}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                  Ponto {idx + 1}
                </span>
                <h3 className="font-heading mt-2 text-xl font-extrabold text-[#1F2937]">
                  {bloco.topico}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {bloco.detalhe}
                </p>
              </div>
            ))}
          </section>

          <AdInArticle />

          {/* Prós e limitações */}
          <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h2 className="text-xs font-bold text-[#15803D]">
                Pontos positivos
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {produto.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[#16A34A]"
                    />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h2 className="text-xs font-bold text-[#C2410C]">
                Limitações conhecidas
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {produto.contras.map((contra) => (
                  <li key={contra} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#F97360]"
                    />
                    <span>{contra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-yellow-200 bg-[#FEFCE8] p-6">
            <span className="inline-flex rounded-full bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#1F2937]">
              Antes de comprar
            </span>
            <h2 className="font-heading mt-2 text-xl font-extrabold text-[#1F2937]">
              O que conferir no anúncio da loja
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {analise.pontosAtencaoCompra.map((ponto, i) => (
                <li key={ponto} className="flex items-start gap-2.5">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#854D0E] tabular-nums">
                    {i + 1}
                  </span>
                  <span>{ponto}</span>
                </li>
              ))}
            </ul>
          </section>

          {concorrentes.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2937]">
                Concorrentes diretos no catálogo
              </h2>
              <div className="mt-4 space-y-3">
                {concorrentes.map((rival) => (
                  <div
                    key={rival.id}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-[#2563EB]">
                        {rival.marca}
                      </span>
                      <div className="font-heading text-base font-extrabold text-[#1F2937]">
                        {rival.nome}
                      </div>
                      <div className="text-xs text-slate-500">
                        {rival.idealPara}
                      </div>
                    </div>
                    <div className="shrink-0 text-xs font-semibold text-slate-600">
                      {rival.destaquesCurtos.join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10">
            <FaqAccordion items={analise.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Conteúdos relacionados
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
                        Ranking relacionado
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

        {/* Sidebar com ficha técnica + botões */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <ProductVisual produto={produto} />

            <div className="mt-5 border-t border-slate-100 pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Ficha técnica oficial
              </span>
              <dl className="mt-3 divide-y divide-slate-100 text-xs">
                {produto.especificacoes.map((spec) => (
                  <div key={spec.chave} className="py-2">
                    <dt className="text-[11px] font-medium text-slate-500">
                      {spec.chave}
                    </dt>
                    <dd className="mt-0.5 font-bold text-[#1F2937]">
                      {spec.valor}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                Fonte: {produto.fonteEspecificacoes}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <span className="text-xs font-bold text-[#1F2937]">
                Conferir preço e estoque
              </span>
              <div className="mt-3 flex flex-col gap-2">
                {ofertas.map((oferta, oIdx) => (
                  <AffiliateButton
                    key={oferta.lojaId}
                    oferta={oferta}
                    produtoId={produto.id}
                    produtoNome={produto.nome}
                    contexto={`analise:${analise.slug}`}
                    emphasis={oIdx === 0 ? "primary" : "secondary"}
                  />
                ))}
              </div>
            </div>
          </div>

          <AdSidebar />
        </aside>
      </div>
    </div>
  )
}
