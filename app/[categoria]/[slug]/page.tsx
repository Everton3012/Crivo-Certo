import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ListChecks,
  Scale,
} from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdInFeed } from "@/components/ads/AdInFeed"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { ComparisonTable } from "@/components/rankings/ComparisonTable"
import { ProductRankingCard } from "@/components/rankings/ProductRankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { FaqAccordion } from "@/components/seo/FaqAccordion"
import { JsonLd } from "@/components/seo/JsonLd"
import { getLoja } from "@/data/lojas"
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
    <div className="mx-auto max-w-[1560px] px-4 py-8 sm:px-6 sm:py-10">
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

      {/* CABEÇALHO DO RANKING */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href={`/${ranking.categoriaSlug}`}
            className="inline-flex rounded-full bg-accent px-3 py-1 font-bold text-primary hover:bg-surface-elevated"
          >
            {categoria?.nome ?? ranking.categoriaSlug}
          </Link>
          <span className="inline-flex rounded-full bg-warning-soft px-3 py-1 font-bold text-warning">
            {isCompactTop5
              ? `Seleção direta · Top ${itens.length}`
              : `Ranking completo · Top ${itens.length}`}
          </span>
          <span className="text-muted-foreground tabular-nums">
            Atualizado em {formatarDataPtBr(ranking.atualizadoEm)}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
          {ranking.titulo}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {ranking.subtitulo}
        </p>

        <AffiliateDisclosureBanner />
      </header>

      {/* ABERTURA DISTINTA: TOP 5 (LISTA RÁPIDA) vs. TOP 10 (DESTAQUE TOP 3) */}
      {isCompactTop5 ? (
        <section
          id="resumo"
          className="mt-8 scroll-mt-32"
          aria-label="Panorama rápido dos modelos selecionados"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading flex items-center gap-2 text-lg font-bold text-foreground">
              <Award className="size-5 text-primary" aria-hidden="true" />
              Resumo rápido · Todos os {itens.length} selecionados
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              Escolha direta por perfil de uso
            </span>
          </div>

          <ol className="space-y-3">
            {itens.map((entry) => {
              const ofertasAtivas = entry.produto.ofertas.filter(
                (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
              )
              const linkPrincipal = ofertasAtivas[0]
                ? resolverLinkOferta(ofertasAtivas[0], entry.produto)
                : undefined

              return (
                <li
                  key={entry.produto.id}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border bg-card p-4 shadow-2xs sm:flex-row sm:items-center ${
                    entry.posicao === 1
                      ? "border-primary ring-1 ring-primary/25"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                        entry.posicao === 1
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent text-primary"
                      }`}
                    >
                      #{entry.posicao}
                    </span>

                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-foreground/90">
                        {entry.seloPerfil}
                      </span>
                      <div className="font-heading mt-1 text-base font-bold leading-snug text-foreground">
                        <Link
                          href={`#produto-${entry.produto.id}`}
                          className="hover:text-primary"
                        >
                          {entry.produto.nome}
                        </Link>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                        {entry.produto.destaquesCurtos.map((d) => (
                          <span
                            key={d}
                            className="rounded-md bg-surface-subtle px-2 py-0.5 ring-1 ring-border"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                    <Link
                      href={`#produto-${entry.produto.id}`}
                      className="inline-flex min-h-[40px] items-center rounded-xl border border-border px-3 text-xs font-semibold text-foreground/90 hover:border-primary hover:text-primary"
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
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      ) : (
        <section
          id="resumo"
          className="mt-8 scroll-mt-32"
          aria-label="Resumo das principais recomendações"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading flex items-center gap-2 text-lg font-bold text-foreground">
              <Award className="size-5 text-primary" aria-hidden="true" />
              Top 3 escolhas em destaque
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              Atalho rápido antes da lista completa
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {top3.map((entry) => {
              const ofertasAtivas = entry.produto.ofertas.filter(
                (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
              )
              const linksDestaque = ofertasAtivas
                .slice(0, 2)
                .map((o) => resolverLinkOferta(o, entry.produto))
              const totalLojas = ofertasAtivas.length

              return (
                <div
                  key={entry.produto.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-2xs ${
                    entry.posicao === 1
                      ? "border-primary ring-1 ring-primary/25"
                      : "border-border"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-xl px-2.5 py-1 text-xs font-extrabold tabular-nums ${
                          entry.posicao === 1
                            ? "bg-primary text-primary-foreground"
                            : "bg-accent text-primary"
                        }`}
                      >
                        #{entry.posicao}
                      </span>
                      <span className="truncate rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-foreground/90">
                        {entry.seloPerfil}
                      </span>
                    </div>

                    <h3 className="font-heading mt-3 text-lg font-bold leading-snug text-foreground">
                      {entry.produto.nome}
                    </h3>

                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      {entry.produto.destaquesCurtos.map((d) => (
                        <li key={d} className="flex items-center gap-1.5">
                          <CheckCircle2
                            className="size-3.5 shrink-0 text-positive"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    {linksDestaque.map((oferta, oIdx) => (
                      <AffiliateButton
                        key={oferta.lojaId}
                        oferta={oferta}
                        produtoId={entry.produto.id}
                        produtoNome={entry.produto.nome}
                        contexto={`${ranking.slug}-resumo`}
                        compact
                        emphasis={oIdx === 0 ? "primary" : "secondary"}
                      />
                    ))}
                    <Link
                      href={`#produto-${entry.produto.id}`}
                      className="inline-flex min-h-[36px] items-center justify-center text-xs font-bold text-primary hover:underline underline-offset-4"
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

      {/* ATALHOS DE SEÇÕES */}
      <nav
        aria-label="Seções deste ranking"
        className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1"
      >
        {[
          { href: "#criterios", label: "Critérios" },
          { href: "#comparativo", label: "Tabela comparativa" },
          { href: "#lista", label: `Análises (${itens.length})` },
          ...(guiaPrincipal
            ? [{ href: "#guia-rapido", label: "Guia rápido" }]
            : []),
          { href: "#faq", label: "Dúvidas (FAQ)" },
          { href: "#conclusao", label: "Conclusão" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground/90 shadow-2xs transition-colors hover:border-primary hover:bg-accent hover:text-primary"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* INTRODUÇÃO & CRITÉRIOS */}
      <section
        id="criterios"
        className="mt-8 scroll-mt-32 rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-7"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-[15px] lg:col-span-7">
            <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary">
              Como selecionamos
            </span>
            {ranking.introducao.map((paragrafo) => (
              <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
            ))}
          </div>

          <div className="rounded-xl border border-border/70 bg-surface-subtle p-5 lg:col-span-5">
            <h2 className="font-heading flex items-center gap-2 text-sm font-bold text-foreground">
              <ListChecks className="size-4 text-positive" aria-hidden="true" />
              Critérios avaliados
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground/90">
              {ranking.criteriosSelecao.map((criterio, idx) => (
                <li key={criterio} className="flex items-start gap-2.5">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-primary tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{criterio}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Metodologia:</strong>{" "}
              {ranking.notaMetodologia}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-[176px_minmax(0,1fr)_176px] xl:items-start">
        <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
          <AdSidebar className="xl:block" />
        </aside>

        <div className="min-w-0">
          {/* TABELA COMPARATIVA INTERATIVA */}
          <section id="comparativo" className="scroll-mt-32">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-positive-soft px-2.5 py-0.5 text-xs font-bold text-positive">
              <Scale className="size-3.5" aria-hidden="true" />
              Compare lado a lado
            </span>
            <h2 className="font-heading mt-1.5 text-2xl font-extrabold tracking-tight text-foreground">
              Tabela comparativa de especificações
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Filtre apenas diferenças ou selecione até 4 modelos favoritos.
          </p>
        </div>
        <ComparisonTable colunas={ranking.colunasComparativo} itens={itens} />
      </section>

      <AdBanner slotKey="ranking_top" />

      {/* ANÁLISES DETALHADAS */}
      <section
        id="lista"
        className="mt-10 scroll-mt-32 space-y-6"
        aria-label="Produtos selecionados"
      >
        <div>
          <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary">
            Análise individual
          </span>
          <h2 className="font-heading mt-1.5 text-2xl font-extrabold tracking-tight text-foreground">
            Os {itens.length} modelos em detalhes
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
          className="mt-12 scroll-mt-32 rounded-2xl border border-border bg-accent p-6 sm:p-8"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-bold text-primary">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Guia prático
          </span>
          <h2 className="font-heading mt-3 text-2xl font-extrabold text-foreground">
            {guiaPrincipal.titulo}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/90">
            {guiaPrincipal.resumo}
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-foreground/90 sm:grid-cols-2">
            {guiaPrincipal.checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl bg-card p-3 shadow-2xs"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-positive"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/guias/${guiaPrincipal.slug}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Ler guia completo ({guiaPrincipal.tempoLeituraMin} min)
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      )}

      <AdBanner slotKey="ranking_bottom" />

      {/* FAQ */}
      <section id="faq" className="mt-12 scroll-mt-32">
        <FaqAccordion items={ranking.faq} />
      </section>

      {/* CONCLUSÃO */}
      <section
        id="conclusao"
        className="mt-12 scroll-mt-32 rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8"
      >
        <span className="inline-flex rounded-full bg-positive-soft px-3 py-1 text-xs font-bold text-positive">
          Resumo final
        </span>
        <h2 className="font-heading mt-2 text-2xl font-extrabold text-foreground">
          Conclusão
        </h2>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
          {ranking.conclusao.map((paragrafo) => (
            <p key={paragrafo.slice(0, 32)}>{paragrafo}</p>
          ))}
        </div>
      </section>

      {/* CLUSTER RELACIONADO */}
      {(guiasRelacionados.length > 0 ||
        comparativosRelacionados.length > 0 ||
        rankingsRelacionados.length > 0) && (
        <section className="mt-12">
          <h2 className="font-heading text-xl font-extrabold text-foreground">
            Continue pesquisando
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guiasRelacionados.map((guia) => (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
              >
                <div>
                  <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary">
                    Guia de compra
                  </span>
                  <div className="font-heading mt-2 text-base font-bold text-foreground group-hover:text-primary">
                    {guia.titulo}
                  </div>
                </div>
                <ArrowRight
                  className="mt-3 size-4 text-muted-foreground group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
            {comparativosRelacionados.map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparativos/${comp.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/70"
              >
                <div>
                  <span className="inline-flex rounded-full bg-positive-soft px-2.5 py-0.5 text-[11px] font-bold text-positive">
                    Comparativo A vs B
                  </span>
                  <div className="font-heading mt-2 text-base font-bold text-foreground group-hover:text-positive">
                    {comp.titulo}
                  </div>
                </div>
                <ArrowRight
                  className="mt-3 size-4 text-muted-foreground group-hover:text-positive"
                  aria-hidden="true"
                />
              </Link>
            ))}
            {rankingsRelacionados.map((rel) => (
              <Link
                key={rel.id}
                href={`/${rel.categoriaSlug}/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
              >
                <div>
                  <span className="inline-flex rounded-full bg-warning-soft px-2.5 py-0.5 text-[11px] font-bold text-warning">
                    Outro ranking
                  </span>
                  <div className="font-heading mt-2 text-base font-bold text-foreground group-hover:text-primary">
                    {rel.titulo}
                  </div>
                </div>
                <ArrowRight
                  className="mt-3 size-4 text-muted-foreground group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
        </div>

        <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
          <AdSidebar className="xl:block" />
        </aside>
      </div>
    </div>
  )
}
