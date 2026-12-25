import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Wallet } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getSelecoesOrcamentoPublicadas,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Produtos por Orçamento e Faixas de Investimento",
  description:
    "Entenda o que realmente muda entre modelos econômicos, intermediários e avançados — sem preços inventados, com foco em custo-benefício real.",
  alternates: { canonical: "/orcamento" },
}

export default function PorOrcamentoPage() {
  const selecoes = getSelecoesOrcamentoPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Orçamento", path: "/orcamento" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
          <Wallet className="size-3.5" aria-hidden="true" />
          Faixas de escolha
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
          Escolha por Orçamento e Patamar
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
          Como os preços mudam toda semana nas lojas, organizamos cada categoria
          em degraus claros — <strong>Econômico → Intermediário → Avançado</strong>{" "}
          — mostrando o que realmente vale investir a mais.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {selecoes.map((item) => {
          const cat = getCategoriaBySlug(item.categoriaSlug)
          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-[#16A34A] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                    {cat?.nome ?? item.categoriaSlug}
                  </span>
                  <span className="inline-flex rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D] tabular-nums">
                    {item.patamares.length} faixas
                  </span>
                </div>

                <h2 className="font-heading mt-3 text-xl font-extrabold leading-snug text-[#1F2937] group-hover:text-[#15803D]">
                  <Link href={`/orcamento/${item.slug}`}>{item.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.resumo}
                </p>

                <ol className="mt-4 space-y-2 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs">
                  {item.patamares.map((p, idx) => (
                    <li key={p.nivel} className="flex items-baseline gap-2">
                      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[10px] font-extrabold text-[#1D4ED8] tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-[#1F2937]">
                        {p.rotulo}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/orcamento/${item.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#15803D] hover:underline"
                >
                  Comparar faixas de investimento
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
