import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, Clock } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getCategoriaBySlug, getGuiasPublicados } from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Guias de Compra",
  description:
    "Guias educativos práticos para escolher air fryer, celular custo-benefício, notebook para estudar, fone Bluetooth e aspirador robô no Brasil.",
  alternates: { canonical: "/guias" },
}

export default function GuiasPage() {
  const guias = getGuiasPublicados()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Guias de Compra", path: "/guias" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Guias de Compra
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Aprenda a interpretar fichas técnicas e escolher o modelo certo para a
          sua rotina antes de comparar ofertas nas lojas.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {guias.map((guia) => {
          const cat = getCategoriaBySlug(guia.categoriaSlug)
          return (
            <article
              key={guia.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-teal-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-800">
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    {cat?.nome ?? guia.categoriaSlug}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {guia.tempoLeituraMin} min de leitura
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-slate-900 group-hover:text-teal-800">
                  <Link href={`/guias/${guia.slug}`}>{guia.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {guia.resumo}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3">
                <Link
                  href={`/guias/${guia.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800"
                >
                  Ler guia completo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
