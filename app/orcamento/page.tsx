import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getSelecoesOrcamentoPublicadas,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Produtos por Orçamento e Patamares Técnicos",
  description:
    "Entenda exatamente o que muda entre modelos de entrada, intermediários e avançados — sem preços inventados, com foco em custo-benefício real.",
  alternates: { canonical: "/orcamento" },
}

export default function PorOrcamentoPage() {
  const selecoes = getSelecoesOrcamentoPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Orçamento", path: "/orcamento" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Escada de patamares</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Escolha por Patamar de Investimento
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Como valores variam diariamente nas lojas, separamos cada categoria em
          degraus claros — <strong>Entrada → Intermediário → Avançado</strong> —
          explicando exatamente o que você ganha (e do que abre mão) em cada
          faixa.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {selecoes.map((item) => {
          const cat = getCategoriaBySlug(item.categoriaSlug)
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
                    {item.patamares.length} patamares
                  </span>
                </div>

                <h2 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/orcamento/${item.slug}`}>{item.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {item.resumo}
                </p>

                <ol className="mt-4 space-y-1.5 border-y border-[#D6D1C7] bg-white px-3.5 py-3 text-xs">
                  {item.patamares.map((p, idx) => (
                    <li key={p.nivel} className="flex items-baseline gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold text-[#A63429] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="font-medium text-[#111111]">
                        {p.rotulo}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/orcamento/${item.slug}`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Comparar patamares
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
