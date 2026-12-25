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

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
          <Scale className="size-3.5" aria-hidden="true" />
          Duelos diretos
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
          Comparativos A vs B
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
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
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-[#16A34A] hover:shadow-md"
            >
              <div>
                <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                  {cat?.nome ?? comp.categoriaSlug}
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F8FAFC] p-2.5 text-xs font-bold">
                  <span className="rounded-lg bg-[#EFF6FF] px-2 py-1 text-[#1D4ED8]">
                    {comp.opcaoANome}
                  </span>
                  <span className="text-slate-400">vs</span>
                  <span className="rounded-lg bg-[#F0FDF4] px-2 py-1 text-[#15803D]">
                    {comp.opcaoBNome}
                  </span>
                </div>
                <h2 className="font-heading mt-4 text-lg font-extrabold leading-snug text-[#1F2937] group-hover:text-[#15803D]">
                  <Link href={`/comparativos/${comp.slug}`}>{comp.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {comp.resumo}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <Link
                  href={`/comparativos/${comp.slug}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-[#15803D] hover:underline"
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
