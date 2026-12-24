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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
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

      {/* CABEÇALHO DE DOSSIÊ TÉCNICO EM 2 COLUNAS */}
      <header className="border-b-2 border-[#111111] pb-8">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#52504B]">
          <span className="font-semibold text-[#A63429]">
            Análise técnica · Especificações oficiais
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
            Conferida em {analise.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-editorial mt-3 max-w-4xl text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#111111] sm:text-5xl">
          {analise.titulo}
        </h1>

        {/* Selo obrigatório de honestidade metodológica */}
        <p className="mt-4 max-w-3xl border-l-[3px] border-[#111111] bg-[#EDEAE2] px-4 py-3 text-xs leading-relaxed text-[#222220]">
          <strong className="font-mono-tech mr-1.5 text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
            Metodologia:
          </strong>
          {analise.notaMetodologia}
        </p>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      {/* CORPO DE DOSSIÊ: ESQUERDA (TEXTO + FICHA) · DIREITA (PRANCHETA + SPECS + LOJAS) */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {/* Resumo Executivo */}
          <section className="border-t-2 border-[#A63429] bg-white p-6">
            <span className="rubric text-[#A63429]">Resumo executivo</span>
            <p className="font-editorial mt-2 text-xl leading-relaxed text-[#111111] sm:text-2xl">
              {analise.vereditoResumo}
            </p>
          </section>

          <div className="editorial-prose mt-8 space-y-4">
            {analise.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          {/* Para quem faz sentido / Para quem NÃO faz sentido */}
          <section className="mt-10 grid grid-cols-1 border-y-2 border-[#111111] bg-white sm:grid-cols-2">
            <div className="p-6">
              <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#1B5E43]">
                ✓ Faz sentido para
              </span>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#222220]">
                {analise.fazSentidoPara.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-mono-tech font-bold text-[#1B5E43]">
                      +
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[#D6D1C7] bg-[#F7F5F0]/75 p-6 sm:border-t-0 sm:border-l">
              <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                × Não faz sentido para
              </span>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3A3936]">
                {analise.naoFazSentidoPara.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-mono-tech font-bold text-[#A63429]">
                      −
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Análise técnica aprofundada por tópico */}
          <section className="mt-12">
            <div className="border-b-2 border-[#111111] pb-3">
              <span className="rubric text-[#52504B]">Leitura da ficha</span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Análise ponto a ponto das especificações
              </h2>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
              {analise.analiseTecnica.map((bloco, idx) => (
                <div key={bloco.topico} className="py-6">
                  <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#A63429] tabular-nums">
                    0{idx + 1} · Ponto técnico
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
                    {bloco.topico}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-[15.5px] leading-[1.75] text-[#222220]">
                    {bloco.detalhe}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <AdInArticle />

          {/* Pontos positivos / limitações + atenção na compra */}
          <section className="mt-10 grid grid-cols-1 gap-8 border-t border-[#D6D1C7] pt-8 sm:grid-cols-2">
            <div>
              <h2 className="rubric font-semibold text-[#1B5E43]">
                Pontos fortes declarados
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#222220]">
                {produto.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-mono-tech font-bold text-[#1B5E43]">
                      +
                    </span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="rubric font-semibold text-[#A63429]">
                Limitações conhecidas
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3A3936]">
                {produto.contras.map((contra) => (
                  <li key={contra} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-mono-tech font-bold text-[#A63429]">
                      −
                    </span>
                    <span>{contra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-10 border-t-2 border-[#111111] bg-[#EDEAE2] p-6">
            <span className="rubric text-[#A63429]">Antes de comprar</span>
            <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111]">
              O que conferir no anúncio parceiro
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#222220]">
              {analise.pontosAtencaoCompra.map((ponto, i) => (
                <li key={ponto} className="flex items-start gap-2.5">
                  <span className="font-mono-tech text-xs font-semibold text-[#A63429] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{ponto}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Concorrentes diretos no catálogo */}
          {concorrentes.length > 0 && (
            <section className="mt-12">
              <div className="border-b-2 border-[#111111] pb-3">
                <span className="rubric text-[#52504B]">
                  Referência de mercado
                </span>
                <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                  Concorrentes diretos no catálogo
                </h2>
              </div>
              <div className="mt-4 divide-y divide-[#D6D1C7] border-b border-[#D6D1C7] bg-white">
                {concorrentes.map((rival) => (
                  <div
                    key={rival.id}
                    className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
                        {rival.marca}
                      </div>
                      <div className="font-editorial text-xl font-medium text-[#111111]">
                        {rival.nome}
                      </div>
                      <div className="text-xs text-[#52504B]">
                        {rival.idealPara}
                      </div>
                    </div>
                    <div className="font-mono-tech shrink-0 text-[11px] text-[#52504B]">
                      {rival.destaquesCurtos.join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mt-14">
            <FaqAccordion items={analise.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-14 border-t-2 border-[#111111] pt-6">
              <h2 className="rubric font-semibold text-[#111111]">
                Conteúdos relacionados no cluster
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
                        Ranking relacionado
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

        {/* COLUNA LATERAL DE FICHA TÉCNICA + ONDE CONFERIR */}
        <aside className="space-y-6 lg:border-l lg:border-[#D6D1C7] lg:pl-8">
          <div className="border-t-2 border-[#111111] bg-white p-5">
            <ProductVisual produto={produto} />

            <div className="mt-5 border-t border-[#D6D1C7] pt-4">
              <span className="rubric text-[#A63429]">
                Ficha técnica oficial
              </span>
              <dl className="mt-3 divide-y divide-[#EDEAE2] text-xs">
                {produto.especificacoes.map((spec) => (
                  <div key={spec.chave} className="py-2">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B]">
                      {spec.chave}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {spec.valor}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="font-mono-tech mt-3 border-t border-[#EDEAE2] pt-2 text-[10px] text-[#52504B]">
                Fonte: {produto.fonteEspecificacoes}
              </div>
            </div>

            <div className="mt-5 border-t border-[#111111] pt-4">
              <span className="rubric text-[#111111]">
                Conferir disponibilidade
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
