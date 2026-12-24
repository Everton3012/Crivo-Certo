import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getAlternativasPublicadas,
  getCategoriaBySlug,
  getProdutoById,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Alternativas a Produtos Populares (Comparativo Delta)",
  description:
    "Encontre substitutos técnicos para modelos famosos e esgotados — vendo claramente o que cada alternativa iguala e o que muda na ficha oficial.",
  alternates: { canonical: "/alternativas" },
}

export default function AlternativasPage() {
  const itens = getAlternativasPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Alternativas", path: "/alternativas" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Substitutos técnicos</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Alternativas a Produtos Populares
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Quando um modelo famoso sobe de preço, fica sem estoque ou tem um
          detalhe que não serve para você, mostramos substitutos reais com delta
          técnico transparente.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {itens.map((item) => {
          const cat = getCategoriaBySlug(item.categoriaSlug)
          const refProd = getProdutoById(item.produtoReferenciaId)

          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between border-t-2 border-[#111111] pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rubric text-[#52504B]">
                    {cat?.nome ?? item.categoriaSlug}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#A63429] tabular-nums">
                    {item.alternativas.length} alternativas
                  </span>
                </div>

                {refProd && (
                  <div className="mt-3 border border-[#D6D1C7] bg-white px-3.5 py-2.5 text-xs">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                      Modelo de referência
                    </span>
                    <div className="font-editorial mt-0.5 text-lg font-medium text-[#111111]">
                      {refProd.nome}
                    </div>
                  </div>
                )}

                <h2 className="font-editorial mt-4 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/alternativas/${item.slug}`}>{item.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {item.resumo}
                </p>
              </div>

              <div className="mt-6 border-t border-[#D6D1C7] pt-3">
                <Link
                  href={`/alternativas/${item.slug}`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Ver tabela delta de substitutos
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
