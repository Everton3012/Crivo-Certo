import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getComparativosPorCategoria,
  getGuiasPorCategoria,
  getRankingsPorCategoria,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Categorias de Produtos",
  description: `Navegue pelas categorias ativas do ${SITE_NAME}: Casa e Cozinha, Celulares, Informática, Tecnologia e Áudio, Eletrodomésticos e Periféricos Gamer.`,
  alternates: { canonical: "/categorias" },
}

export default function CategoriasPage() {
  const categorias = getCategoriasAtivas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Categorias", path: "/categorias" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Diretório temático</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Categorias
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Publicamos somente categorias com rankings, guias ou comparativos
          verificados — zero páginas vazias.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 divide-y divide-[#D6D1C7] border-b border-[#D6D1C7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
        {categorias.map((cat, idx) => {
          const nRank = getRankingsPorCategoria(cat.slug).length
          const nGuia = getGuiasPorCategoria(cat.slug).length
          const nComp = getComparativosPorCategoria(cat.slug).length

          return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className={`group flex flex-col justify-between py-6 transition-colors hover:bg-white sm:p-6 ${
                idx % 2 === 1 ? "sm:border-l sm:border-[#D6D1C7]" : ""
              } ${
                idx % 3 !== 0
                  ? "lg:border-l lg:border-[#D6D1C7]"
                  : "lg:border-l-0"
              } ${
                idx >= 2 ? "sm:border-t sm:border-[#D6D1C7]" : ""
              } ${
                idx >= 3 ? "lg:border-t lg:border-[#D6D1C7]" : "lg:border-t-0"
              }`}
            >
              <div>
                <span className="font-mono-tech text-xs text-[#A63429] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-editorial mt-2 text-2xl font-medium text-[#111111] group-hover:text-[#A63429]">
                  {cat.nome}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                  {cat.descricaoCurta}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#EDEAE2] pt-3 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[#52504B]">
                <span>
                  {nRank} ranking{nRank === 1 ? "" : "s"}
                  {nGuia > 0 ? ` · ${nGuia} guia${nGuia === 1 ? "" : "s"}` : ""}
                  {nComp > 0 ? ` · ${nComp} comp.` : ""}
                </span>
                <ArrowUpRight
                  className="size-3.5 text-[#111111] group-hover:text-[#A63429]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
