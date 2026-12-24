import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Decisões objetivas</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Comparativos Diretos (A vs B)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Colocamos tecnologias e formatos concorrentes frente a frente com
          diferenças reais, limitações e cenários ideais de escolha.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {comparativos.map((comp) => {
          const cat = getCategoriaBySlug(comp.categoriaSlug)
          return (
            <article
              key={comp.slug}
              className="group flex flex-col justify-between border-t-2 border-[#111111] pt-5"
            >
              <div>
                <span className="rubric text-[#52504B]">
                  {cat?.nome ?? comp.categoriaSlug}
                </span>
                <div className="mt-3 border-y border-[#D6D1C7] bg-white px-3 py-2.5 font-mono-tech text-xs font-medium text-[#111111]">
                  <span>{comp.opcaoANome}</span>
                  <span className="mx-2 text-[#A63429]">×</span>
                  <span>{comp.opcaoBNome}</span>
                </div>
                <h2 className="font-editorial mt-4 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/comparativos/${comp.slug}`}>{comp.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {comp.resumo}
                </p>
              </div>
              <div className="mt-6 border-t border-[#D6D1C7] pt-3">
                <Link
                  href={`/comparativos/${comp.slug}`}
                  className="font-mono-tech inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Abrir comparação
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
