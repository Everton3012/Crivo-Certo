import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, SlidersHorizontal } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { RankingCard } from "@/components/rankings/RankingCard"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getRankingsPorCategoria,
} from "@/lib/catalogo"
import {
  getDepartamentoAtivoBySlug,
  getDepartamentosAtivos,
  getProdutosEnriquecidos,
  getTiposProdutoPorDepartamento,
} from "@/lib/discovery"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getDepartamentosAtivos().map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const dept = getDepartamentoAtivoBySlug(slug)
  if (!dept) return { title: "Departamento não encontrado" }

  return {
    title: `${dept.nome}: Categorias, Tipos e Filtros`,
    description: dept.descricaoSeo,
    alternates: { canonical: `/departamentos/${dept.slug}` },
    openGraph: {
      title: `${dept.nome} | ${SITE_NAME}`,
      description: dept.descricaoSeo,
      type: "website",
      locale: "pt_BR",
    },
  }
}

export default async function DepartamentoDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const dept = getDepartamentoAtivoBySlug(slug)
  if (!dept) notFound()

  const tipos = getTiposProdutoPorDepartamento(dept.slug).filter(
    (t) => t.status === "ativo"
  )
  const rankingsDept = dept.categoriasSlugs.flatMap((cSlug) =>
    getRankingsPorCategoria(cSlug)
  )
  const produtosDept = getProdutosEnriquecidos().filter(
    (e) => e.departamento.slug === dept.slug
  )

  const path = `/departamentos/${dept.slug}`
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Departamentos", path: "/departamentos" },
    { name: dept.nome, path },
  ]

  return (
    <div className="mx-auto max-w-[1560px] px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-2xs md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
            Departamento · {produtosDept.length} modelos disponíveis
          </span>
          <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {dept.nome}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
            {dept.descricaoSeo}
          </p>
        </div>

        <Link
          href={`/explorar?departamento=${dept.slug}`}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filtrar {dept.nome}
        </Link>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-[176px_minmax(0,1fr)_176px] xl:items-start">
        <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
          <AdSidebar className="xl:block" />
        </aside>

        <div className="min-w-0">
          {/* TIPOS DE PRODUTO */}
          <section>
        <div>
          <span className="inline-flex rounded-full bg-positive-soft px-3 py-1 text-xs font-bold text-positive">
            Escolha por tipo e nível
          </span>
          <h2 className="font-heading mt-2 text-2xl font-extrabold text-foreground">
            Tipos de produto em {dept.nome}
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {tipos.map((tipo) => {
            const count = produtosDept.filter(
              (p) => p.tipoProduto.slug === tipo.slug
            ).length
            return (
              <div
                key={tipo.slug}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-xl font-extrabold text-foreground">
                      {tipo.nomePlural}
                    </h3>
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary tabular-nums">
                      {count} modelos
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {tipo.descricao}
                  </p>

                  <div className="mt-4 border-t border-border/70 pt-3.5">
                    <span className="text-xs font-bold text-muted-foreground">
                      Filtrar por nível nesta categoria:
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {tipo.escalaNiveis.map((n) => (
                        <Link
                          key={n.slug}
                          href={`/explorar?tipo=${tipo.slug}&nivel=${n.slug}`}
                          className="inline-flex min-h-[34px] items-center rounded-full border border-border bg-surface-subtle px-3 text-xs font-semibold text-foreground/90 transition-colors hover:border-primary hover:bg-accent hover:text-primary"
                        >
                          {n.rotulo}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-border/70 pt-3">
                    <span className="text-xs font-bold text-muted-foreground">
                      Atributos comparáveis:
                    </span>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {tipo.atributosDefinidos.map((a) => a.rotulo).join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <Link
                    href={`/explorar?tipo=${tipo.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Filtrar {tipo.nomePlural.toLowerCase()}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  {tipo.categoriaSlug && (
                    <Link
                      href={`/${tipo.categoriaSlug}`}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      Categoria{" "}
                      {getCategoriaBySlug(tipo.categoriaSlug)?.nome ??
                        tipo.categoriaSlug}{" "}
                      →
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <AdBanner slotKey="category_mid" />

      {/* RANKINGS PUBLICADOS */}
      {rankingsDept.length > 0 && (
        <section className="mt-10">
          <div className="flex items-end justify-between gap-2">
            <h2 className="font-heading text-2xl font-extrabold text-foreground">
              Rankings publicados em {dept.nome}
            </h2>
            <span className="rounded-full bg-surface-elevated px-3 py-1 text-xs font-semibold text-muted-foreground tabular-nums">
              {rankingsDept.length} selecionado
              {rankingsDept.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rankingsDept.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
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
