import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Scale } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getComparacoesMultiplasPublicadas,
  getProdutoById,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Comparações Múltiplas (3 a 5 Modelos Lado a Lado)",
  description:
    "Compare 3 a 5 modelos lado a lado com filtro de diferenças e barras proporcionais baseadas exclusivamente em fichas oficiais.",
  alternates: { canonical: "/comparar" },
}

export default function ComparacoesMultiplasPage() {
  const itens = getComparacoesMultiplasPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Comparar Modelos", path: "/comparar" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
          <Scale className="size-3.5" aria-hidden="true" />
          Comparador múltiplo
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
          Comparações Múltiplas Lado a Lado
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
          Já tem alguns finalistas em mente? Coloque 3 a 5 modelos lado a lado e
          veja apenas as diferenças reais das fichas oficiais.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {itens.map((comp) => {
          const cat = getCategoriaBySlug(comp.categoriaSlug)
          const modelos = comp.produtoIds
            .map((id) => getProdutoById(id))
            .filter((p) => p !== undefined)

          return (
            <article
              key={comp.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-[#16A34A] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                    {cat?.nome ?? comp.categoriaSlug}
                  </span>
                  <span className="inline-flex rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D] tabular-nums">
                    {modelos.length} modelos na matriz
                  </span>
                </div>

                <h2 className="font-heading mt-3 text-xl font-extrabold leading-snug text-[#1F2937] group-hover:text-[#15803D]">
                  <Link href={`/comparar/${comp.slug}`}>{comp.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {comp.resumo}
                </p>

                <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5">
                  {modelos.map((m, idx) => (
                    <li
                      key={m.id}
                      className="flex items-center justify-between gap-2 py-2.5 text-xs"
                    >
                      <span className="font-bold text-[#1F2937]">
                        <span className="mr-2 inline-flex rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1D4ED8] tabular-nums">
                          #{idx + 1}
                        </span>
                        {m.nome}
                      </span>
                      <span className="shrink-0 text-[11px] text-slate-500">
                        {m.destaquesCurtos[0]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/comparar/${comp.slug}`}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 text-xs font-bold text-white transition-colors hover:bg-[#15803D]"
                >
                  Abrir matriz comparativa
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
