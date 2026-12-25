import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Scale } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getCategoriaBySlug, getComparativosPublicados } from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Comparativos de Produtos",
  description:
    "Comparativos diretos lado a lado para ajudar na decisão de compra: air fryer digital vs. analógica, fone TWS vs. over-ear e teclado mecânico vs. membrana.",
  alternates: { canonical: "/comparativos" },
}

export default function ComparativosPage() {
  const comparativos = getComparativosPublicados()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Comparativos", path: "/comparativos" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-positive-soft px-3 py-1 text-xs font-bold text-positive">
          <Scale className="size-3.5" aria-hidden="true" />
          Duelos diretos
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Comparativos A vs B
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Colocamos formatos e opções concorrentes lado a lado com diferenças
          claras, pontos fortes e quando vale escolher cada um.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {comparativos.map((comp) => {
          const cat = getCategoriaBySlug(comp.categoriaSlug)
          return (
            <article
              key={comp.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/70"
            >
              <div>
                <span className="inline-flex rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground">
                  {cat?.nome ?? comp.categoriaSlug}
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-subtle p-2.5 text-xs font-bold">
                  <span className="rounded-lg bg-accent px-2 py-1 text-primary">
                    {comp.opcaoANome}
                  </span>
                  <span className="text-muted-foreground">vs</span>
                  <span className="rounded-lg bg-positive-soft px-2 py-1 text-positive">
                    {comp.opcaoBNome}
                  </span>
                </div>
                <h2 className="font-heading mt-4 text-lg font-extrabold leading-snug text-foreground group-hover:text-positive">
                  <Link href={`/comparativos/${comp.slug}`}>{comp.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {comp.resumo}
                </p>
              </div>
              <div className="mt-5 border-t border-border/70 pt-3.5">
                <Link
                  href={`/comparativos/${comp.slug}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-positive hover:underline"
                >
                  Abrir comparação
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
