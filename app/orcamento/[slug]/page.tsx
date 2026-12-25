import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Info, Wallet } from "lucide-react"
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

const NIVEL_BADGE: Record<
  "entrada" | "intermediario" | "premium",
  { label: string; style: string }
> = {
  entrada: {
    label: "Degrau 1 · Econômico",
    style: "bg-positive-soft text-positive",
  },
  intermediario: {
    label: "Degrau 2 · Intermediário",
    style: "bg-accent text-primary",
  },
  premium: {
    label: "Degrau 3 · Avançado",
    style: "bg-warning-soft text-warning",
  },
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

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-positive-soft px-3 py-1 font-bold text-positive">
            <Wallet className="size-3.5" aria-hidden="true" />
            Escolha por orçamento
          </span>
          {categoria && (
            <Link
              href={`/${categoria.slug}`}
              className="inline-flex rounded-full bg-surface-elevated px-3 py-1 font-semibold text-foreground/90 hover:text-primary"
            >
              {categoria.nome}
            </Link>
          )}
          <span className="text-muted-foreground tabular-nums">
            Atualizado em {selecao.atualizadoEm.split("-").reverse().join("/")}
          </span>
        </div>

        <h1 className="font-heading mt-3.5 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
          {selecao.titulo}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {selecao.resumo}
        </p>

        <nav
          aria-label="Navegar entre patamares"
          className="mt-5 flex flex-wrap gap-2"
        >
          {selecao.patamares.map((p) => (
            <a
              key={p.nivel}
              href={`#patamar-${p.nivel}`}
              className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-surface-subtle px-4 text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-primary"
            >
              {NIVEL_BADGE[p.nivel].label}
            </a>
          ))}
        </nav>
      </header>

      <div
        role="note"
        className="mt-5 flex items-start gap-2.5 rounded-2xl border border-warning-border bg-warning-soft p-4 text-xs leading-relaxed text-foreground/90"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
        <div>
          <strong className="font-bold text-foreground">
            Sem preços congelados:{" "}
          </strong>
          {selecao.avisoVolatilidade}
        </div>
      </div>

      <div className="mt-4">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-border bg-card p-6 shadow-2xs">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {selecao.patamares.map((patamar) => {
              const prods = patamar.produtoIds
                .map((id) => getProdutoById(id))
                .filter((p) => p !== undefined)
              const badge = NIVEL_BADGE[patamar.nivel]

              return (
                <section
                  key={patamar.nivel}
                  id={`patamar-${patamar.nivel}`}
                  className="scroll-mt-32 rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-7"
                >
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${badge.style}`}
                  >
                    {badge.label}
                  </span>
                  <h2 className="font-heading mt-2.5 text-2xl font-extrabold text-foreground">
                    {patamar.rotulo}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {patamar.resumoTecnico}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-positive-border bg-positive-soft p-4">
                      <div className="text-xs font-bold text-positive">
                        O que você ganha nesta faixa
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-foreground/90">
                        {patamar.oQueGanhaAoSubir}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-subtle p-4">
                      <div className="text-xs font-bold text-muted-foreground">
                        O que fica de fora
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {patamar.compromissos}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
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
                          className="scroll-mt-32 rounded-xl border border-border bg-surface-subtle p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-heading text-lg font-extrabold text-foreground">
                              {produto.nome}
                            </h3>
                            <span className="text-xs font-semibold text-primary">
                              {produto.destaquesCurtos.join(" · ")}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {produto.resumo}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-2">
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

          <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-accent p-6">
              <span className="inline-flex rounded-full bg-card px-2.5 py-0.5 text-xs font-bold text-primary">
                Investir mais
              </span>
              <h2 className="font-heading mt-2 text-xl font-extrabold text-foreground">
                Quando vale subir de faixa
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                {selecao.quandoInvestirMais}
              </p>
            </div>
            <div className="rounded-2xl border border-positive-border bg-positive-soft p-6">
              <span className="inline-flex rounded-full bg-card px-2.5 py-0.5 text-xs font-bold text-positive">
                Economizar bem
              </span>
              <h2 className="font-heading mt-2 text-xl font-extrabold text-foreground">
                Quando economizar sem arrependimento
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                {selecao.quandoEconomizar}
              </p>
            </div>
          </section>

          <section className="mt-10">
            <FaqAccordion items={selecao.faq} />
          </section>

          {(rankingsRel.length > 0 || guiasRel.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-extrabold text-foreground">
                Continue pesquisando
              </h2>
              <div className="mt-4 space-y-3">
                {rankingsRel.map((r) => (
                  <Link
                    key={r.id}
                    href={`/${r.categoriaSlug}/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-warning-soft px-2.5 py-0.5 text-[11px] font-bold text-warning">
                        Ranking completo
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-foreground group-hover:text-primary">
                        {r.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                {guiasRel.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        Guia de compra
                      </span>
                      <div className="font-heading mt-1.5 text-lg font-bold text-foreground group-hover:text-primary">
                        {g.titulo}
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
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
