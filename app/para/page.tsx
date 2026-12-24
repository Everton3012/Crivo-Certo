import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getSelecoesNecessidadePublicadas,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Produtos por Necessidade Real (Cenários de Uso)",
  description:
    "Curadorias organizadas pelo problema prático do seu ambiente — apartamentos pequenos, estudos e home office — com requisitos obrigatórios antes dos modelos.",
  alternates: { canonical: "/para" },
}

export default function PorNecessidadePage() {
  const selecoes = getSelecoesNecessidadePublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Necessidade", path: "/para" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Descoberta por cenário</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Produtos por Necessidade Real
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Em vez de começar por marcas, começamos pelas restrições físicas e de
          rotina do seu ambiente: o que é obrigatório e o que desqualifica um
          produto.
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rubric text-[#A63429]">{item.cenario}</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B]">
                    {cat?.nome ?? item.categoriaSlug} · {item.itens.length}{" "}
                    escolhas
                  </span>
                </div>
                <h2 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/para/${item.slug}`}>{item.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {item.resumo}
                </p>

                <div className="mt-4 border-l-2 border-[#111111] bg-[#EDEAE2]/70 px-3.5 py-2.5 text-xs text-[#222220]">
                  <strong className="font-mono-tech uppercase tracking-[0.06em] text-[#111111]">
                    Filtro obrigatório:
                  </strong>{" "}
                  {item.requisitosObrigatorios[0]}
                </div>
              </div>

              <div className="mt-6 border-t border-[#D6D1C7] pt-3">
                <Link
                  href={`/para/${item.slug}`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Ver requisitos e seleção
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
