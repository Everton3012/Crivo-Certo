import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Clock, SlidersHorizontal } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getCategoriaBySlug } from "@/lib/catalogo"
import {
  getDepartamentosAtivos,
  getDepartamentosEmExpansao,
  getProdutosEnriquecidos,
  getTiposProdutoPorDepartamento,
} from "@/lib/discovery"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Departamentos e Mapa do Catálogo",
  description: `Navegue pelos 18 departamentos ativos do ${SITE_NAME}, cobrindo Tecnologia, Casa, Móveis, Escritório, Beleza, Saúde, Esporte, Ferramentas, Automotivo, Pets, Bebês, Viagem e mais.`,
  alternates: { canonical: "/departamentos" },
}

export default function DepartamentosPage() {
  const ativos = getDepartamentosAtivos()
  const emExpansao = getDepartamentosEmExpansao()
  const enriquecidos = getProdutosEnriquecidos()

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Departamentos", path: "/departamentos" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-2xs md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-positive-soft px-3 py-1 text-xs font-bold text-positive">
            {ativos.length} de {ativos.length + emExpansao.length} departamentos ativos
          </span>
          <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Departamentos do {SITE_NAME}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
            Organizamos o catálogo em grandes departamentos, categorias, tipos de
            produto e filtros específicos. Todos os departamentos publicados
            contam com produtos reais e fichas conferidas — zero páginas vazias.
          </p>
        </div>

        <Link
          href="/explorar"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Abrir filtros inteligentes
        </Link>
      </header>

      {/* DEPARTAMENTOS ATIVOS */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-heading flex items-center gap-2 text-2xl font-extrabold text-foreground">
            <CheckCircle2 className="size-5 text-positive" aria-hidden="true" />
            Departamentos ativos ({ativos.length})
          </h2>
          <span className="rounded-full bg-positive-soft px-3 py-1 text-xs font-bold text-positive tabular-nums">
            {enriquecidos.length} produtos disponíveis agora
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {ativos.map((dept) => {
            const tipos = getTiposProdutoPorDepartamento(dept.slug).filter(
              (t) => t.status === "ativo"
            )
            const totalProds = enriquecidos.filter(
              (e) => e.departamento.slug === dept.slug
            ).length

            return (
              <article
                key={dept.slug}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-positive-soft px-2.5 py-0.5 text-[11px] font-bold text-positive">
                      Publicado
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                      {totalProds} modelos · {tipos.length} tipos
                    </span>
                  </div>

                  <h3 className="font-heading mt-3 text-xl font-extrabold text-foreground">
                    <Link
                      href={`/departamentos/${dept.slug}`}
                      className="hover:text-primary"
                    >
                      {dept.nome}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {dept.descricaoCurta}
                  </p>

                  <div className="mt-4 border-t border-border/70 pt-3.5">
                    <span className="text-xs font-bold text-muted-foreground">
                      Categorias publicadas:
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {dept.categoriasSlugs.map((cSlug) => {
                        const cat = getCategoriaBySlug(cSlug)
                        return (
                          <Link
                            key={cSlug}
                            href={`/${cSlug}`}
                            className="inline-flex min-h-[32px] items-center rounded-full border border-border bg-surface-subtle px-3 text-xs font-semibold text-foreground/90 hover:border-primary hover:text-primary"
                          >
                            {cat?.nome ?? cSlug}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
                  <Link
                    href={`/departamentos/${dept.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Abrir departamento
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/explorar?departamento=${dept.slug}`}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Filtrar ({totalProds})
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* EXPANSÃO PROGRAMADA (SOMENTE QUANDO HOUVER DEPARTAMENTOS EM EXPANSÃO) */}
      {emExpansao.length > 0 && (
        <section className="mt-14 rounded-3xl border border-border bg-card p-6 shadow-2xs sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-xs font-bold text-warning">
              <Clock className="size-3.5" aria-hidden="true" />
              Prontos para expansão ({emExpansao.length} departamentos)
            </span>
            <h2 className="font-heading mt-2.5 text-2xl font-extrabold text-foreground">
              Próximos departamentos no mapa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Todos estes departamentos já têm estrutura de subcategorias, níveis
              contextuais e atributos configurados na plataforma. Eles só entram no
              índice público quando recebem produtos reais verificados.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {emExpansao.map((dept) => {
              const blueprints = getTiposProdutoPorDepartamento(dept.slug)
              return (
                <div
                  key={dept.slug}
                  className="rounded-2xl border border-border bg-surface-subtle p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-heading text-base font-bold text-foreground">
                      {dept.nome}
                    </span>
                    <span className="shrink-0 rounded-full bg-card px-2 py-0.5 text-[10px] font-bold text-muted-foreground ring-1 ring-border">
                      Em breve
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {dept.descricaoCurta}
                  </p>
                  <div className="mt-3 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
                    {dept.subcategoriasPlanejadas.slice(0, 4).join(" · ")}
                  </div>
                  {blueprints.length > 0 && (
                    <div className="mt-2 inline-flex rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-primary">
                      Filtros prontos:{" "}
                      {blueprints.map((b) => b.nomePlural).join(", ")}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
