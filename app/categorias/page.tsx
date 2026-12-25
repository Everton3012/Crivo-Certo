import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, LayoutGrid } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getComparativosPorCategoria,
  getGuiasPorCategoria,
  getRankingsPorCategoria,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Categorias de Produtos",
  description: `Navegue pelas 23 categorias ativas do ${SITE_NAME}: Tecnologia, Casa e Cozinha, Móveis, Escritório, Beleza, Saúde, Esporte, Ferramentas, Automotivo, Pets, Bebês, Viagem e mais.`,
  alternates: { canonical: "/categorias" },
}

export default function CategoriasPage() {
  const categorias = getCategoriasAtivas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Categorias", path: "/categorias" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-2xs sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
            <LayoutGrid className="size-3.5" aria-hidden="true" />
            Categorias ativas
          </span>
          <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Categorias de Produtos
          </h1>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            Todas as categorias listadas aqui já contam com rankings, guias ou
            comparativos publicados — zero páginas vazias.
          </p>
        </div>

        <Link
          href="/departamentos"
          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-4 text-xs font-bold text-foreground hover:border-primary hover:text-primary"
        >
          Ver mapa de departamentos
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categorias.map((cat) => {
          const nRank = getRankingsPorCategoria(cat.slug).length
          const nGuia = getGuiasPorCategoria(cat.slug).length
          const nComp = getComparativosPorCategoria(cat.slug).length

          return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary hover:shadow-md"
            >
              <div>
                <h2 className="font-heading text-xl font-extrabold text-foreground group-hover:text-primary">
                  {cat.nome}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cat.descricaoCurta}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs font-semibold text-muted-foreground">
                <span>
                  {nRank} ranking{nRank === 1 ? "" : "s"}
                  {nGuia > 0 ? ` · ${nGuia} guia${nGuia === 1 ? "" : "s"}` : ""}
                  {nComp > 0 ? ` · ${nComp} comp.` : ""}
                </span>
                <ArrowRight
                  className="size-4 text-primary transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
