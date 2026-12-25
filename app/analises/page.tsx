import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, FileCheck2 } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getAnalisesPublicadas,
  getCategoriaBySlug,
  getProdutoById,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Análises Individuais Técnicas (Fichas Verificadas)",
  description:
    "Análises individuais completas baseadas exclusivamente em especificações oficiais dos fabricantes — sem notas inventadas nem testes fictícios.",
  alternates: { canonical: "/analises" },
}

export default function AnalisesPage() {
  const analises = getAnalisesPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Análises Técnicas", path: "/analises" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
          <FileCheck2 className="size-3.5" aria-hidden="true" />
          Fichas completas
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
          Análises Individuais de Produtos
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
          Raio-X completo de modelos populares com base{" "}
          <strong>exclusivamente nas fichas oficiais</strong> — mostrando para
          quem faz sentido, pontos de atenção e rivais diretos.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {analises.map((analise) => {
          const cat = getCategoriaBySlug(analise.categoriaSlug)
          const produto = getProdutoById(analise.produtoId)

          return (
            <article
              key={analise.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                    {cat?.nome ?? analise.categoriaSlug}
                  </span>
                  {produto && (
                    <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                      {produto.marca} · {produto.modelo}
                    </span>
                  )}
                </div>

                <h2 className="font-heading mt-3 text-xl font-extrabold leading-snug text-[#1F2937] group-hover:text-[#2563EB]">
                  <Link href={`/analises/${analise.slug}`}>
                    {analise.titulo}
                  </Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {analise.resumo}
                </p>

                {produto && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {produto.destaquesCurtos.map((d) => (
                      <span
                        key={d}
                        className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <Link
                  href={`/analises/${analise.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
                >
                  Ler análise completa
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
