import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdInFeed } from "@/components/ads/AdInFeed"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { ComparisonTable } from "@/components/rankings/ComparisonTable"
import { ProductRankingCard } from "@/components/rankings/ProductRankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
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
  const isCompactTop5 = itens.length <= 5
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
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

      {/* CABEÇALHO EDITORIAL DO CADERNO */}
      <header className="space-y-5">
        <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
          <Link
            href={`/${ranking.categoriaSlug}`}
            className="font-semibold text-[#A63429] hover:underline underline-offset-4"
          >
            {categoria?.nome ?? ranking.categoriaSlug}
          </Link>
          <span aria-hidden="true">/</span>
          <span>
            {isCompactTop5
              ? `Seleção enxuta · ${itens.length} modelos`
              : `Ranking completo · Top ${itens.length}`}
          </span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Atualizado em {formatarDataPtBr(ranking.atualizadoEm)}
          </span>
        </div>

        <h1 className="font-editorial text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#111111] sm:text-5xl">
          {ranking.titulo}
        </h1>

        <p className="max-w-3xl text-base leading-[1.7] text-[#3A3936] sm:text-lg">
          {ranking.subtitulo}
        </p>

        <AffiliateDisclosureBanner />
      </header>

      {/* ===================================================================== */}
      {/* ABERTURA DISTINTA: TOP 5 (ÍNDICE COMPLETO) vs. TOP 10 (VEREDITO TOP 3) */}
      {/* ===================================================================== */}
      {isCompactTop5 ? (
        <section
          id="resumo"
          className="mt-10 scroll-mt-24"
          aria-label="Panorama rápido dos modelos selecionados"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#111111] pb-2.5">
            <h2 className="rubric font-semibold text-[#111111]">
              Panorama imediato · Todos os {itens.length} selecionados
            </h2>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B]">
              Decisão rápida por perfil
            </span>
          </div>

          <ol className="divide-y divide-[#D6D1C7] border-b border-[#D6D1C7] bg-white">
            {itens.map((entry) => {
              const ofertasAtivas = entry.produto.ofertas.filter(
                (o) => o.statusLink !== "inativo"
              )
              const linkPrincipal = ofertasAtivas[0]
                ? resolverLinkOferta(ofertasAtivas[0], entry.produto)
                : undefined

              return (
                <li
                  key={entry.produto.id}
                  className="grid grid-cols-1 items-center gap-3 px-4 py-4 md:grid-cols-[44px_1fr_auto_auto]"
                >
                  <span
                    className={`font-editorial tabular-nums text-2xl leading-none ${
                      entry.posicao === 1 ? "text-[#A63429]" : "text-[#8D877C]"
                    }`}
                  >
                    {String(entry.posicao).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                      {entry.seloPerfil}
                    </span>
                    <div className="font-editorial text-xl font-medium leading-snug text-[#111111]">
                      <Link
                        href={`#produto-${entry.produto.id}`}
                        className="hover:text-[#A63429]"
                      >
                        {entry.produto.nome}
                      </Link>
                    </div>
                    <div className="font-mono-tech mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-[#52504B] tabular-nums">
                      {entry.produto.destaquesCurtos.map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`#produto-${entry.produto.id}`}
                    className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#52504B] hover:text-[#111111] hover:underline underline-offset-4"
                  >
                    Ver ficha ↓
                  </Link>

                  {linkPrincipal && (
                    <AffiliateButton
                      oferta={linkPrincipal}
                      produtoId={entry.produto.id}
                      produtoNome={entry.produto.nome}
                      contexto={`${ranking.slug}-top5-indice`}
                      compact
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      ) : (
        <section
          id="resumo"
          className="mt-10 scroll-mt-24"
          aria-label="Resumo das principais recomendações"
        >
          <div className="flex items-baseline justify-between border-b-2 border-[#111111] pb-2.5">
            <h2 className="rubric font-semibold text-[#111111]">
              Resumo das 3 escolhas principais
            </h2>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B]">
              Atalho acima da dobra
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D6D1C7] border-b border-[#D6D1C7] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {top3.map((entry) => {
              const ofertasAtivas = entry.produto.ofertas.filter(
                (o) => o.statusLink !== "inativo"
              )
              const linksDestaque = ofertasAtivas
                .slice(0, 2)
                .map((o) => resolverLinkOferta(o, entry.produto))
              const totalLojas = ofertasAtivas.length

              return (
                <div
                  key={entry.produto.id}
                  className={`flex flex-col justify-between p-5 ${
                    entry.posicao === 1 ? "border-t-2 border-t-[#A63429] md:border-t-[3px]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-editorial tabular-nums text-3xl leading-none ${
                          entry.posicao === 1
                            ? "text-[#A63429]"
                            : "text-[#111111]"
                        }`}
                      >
                        0{entry.posicao}
                      </span>
                      <span className="font-mono-tech truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52504B]">
                        {entry.seloPerfil}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-medium leading-snug text-[#111111]">
                      {entry.produto.nome}
                    </h3>

                    <ul className="font-mono-tech mt-3 space-y-1 text-[11px] text-[#52504B] tabular-nums">
                      {entry.produto.destaquesCurtos.map((d) => (
                        <li key={d}>— {d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    {linksDestaque.map((oferta) => (
                      <AffiliateButton
                        key={oferta.lojaId}
                        oferta={oferta}
                        produtoId={entry.produto.id}
                        produtoNome={entry.produto.nome}
                        contexto={`${ranking.slug}-resumo`}
                        compact
                      />
                    ))}
                    <Link
                      href={`#produto-${entry.produto.id}`}
                      className="font-mono-tech inline-flex min-h-[36px] items-center justify-center text-[11px] uppercase tracking-[0.08em] text-[#52504B] hover:text-[#A63429] hover:underline underline-offset-4"
                    >
                      {totalLojas > 2
                        ? `Análise + todas as ${totalLojas} lojas ↓`
                        : "Ver análise completa ↓"}
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* NAVEGAÇÃO DE SEÇÕES EM FILETES */}
      <nav
        aria-label="Seções deste ranking"
        className="no-scrollbar mt-8 flex items-center gap-5 overflow-x-auto border-y border-[#D6D1C7] py-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]"
      >
        {[
          { href: "#criterios", label: "Critérios" },
          { href: "#comparativo", label: "Matriz comparativa" },
          { href: "#lista", label: `Análises (${itens.length})` },
          ...(guiaPrincipal
            ? [{ href: "#guia-rapido", label: "Guia rápido" }]
            : []),
          { href: "#faq", label: "FAQ" },
          { href: "#conclusao", label: "Conclusão" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[36px] shrink-0 items-center text-[#52504B] transition-colors hover:text-[#A63429]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* INTRODUÇÃO & CRITÉRIOS (Texto aberto sem caixa arredondada) */}
      <section
        id="criterios"
        className={`mt-10 scroll-mt-24 ${
          isCompactTop5
            ? "border-y border-[#D6D1C7] bg-[#EDEAE2]/60 p-6"
            : "grid grid-cols-1 gap-10 lg:grid-cols-12"
        }`}
      >
        <div
          className={
            isCompactTop5
              ? "max-w-[68ch] space-y-3 text-[15px] leading-[1.75] text-[#222220]"
              : "space-y-3.5 text-[16px] leading-[1.75] text-[#222220] lg:col-span-7"
          }
        >
          <span className="rubric text-[#A63429]">Contexto editorial</span>
          {ranking.introducao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>

        <div
          className={
            isCompactTop5
              ? "mt-6 border-t border-[#D6D1C7] pt-5"
              : "border-t border-[#D6D1C7] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          }
        >
          <h2 className="rubric font-semibold text-[#111111]">
            Critérios do crivo
          </h2>
          <ul
            className={`mt-3 space-y-2 text-sm leading-relaxed text-[#222220] ${
              isCompactTop5 ? "grid grid-cols-1 gap-2 sm:grid-cols-2 sm:space-y-0" : ""
            }`}
          >
            {ranking.criteriosSelecao.map((criterio, idx) => (
              <li key={criterio} className="flex items-start gap-2.5">
                <span className="font-mono-tech text-[11px] font-semibold text-[#A63429] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{criterio}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-[#D6D1C7] pt-3 text-xs leading-relaxed text-[#52504B]">
            <strong className="text-[#111111]">Metodologia:</strong>{" "}
            {ranking.notaMetodologia}
          </p>
        </div>
      </section>

      {/* MATRIZ COMPARATIVA INTERATIVA */}
      <section id="comparativo" className="mt-12 scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="rubric text-[#A63429]">Dados lado a lado</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium tracking-tight text-[#111111]">
              Matriz comparativa de especificações
            </h2>
          </div>
          <p className="text-xs text-[#52504B]">
            Use o filtro para isolar diferenças ou selecione até 4 finalistas.
          </p>
        </div>
        <ComparisonTable colunas={ranking.colunasComparativo} itens={itens} />
      </section>

      <AdBanner slotKey="ranking_top" />

      {/* ANÁLISES DETALHADAS DOS MODELOS */}
      <section
        id="lista"
        className="mt-12 scroll-mt-24 space-y-12"
        aria-label="Produtos selecionados"
      >
        <div className="border-b border-[#D6D1C7] pb-3">
          <span className="rubric text-[#52504B]">Dossiê individual</span>
          <h2 className="font-editorial mt-1 text-3xl font-medium tracking-tight text-[#111111]">
            Análise técnica dos {itens.length} modelos
          </h2>
        </div>

        {itens.map((entry, idx) => (
          <div key={entry.produto.id}>
            <ProductRankingCard
              posicao={entry.posicao}
              seloPerfil={entry.seloPerfil}
              notaEditorial={entry.notaEditorial}
              produto={entry.produto}
              rankingSlug={ranking.slug}
              variant={isCompactTop5 ? "compact" : "detailed"}
            />
            {(idx === 2 || (itens.length >= 8 && idx === 6)) && <AdInFeed />}
          </div>
        ))}
      </section>

      {/* GUIA RÁPIDO INTEGRADO */}
      {guiaPrincipal && (
        <section
          id="guia-rapido"
          className="mt-14 scroll-mt-24 border-y border-[#D6D1C7] bg-[#EDEAE2] p-6 sm:p-8"
        >
          <span className="rubric text-[#A63429]">Leitura complementar</span>
          <h2 className="font-editorial mt-1 text-2xl font-medium text-[#111111] sm:text-3xl">
            {guiaPrincipal.titulo}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3A3936]">
            {guiaPrincipal.resumo}
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#222220] sm:grid-cols-2">
            {guiaPrincipal.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono-tech text-[#A63429]">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/guias/${guiaPrincipal.slug}`}
            className="font-mono-tech mt-6 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#111111] underline underline-offset-4 hover:text-[#A63429]"
          >
            Ler guia completo ({guiaPrincipal.tempoLeituraMin} min)
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </section>
      )}

      <AdBanner slotKey="ranking_bottom" />

      {/* FAQ EM FILETES */}
      <section id="faq" className="mt-14 scroll-mt-24">
        <FaqAccordion items={ranking.faq} />
      </section>

      {/* CONCLUSÃO EDITORIAL */}
      <section
        id="conclusao"
        className="mt-14 scroll-mt-24 border-t-2 border-[#A63429] bg-white p-6 sm:p-8"
      >
        <span className="rubric text-[#A63429]">Síntese final</span>
        <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
          Conclusão
        </h2>
        <div className="mt-4 max-w-[65ch] space-y-3 text-[15px] leading-[1.75] text-[#222220]">
          {ranking.conclusao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>
      </section>

      {/* CLUSTER RELACIONADO */}
      {(guiasRelacionados.length > 0 ||
        comparativosRelacionados.length > 0 ||
        rankingsRelacionados.length > 0) && (
        <section className="mt-14 border-t-2 border-[#111111] pt-6">
          <h2 className="rubric font-semibold text-[#111111]">
            Continue pesquisando no mesmo cluster
          </h2>
          <div className="mt-5 grid grid-cols-1 divide-y divide-[#D6D1C7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {guiasRelacionados.map((guia) => (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="group flex flex-col justify-between py-4 transition-colors hover:text-[#A63429] sm:pr-6"
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                    Guia de compra
                  </span>
                  <div className="font-editorial mt-1 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                    {guia.titulo}
                  </div>
                </div>
                <ArrowUpRight className="mt-3 size-4 text-[#52504B]" aria-hidden="true" />
              </Link>
            ))}
            {comparativosRelacionados.map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparativos/${comp.slug}`}
                className="group flex flex-col justify-between py-4 transition-colors hover:text-[#A63429] sm:pr-6"
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#A63429]">
                    Comparativo A × B
                  </span>
                  <div className="font-editorial mt-1 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                    {comp.titulo}
                  </div>
                </div>
                <ArrowUpRight className="mt-3 size-4 text-[#52504B]" aria-hidden="true" />
              </Link>
            ))}
            {rankingsRelacionados.map((rel) => (
              <Link
                key={rel.id}
                href={`/${rel.categoriaSlug}/${rel.slug}`}
                className="group flex flex-col justify-between py-4 transition-colors hover:text-[#A63429] sm:pr-6"
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                    Outro ranking
                  </span>
                  <div className="font-editorial mt-1 text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                    {rel.titulo}
                  </div>
                </div>
                <ArrowUpRight className="mt-3 size-4 text-[#52504B]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
