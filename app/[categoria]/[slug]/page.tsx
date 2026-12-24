import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Info,
  Scale,
} from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdInFeed } from "@/components/ads/AdInFeed"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { ComparisonTable } from "@/components/rankings/ComparisonTable"
import { ProductRankingCard } from "@/components/rankings/ProductRankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { resolverLinkOferta } from "@/lib/affiliates"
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
  const top3 = itens.slice(0, 3)
  const pagePath = `/${ranking.categoriaSlug}/${ranking.slug}`

  const breadcrumbs = [
    { name: "Início", path: "/" },
    {
      name: categoria?.nome ?? ranking.categoriaSlug,
      path: `/${ranking.categoriaSlug}`,
    },
    { name: ranking.titulo, path: pagePath },
  ]

  const guiasRelacionados = ranking.guiasRelacionados
    .map((s) => getGuiaBySlug(s))
    .filter((g) => g !== undefined)
  const guiaPrincipal = guiasRelacionados[0]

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
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Calendar className="size-3.5" aria-hidden="true" />
            Atualizado em {formatarDataPtBr(ranking.atualizadoEm)}
          </span>
          <span className="tabular-nums">{itens.length} modelos comparados</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {ranking.titulo}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          {ranking.subtitulo}
        </p>

        <AffiliateDisclosureBanner />
      </header>

      {/* RESUMO DAS RECOMENDAÇÕES (PADRÃO WIRECUTTER / ESCOLHA SEGURA) */}
      <section
        id="resumo"
        className="mt-7 scroll-mt-32"
        aria-label="Resumo das principais recomendações"
      >
        <div className="mb-3 flex items-center gap-2">
          <Award className="size-5 text-teal-700" aria-hidden="true" />
          <h2 className="text-lg font-extrabold text-slate-950">
            Resumo das principais recomendações
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {top3.map((entry) => {
            const primeiraOferta = entry.produto.ofertas.find(
              (o) => o.statusLink !== "inativo"
            )
            const linkPrincipal = primeiraOferta
              ? resolverLinkOferta(primeiraOferta, entry.produto)
              : undefined

            return (
              <div
                key={entry.produto.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs ${
                  entry.posicao === 1
                    ? "border-teal-400 ring-1 ring-teal-200"
                    : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`tabular-nums inline-flex size-7 items-center justify-center rounded-lg text-xs font-extrabold text-white ${
                        entry.posicao === 1 ? "bg-teal-700" : "bg-slate-900"
                      }`}
                    >
                      #{entry.posicao}
                    </span>
                    <span className="truncate rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                      {entry.seloPerfil}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-extrabold leading-snug text-slate-950">
                    {entry.produto.nome}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {entry.produto.destaquesCurtos.map((d) => (
                      <span
                        key={d}
                        className="tabular-nums rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  {linkPrincipal && (
                    <AffiliateButton
                      oferta={linkPrincipal}
                      produtoId={entry.produto.id}
                      produtoNome={entry.produto.nome}
                      contexto={`${ranking.slug}-resumo`}
                      compact
                    />
                  )}
                  <Link
                    href={`#produto-${entry.produto.id}`}
                    className="text-center text-xs font-semibold text-teal-800 hover:underline underline-offset-2"
                  >
                    Ver análise e outras lojas ↓
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* NAVEGAÇÃO RÁPIDA ENTRE SEÇÕES */}
      <nav
        aria-label="Seções deste ranking"
        className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto border-y border-slate-200 py-3 text-xs font-semibold"
      >
        {[
          { href: "#criterios", label: "Introdução e critérios" },
          { href: "#comparativo", label: "Tabela comparativa" },
          { href: "#lista", label: `Análise (${itens.length})` },
          ...(guiaPrincipal ? [{ href: "#guia-rapido", label: "Guia de compra" }] : []),
          { href: "#faq", label: "FAQ" },
          { href: "#conclusao", label: "Conclusão" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-teal-400 hover:text-teal-800"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* INTRODUÇÃO + CRITÉRIOS E METODOLOGIA */}
      <section
        id="criterios"
        className="mt-7 scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="space-y-3 text-[15px] leading-7 text-slate-700">
          {ranking.introducao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>

        <h2 className="mt-6 text-base font-extrabold uppercase tracking-wide text-slate-900">
          Critérios de seleção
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

      {/* TABELA COMPARATIVA (ACIMA DA LISTA DETALHADA — PADRÃO RTINGS/WIRECUTTER) */}
      <section id="comparativo" className="mt-8 scroll-mt-32">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Tabela comparativa de especificações
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Deslize horizontalmente no celular para comparar todas as colunas.
            </p>
          </div>
        </div>
        <ComparisonTable colunas={ranking.colunasComparativo} itens={itens} />
      </section>

      <AdBanner slotKey="ranking_top" />

      {/* LISTA DETALHADA DE PRODUTOS */}
      <section
        id="lista"
        className="mt-8 scroll-mt-32 space-y-6"
        aria-label="Produtos selecionados"
      >
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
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

      {/* GUIA RÁPIDO DE COMPRA INTEGRADO */}
      {guiaPrincipal && (
        <section
          id="guia-rapido"
          className="mt-12 scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div className="flex items-center gap-2 text-teal-800">
            <BookOpen className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Guia de compra relacionado
            </span>
          </div>
          <h2 className="mt-2 text-xl font-extrabold text-slate-950">
            {guiaPrincipal.titulo}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {guiaPrincipal.resumo}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2">
            {guiaPrincipal.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-teal-700"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/guias/${guiaPrincipal.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline underline-offset-2"
          >
            Ler guia completo ({guiaPrincipal.tempoLeituraMin} min) →
          </Link>
        </section>
      )}

      <AdBanner slotKey="ranking_bottom" />

      {/* PERGUNTAS FREQUENTES */}
      <section id="faq" className="mt-12 scroll-mt-32">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
          Perguntas frequentes
        </h2>
        <div className="mt-4 space-y-3">
          {ranking.faq.map((item) => (
            <details
              key={item.pergunta}
              className="group rounded-xl border border-slate-200 bg-white p-4 open:border-teal-300"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900 marker:content-none">
                <span>{item.pergunta}</span>
                <span className="text-lg leading-none text-teal-700 transition-transform group-open:rotate-45">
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
      <section
        id="conclusao"
        className="mt-12 scroll-mt-32 rounded-2xl border border-teal-200 bg-teal-50/50 p-6"
      >
        <h2 className="text-xl font-extrabold text-slate-950">Conclusão</h2>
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
          <h2 className="text-xl font-extrabold text-slate-950">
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
