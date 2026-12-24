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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Comparativos Diretos
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Colocamos tecnologias e formatos concorrentes lado a lado com vantagens
          reais, limitações e cenários ideais de uso.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {comparativos.map((comp) => {
          const cat = getCategoriaBySlug(comp.categoriaSlug)
          return (
            <article
              key={comp.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-teal-300 hover:shadow-md"
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                  <Scale className="size-3.5" aria-hidden="true" />
                  {cat?.nome ?? comp.categoriaSlug}
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900 group-hover:text-teal-800">
                  <Link href={`/comparativos/${comp.slug}`}>{comp.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {comp.resumo}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3">
                <Link
                  href={`/comparativos/${comp.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800"
                >
                  Ver comparativo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
