import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpen, Calendar, CheckCircle2, Info, Scale } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdInFeed } from "@/components/ads/AdInFeed"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { ComparisonTable } from "@/components/rankings/ComparisonTable"
import { ProductRankingCard } from "@/components/rankings/ProductRankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getComparativoBySlug,
  getGuiaBySlug,
  getProdutosDoRanking,
  getRankingByCategoriaSlug,
  getRankingBySlug,
  getRankingsPublicados,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildRankingItemListJsonLd,
} from "@/lib/seo/jsonld"

type Params = { categoria: string; slug: string }

function formatarDataPtBr(iso: string): string {
  const [ano, mes, dia] = iso.split("-")
  if (!ano || !mes || !dia) return iso
  return `${dia}/${mes}/${ano}`
}

export function generateStaticParams(): Params[] {
  return getRankingsPublicados().map((ranking) => ({
    categoria: ranking.categoriaSlug,
    slug: ranking.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { categoria, slug } = await params
  const ranking = getRankingByCategoriaSlug(categoria, slug)

  if (!ranking) {
    return { title: "Página não encontrada" }
  }

  return {
    title: ranking.tituloSeo,
    description: ranking.metaDescription,
    alternates: {
      canonical: `/${ranking.categoriaSlug}/${ranking.slug}`,
    },
    openGraph: {
      type: "article",
      title: ranking.tituloSeo,
      description: ranking.metaDescription,
      publishedTime: ranking.publicadoEm,
      modifiedTime: ranking.atualizadoEm,
      locale: "pt_BR",
    },
  }
}

export default async function RankingPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { categoria: categoriaSlug, slug } = await params
  const ranking = getRankingByCategoriaSlug(categoriaSlug, slug)

  if (!ranking) {
    notFound()
  }

  const categoria = getCategoriaBySlug(ranking.categoriaSlug)
  const itens = getProdutosDoRanking(ranking)
  const pagePath = `/${ranking.categoriaSlug}/${ranking.slug}`

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: categoria?.nome ?? ranking.categoriaSlug, path: `/${ranking.categoriaSlug}` },
    { name: ranking.titulo, path: pagePath },
  ]

  const guiasRelacionados = ranking.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)
  const comparativosRelacionados = ranking.comparativosRelacionados
    .map((s) => getComparativoBySlug(s))
    .filter((c) => c !== undefined)
  const rankingsRelacionados = ranking.rankingsRelacionados
    .map((s) => getRankingBySlug(s))
    .filter((r) => r !== undefined)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          headline: ranking.titulo,
          description: ranking.metaDescription,
          path: pagePath,
          datePublished: ranking.publicadoEm,
          dateModified: ranking.atualizadoEm,
        })}
      />
      <JsonLd data={buildRankingItemListJsonLd(ranking, itens)} />
      <JsonLd data={buildFaqJsonLd(ranking.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <Link
            href={`/${ranking.categoriaSlug}`}
            className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100"
          >
            {categoria?.nome ?? ranking.categoriaSlug}
          </Link>
          <span className="inline-flex items-center gap-1">
            <Calendar className="size-3.5" aria-hidden="true" />
            Publicado em {formatarDataPtBr(ranking.publicadoEm)}
          </span>
          <span>Atualizado em {formatarDataPtBr(ranking.atualizadoEm)}</span>
          <span>{itens.length} modelos analisados</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {ranking.titulo}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          {ranking.subtitulo}
        </p>

        <AffiliateDisclosureBanner />
      </header>

      {/* INTRODUÇÃO + ATALHOS RÁPIDOS */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3 text-[15px] leading-7 text-slate-700">
          {ranking.introducao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
            Resumo rápido da lista
          </h2>
          <ol className="mt-3 space-y-2 text-sm">
            {itens.map((entry) => (
              <li key={entry.produto.id} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded bg-slate-100 text-[11px] font-bold text-slate-700">
                  {entry.posicao}
                </span>
                <div className="leading-snug">
                  <Link
                    href={`#produto-${entry.produto.id}`}
                    className="font-semibold text-slate-900 hover:text-teal-800 hover:underline underline-offset-2"
                  >
                    {entry.produto.nome}
                  </Link>
                  <div className="text-xs text-slate-500">
                    {entry.seloPerfil}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      {/* CRITÉRIOS E METODOLOGIA */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Critérios de seleção e metodologia
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2">
          {ranking.criteriosSelecao.map((criterio) => (
            <li key={criterio} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-teal-700"
                aria-hidden="true"
              />
              <span>{criterio}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 size-4 shrink-0 text-slate-500" aria-hidden="true" />
          <span>{ranking.notaMetodologia}</span>
        </p>
      </section>

      <AdBanner slotKey="ranking_top" />

      {/* LISTA ORDENADA DE PRODUTOS */}
      <section className="mt-8 space-y-6" aria-label="Produtos selecionados">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Análise detalhada dos {itens.length} modelos
        </h2>

        {itens.map((entry, idx) => (
          <div key={entry.produto.id}>
            <ProductRankingCard
              posicao={entry.posicao}
              seloPerfil={entry.seloPerfil}
              notaEditorial={entry.notaEditorial}
              produto={entry.produto}
              rankingSlug={ranking.slug}
            />
            {(idx === 2 || (itens.length >= 8 && idx === 6)) && <AdInFeed />}
          </div>
        ))}
      </section>

      {/* TABELA COMPARATIVA */}
      <section id="comparativo" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Comparativo rápido de especificações
        </h2>
        <p className="mt-1 mb-4 text-sm text-slate-600">
          Deslize horizontalmente em telas pequenas para visualizar todas as
          colunas.
        </p>
        <ComparisonTable colunas={ranking.colunasComparativo} itens={itens} />
      </section>

      <AdBanner slotKey="ranking_bottom" />

      {/* PERGUNTAS FREQUENTES */}
      <section id="faq" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Perguntas frequentes
        </h2>
        <div className="mt-4 space-y-3">
          {ranking.faq.map((item) => (
            <details
              key={item.pergunta}
              className="group rounded-xl border border-slate-200 bg-white p-4 open:border-teal-300"
            >
              <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:content-none flex items-center justify-between gap-3">
                <span>{item.pergunta}</span>
                <span className="text-teal-700 transition-transform group-open:rotate-45 text-lg leading-none">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {item.resposta}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CONCLUSÃO */}
      <section className="mt-12 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
        <h2 className="text-xl font-bold text-slate-900">Conclusão</h2>
        <div className="mt-3 space-y-2.5 text-[15px] leading-7 text-slate-700">
          {ranking.conclusao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>
      </section>

      {/* CONTEÚDOS RELACIONADOS DO CLUSTER */}
      {(guiasRelacionados.length > 0 ||
        comparativosRelacionados.length > 0 ||
        rankingsRelacionados.length > 0) && (
        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold text-slate-900">
            Continue pesquisando
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guiasRelacionados.map((guia) => (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  Guia de compra
                </span>
                <div className="mt-1.5 font-semibold text-slate-900">
                  {guia.titulo}
                </div>
              </Link>
            ))}
            {comparativosRelacionados.map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparativos/${comp.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                  <Scale className="size-3.5" aria-hidden="true" />
                  Comparativo
                </span>
                <div className="mt-1.5 font-semibold text-slate-900">
                  {comp.titulo}
                </div>
              </Link>
            ))}
            {rankingsRelacionados.map((rel) => (
              <Link
                key={rel.id}
                href={`/${rel.categoriaSlug}/${rel.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300"
              >
                <span className="text-xs font-semibold text-slate-500">
                  Outro ranking
                </span>
                <div className="mt-1.5 font-semibold text-slate-900">
                  {rel.titulo}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
