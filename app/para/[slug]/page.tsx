import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AlertCircle, ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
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
  getCategoriaBySlug,
  getGuiaBySlug,
  getProdutoById,
  getRankingBySlug,
  getSelecaoNecessidadeBySlug,
  getSelecoesNecessidadePublicadas,
} from "@/lib/catalogo"
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductsItemListJsonLd,
} from "@/lib/seo/jsonld"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getSelecoesNecessidadePublicadas().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getSelecaoNecessidadeBySlug(slug)
  if (!item) return { title: "Seleção não encontrada" }

  return {
    title: item.tituloSeo,
    description: item.metaDescription,
    alternates: { canonical: `/para/${item.slug}` },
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

export default async function PorNecessidadeDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const selecao = getSelecaoNecessidadeBySlug(slug)
  if (!selecao) notFound()

  const categoria = getCategoriaBySlug(selecao.categoriaSlug)
  const itensResolvidos = selecao.itens
    .map((entry) => {
      const produto = getProdutoById(entry.produtoId)
      return produto ? { ...entry, produto } : null
    })
    .filter((entry) => entry !== null)

  const path = `/para/${selecao.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Necessidade", path: "/para" },
    { name: selecao.cenario, path },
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
          produtos: itensResolvidos.map((i) => i.produto),
        })}
      />
      <JsonLd data={buildFaqJsonLd(selecao.faq)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-attention-soft px-3 py-1 font-bold text-attention">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {selecao.cenario}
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
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      {/* Requisitos obrigatórios vs O que evitar */}
      <section
        aria-label="Requisitos do cenário"
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="rounded-2xl border border-positive-border bg-positive-soft p-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-positive">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            O que é obrigatório aqui
          </span>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-foreground/90">
            {selecao.requisitosObrigatorios.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-positive"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-attention-border bg-attention-soft p-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-attention">
            <AlertCircle className="size-4" aria-hidden="true" />
            O que evitar neste cenário
          </span>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-foreground/90">
            {selecao.oQueDesqualifica.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-attention"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0">
          <div className="guide-prose space-y-4 rounded-2xl border border-border bg-card p-6 shadow-2xs">
            {selecao.introducao.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <section className="mt-8 space-y-5">
            <div>
              <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
                Seleção recomendada ({itensResolvidos.length} modelos)
              </span>
              <h2 className="font-heading mt-2 text-2xl font-extrabold text-foreground">
                Produtos que resolvem este cenário
              </h2>
            </div>

            {itensResolvidos.map((entry, idx) => {
              const { produto } = entry
              const ofertas = produto.ofertas
                .filter(
                  (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
                )
                .map((o) => resolverLinkOferta(o, produto))

              return (
                <section
                  key={produto.id}
                  id={`produto-${produto.id}`}
                  className="scroll-mt-32 rounded-2xl border border-border bg-card p-5 shadow-2xs sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[210px_1fr]">
                    <ProductVisual produto={produto} posicao={idx + 1} />

                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        {entry.papelNoCenario} · {produto.marca}
                      </span>
                      <h3 className="font-heading mt-2 text-xl font-extrabold text-foreground sm:text-2xl">
                        {produto.nome}
                      </h3>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-positive-border bg-positive-soft p-3.5 text-sm leading-relaxed text-foreground/90">
                          <div className="text-xs font-bold text-positive">
                            Por que atende bem
                          </div>
                          <p className="mt-1">{entry.porQueAtende}</p>
                        </div>

                        <div className="rounded-xl border border-attention-border bg-attention-soft p-3.5 text-sm leading-relaxed text-foreground/90">
                          <div className="text-xs font-bold text-attention">
                            Quando NÃO serve
                          </div>
                          <p className="mt-1">{entry.quandoNaoServe}</p>
                        </div>
                      </div>

                      <dl className="mt-4 flex flex-wrap gap-3 rounded-xl bg-surface-subtle p-3 text-xs">
                        {produto.especificacoes.slice(0, 3).map((spec) => (
                          <div key={spec.chave} className="min-w-[120px]">
                            <dt className="text-[11px] text-muted-foreground">
                              {spec.chave}
                            </dt>
                            <dd className="font-bold text-foreground">
                              {spec.valor}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {ofertas.map((oferta, oIdx) => (
                          <AffiliateButton
                            key={oferta.lojaId}
                            oferta={oferta}
                            produtoId={produto.id}
                            produtoNome={produto.nome}
                            contexto={`para:${selecao.slug}`}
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

          <AdInArticle />

          <section className="mt-8 rounded-2xl border border-border bg-accent p-6 sm:p-7">
            <span className="inline-flex rounded-full bg-card px-3 py-1 text-xs font-bold text-primary">
              Antes de comprar
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold text-foreground">
              Checklist de ambiente e compatibilidade
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/90">
              {selecao.checklistAmbiente.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-card p-3.5 shadow-2xs"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground tabular-nums">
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
              <h2 className="font-heading text-xl font-extrabold text-foreground">
                Rankings e guias completos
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
