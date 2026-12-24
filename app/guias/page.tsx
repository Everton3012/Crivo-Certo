import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Ensaios práticos</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Guias de Compra
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Entenda o que realmente importa nas fichas técnicas antes de comparar
          ofertas nas lojas.
        </p>
      </header>

      <div className="mt-8 divide-y divide-[#D6D1C7] border-b border-[#D6D1C7]">
        {guias.map((guia, idx) => {
          const cat = getCategoriaBySlug(guia.categoriaSlug)
          return (
            <article
              key={guia.slug}
              className="group grid grid-cols-1 gap-4 py-7 md:grid-cols-[72px_1fr_auto] md:items-start"
            >
              <span className="font-editorial text-3xl leading-none text-[#8D877C] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="font-mono-tech flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
                  <span className="text-[#A63429]">
                    {cat?.nome ?? guia.categoriaSlug}
                  </span>
                  <span>·</span>
                  <span>{guia.tempoLeituraMin} min de leitura</span>
                </div>
                <h2 className="font-editorial mt-2 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429] sm:text-3xl">
                  <Link href={`/guias/${guia.slug}`}>{guia.titulo}</Link>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52504B]">
                  {guia.resumo}
                </p>
              </div>
              <Link
                href={`/guias/${guia.slug}`}
                className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 self-center text-xs uppercase tracking-[0.08em] text-[#111111] hover:text-[#A63429]"
              >
                Ler guia
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          )
        })}
      </div>
    </div>
  )
}
