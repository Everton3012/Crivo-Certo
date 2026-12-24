import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Categorias
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Exibimos somente categorias que já possuem rankings, guias ou
          comparativos publicados — sem páginas vazias.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categorias.map((cat) => {
          const nRank = getRankingsPorCategoria(cat.slug).length
          const nGuia = getGuiasPorCategoria(cat.slug).length
          const nComp = getComparativosPorCategoria(cat.slug).length

          return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-teal-300 hover:shadow-md"
            >
              <div>
                <span className="flex size-11 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 group-hover:bg-teal-700 group-hover:text-white transition-colors">
                  <CategoryIcon name={cat.icone} className="size-5" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-teal-800">
                  {cat.nome}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {cat.descricaoCurta}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>
                  {nRank} ranking{nRank === 1 ? "" : "s"}
                  {nGuia > 0 ? ` · ${nGuia} guia${nGuia === 1 ? "" : "s"}` : ""}
                  {nComp > 0 ? ` · ${nComp} comparativo${nComp === 1 ? "" : "s"}` : ""}
                </span>
                <ArrowRight className="size-4 text-teal-700 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
