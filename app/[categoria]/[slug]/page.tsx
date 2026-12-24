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
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5762]">
          <Link
            href={`/${ranking.categoriaSlug}`}
            className="rounded-full bg-[#E8F2F4] px-3 py-1 font-semibold text-[#0F4C5C] hover:bg-[#d8e8ec]"
          >
            {categoria?.nome ?? ranking.categoriaSlug}
          </Link>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Calendar className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
            Atualizado em {formatarDataPtBr(ranking.atualizadoEm)}
          </span>
          <span className="tabular-nums">{itens.length} modelos comparados</span>
        </div>

        <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#182026] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
          {ranking.titulo}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#3B4752] sm:text-lg">
          {ranking.subtitulo}
        </p>

        <AffiliateDisclosureBanner />
      </header>

      {/* TOP 3 SPOTLIGHT COM TRANSPARÊNCIA MULTILOJAS */}
      <section
        id="resumo"
        className="mt-8 scroll-mt-32"
        aria-label="Resumo das principais recomendações"
      >
        <div className="mb-3 flex items-center gap-2">
          <Award className="size-5 text-[#C85A3A]" aria-hidden="true" />
          <h2 className="font-editorial text-xl font-bold text-[#182026]">
            Resumo das principais recomendações
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-2xs ${
                  entry.posicao === 1
                    ? "border-[#0F4C5C]/50 ring-1 ring-[#0F4C5C]/20"
                    : "border-[#E5DFD5]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`tabular-nums inline-flex size-7 items-center justify-center rounded-lg text-xs font-extrabold text-white ${
                        entry.posicao === 1 ? "bg-[#C85A3A]" : "bg-[#182026]"
                      }`}
                    >
                      #{entry.posicao}
                    </span>
                    <span className="truncate rounded-full bg-[#ECF4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F4E3A]">
                      {entry.seloPerfil}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-3 text-lg font-bold leading-snug text-[#182026]">
                    {entry.produto.nome}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {entry.produto.destaquesCurtos.map((d) => (
                      <span
                        key={d}
                        className="tabular-nums rounded-md bg-[#FAF8F4] px-2 py-0.5 text-[11px] font-semibold text-[#3B4752] ring-1 ring-[#E5DFD5]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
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
                    className="inline-flex min-h-[36px] items-center justify-center text-center text-xs font-semibold text-[#0F4C5C] hover:underline underline-offset-2"
                  >
                    {totalLojas > 2
                      ? `Ver análise e todas as ${totalLojas} lojas ↓`
                      : "Ver análise completa ↓"}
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
        className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto border-y border-[#E5DFD5] py-3 text-xs font-semibold"
      >
        {[
          { href: "#criterios", label: "Introdução e critérios" },
          { href: "#comparativo", label: "Tabela comparativa" },
          { href: "#lista", label: `Análise (${itens.length})` },
          ...(guiaPrincipal
            ? [{ href: "#guia-rapido", label: "Guia de compra" }]
            : []),
          { href: "#faq", label: "FAQ" },
          { href: "#conclusao", label: "Conclusão" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-[#D9D2C6] bg-white px-4 py-1.5 text-[#2C363F] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* INTRODUÇÃO + CRITÉRIOS E METODOLOGIA */}
      <section
        id="criterios"
        className="mt-8 scroll-mt-32 rounded-2xl border border-[#E5DFD5] bg-white p-5 sm:p-7"
      >
        <div className="space-y-3 text-[15px] leading-7 text-[#2C363F]">
          {ranking.introducao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>

        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
          Critérios de seleção
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-[#2C363F] sm:grid-cols-2">
          {ranking.criteriosSelecao.map((criterio) => (
            <li key={criterio} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#2D6A4F]"
                aria-hidden="true"
              />
              <span>{criterio}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#FAF8F4] p-3.5 text-xs leading-relaxed text-[#4B5762] ring-1 ring-[#E5DFD5]">
          <Info className="mt-0.5 size-4 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
          <span>{ranking.notaMetodologia}</span>
        </p>
      </section>

      {/* TABELA COMPARATIVA */}
      <section id="comparativo" className="mt-9 scroll-mt-32">
        <div className="mb-3">
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#182026]">
            Tabela comparativa de especificações
          </h2>
          <p className="mt-1 text-xs text-[#4B5762]">
            Compare atributos lado a lado e toque no modelo para saltar até a
            análise detalhada.
          </p>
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
        <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#182026]">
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
          className="mt-12 scroll-mt-32 rounded-2xl border border-[#E5DFD5] bg-white p-6"
        >
          <div className="flex items-center gap-2 text-[#0F4C5C]">
            <BookOpen className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Guia de compra relacionado
            </span>
          </div>
          <h2 className="font-editorial mt-2 text-2xl font-bold text-[#182026]">
            {guiaPrincipal.titulo}
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5762]">
            {guiaPrincipal.resumo}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#2C363F] sm:grid-cols-2">
            {guiaPrincipal.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-[#2D6A4F]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/guias/${guiaPrincipal.slug}`}
            className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:underline underline-offset-2"
          >
            Ler guia completo ({guiaPrincipal.tempoLeituraMin} min) →
          </Link>
        </section>
      )}

      <AdBanner slotKey="ranking_bottom" />

      {/* FAQ UNIFICADO */}
      <section id="faq" className="mt-12 scroll-mt-32">
        <FaqAccordion items={ranking.faq} />
      </section>

      {/* CONCLUSÃO */}
      <section
        id="conclusao"
        className="mt-12 scroll-mt-32 rounded-2xl border border-[#0F4C5C]/25 bg-[#E8F2F4]/60 p-6 sm:p-7"
      >
        <h2 className="font-editorial text-2xl font-bold text-[#182026]">
          Conclusão
        </h2>
        <div className="mt-3 space-y-2.5 text-[15px] leading-7 text-[#2C363F]">
          {ranking.conclusao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>
      </section>

      {/* CONTEÚDOS RELACIONADOS DO CLUSTER */}
      {(guiasRelacionados.length > 0 ||
        comparativosRelacionados.length > 0 ||
        rankingsRelacionados.length > 0) && (
        <section className="mt-12 border-t border-[#E5DFD5] pt-8">
          <h2 className="font-editorial text-xl font-bold text-[#182026]">
            Continue pesquisando
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guiasRelacionados.map((guia) => (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C5C]">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  Guia de compra
                </span>
                <div className="font-editorial mt-1.5 text-base font-bold text-[#182026]">
                  {guia.titulo}
                </div>
              </Link>
            ))}
            {comparativosRelacionados.map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparativos/${comp.slug}`}
                className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                  <Scale className="size-3.5" aria-hidden="true" />
                  Comparativo
                </span>
                <div className="font-editorial mt-1.5 text-base font-bold text-[#182026]">
                  {comp.titulo}
                </div>
              </Link>
            ))}
            {rankingsRelacionados.map((rel) => (
              <Link
                key={rel.id}
                href={`/${rel.categoriaSlug}/${rel.slug}`}
                className="rounded-xl border border-[#E5DFD5] bg-white p-4 transition-colors hover:border-[#0F4C5C]/45"
              >
                <span className="text-xs font-semibold text-[#4B5762]">
                  Outro ranking
                </span>
                <div className="font-editorial mt-1.5 text-base font-bold text-[#182026]">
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
