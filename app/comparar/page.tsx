import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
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
    "Matrizes técnicas transpostas com 3 a 5 finalistas lado a lado, filtro de diferenças e escalas proporcionais baseadas exclusivamente em fichas oficiais.",
  alternates: { canonical: "/comparar" },
}

export default function ComparacoesMultiplasPage() {
  const itens = getComparacoesMultiplasPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Comparar Modelos", path: "/comparar" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Matrizes de finalistas</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Comparações Múltiplas Lado a Lado
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Já reduziu sua lista a poucos candidatos? Compare 3 a 5 modelos reais
          na mesma régua de especificações oficiais com filtro de diferenças.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {itens.map((comp) => {
          const cat = getCategoriaBySlug(comp.categoriaSlug)
          const modelos = comp.produtoIds
            .map((id) => getProdutoById(id))
            .filter((p) => p !== undefined)

          return (
            <article
              key={comp.slug}
              className="group flex flex-col justify-between border-t-2 border-[#111111] pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rubric text-[#52504B]">
                    {cat?.nome ?? comp.categoriaSlug}
                  </span>
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[#A63429] tabular-nums">
                    {modelos.length} modelos na matriz
                  </span>
                </div>

                <h2 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/comparar/${comp.slug}`}>{comp.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {comp.resumo}
                </p>

                <ul className="mt-4 divide-y divide-[#EDEAE2] border-y border-[#D6D1C7] bg-white px-3">
                  {modelos.map((m, idx) => (
                    <li
                      key={m.id}
                      className="flex items-center justify-between gap-2 py-2 text-xs"
                    >
                      <span className="font-medium text-[#111111]">
                        <span className="font-mono-tech mr-2 text-[10px] text-[#A63429] tabular-nums">
                          0{idx + 1}
                        </span>
                        {m.nome}
                      </span>
                      <span className="font-mono-tech shrink-0 text-[10px] text-[#52504B]">
                        {m.destaquesCurtos[0]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/comparar/${comp.slug}`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Abrir matriz comparativa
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
