import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getAnalisesPublicadas,
  getCategoriaBySlug,
  getProdutoById,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Análises Individuais Técnicas (Fichas Editoriais)",
  description:
    "Dossiês técnicos individuais baseados exclusivamente em especificações oficiais dos fabricantes — sem notas inventadas nem testes fictícios.",
  alternates: { canonical: "/analises" },
}

export default function AnalisesPage() {
  const analises = getAnalisesPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Análises Técnicas", path: "/analises" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Fichas editoriais</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Análises Individuais Técnicas
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Mergulho aprofundado em modelos específicos baseado{" "}
          <strong>exclusivamente nas especificações oficiais</strong> dos
          fabricantes — com pontos de atenção, para quem faz sentido e rivais
          diretos.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {analises.map((analise) => {
          const cat = getCategoriaBySlug(analise.categoriaSlug)
          const produto = getProdutoById(analise.produtoId)

          return (
            <article
              key={analise.slug}
              className="group flex flex-col justify-between border-t-2 border-[#111111] pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rubric text-[#52504B]">
                    {cat?.nome ?? analise.categoriaSlug}
                  </span>
                  {produto && (
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#A63429]">
                      {produto.marca} · {produto.modelo}
                    </span>
                  )}
                </div>

                <h2 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                  <Link href={`/analises/${analise.slug}`}>
                    {analise.titulo}
                  </Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {analise.resumo}
                </p>

                {produto && (
                  <div className="font-mono-tech mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-[#D6D1C7] bg-white px-3 py-2 text-[11px] text-[#52504B]">
                    {produto.destaquesCurtos.map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/analises/${analise.slug}`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
                >
                  Abrir dossiê técnico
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
