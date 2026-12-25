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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
          <BookOpen className="size-3.5" aria-hidden="true" />
          Leitura prática
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Guias de Compra
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Entenda de forma simples o que realmente importa nas especificações
          antes de comparar preços nas lojas.
        </p>
      </header>

      <div className="mt-8 space-y-4">
        {guias.map((guia) => {
          const cat = getCategoriaBySlug(guia.categoriaSlug)
          return (
            <article
              key={guia.slug}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary hover:shadow-md md:flex-row md:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-bold text-primary">
                    {cat?.nome ?? guia.categoriaSlug}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {guia.tempoLeituraMin} min de leitura
                  </span>
                </div>
                <h2 className="font-heading mt-2.5 text-xl font-extrabold leading-snug text-foreground group-hover:text-primary">
                  <Link href={`/guias/${guia.slug}`}>{guia.titulo}</Link>
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {guia.resumo}
                </p>
              </div>
              <Link
                href={`/guias/${guia.slug}`}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-accent px-4 text-xs font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
              >
                Ler guia
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          )
        })}
      </div>
    </div>
  )
}
