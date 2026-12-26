import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, Clock } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getCategoriaBySlug, getGuiasPublicados } from "@/lib/catalogo"
import { TEMAS_EDITORIAIS } from "@/lib/editorial-themes"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Guias de Compra por Tema",
  description:
    "Guias práticos e educativos organizados por tema para ajudar você a escolher produtos de tecnologia, casa, games, ferramentas, esporte, saúde, pets e família.",
  alternates: { canonical: "/guias" },
}

export default function GuiasPage() {
  const guias = getGuiasPublicados()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Guias de Compra", path: "/guias" },
  ]

  const grupos = TEMAS_EDITORIAIS.map((tema) => ({
    tema,
    itens: guias.filter((g) => tema.categoriasSlugs.includes(g.categoriaSlug)),
  })).filter((g) => g.itens.length > 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
          <BookOpen className="size-3.5" aria-hidden="true" />
          {guias.length} guias em {grupos.length} temas
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Guias de Compra
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Entenda de forma direta o que realmente importa nas fichas técnicas
          antes de comparar modelos e ofertas nas lojas parceiras.
        </p>

        <nav
          aria-label="Atalhos por tema editorial"
          className="mt-5 flex flex-wrap gap-2"
        >
          {grupos.map(({ tema, itens }) => (
            <a
              key={tema.slug}
              href={`#${tema.slug}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span>{tema.nome}</span>
              <span className="rounded-full bg-accent px-1.5 py-0.5 text-[11px] font-bold text-primary">
                {itens.length}
              </span>
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-10 space-y-12">
        {grupos.map(({ tema, itens }) => (
          <section
            key={tema.slug}
            id={tema.slug}
            aria-labelledby={`heading-${tema.slug}`}
            className="scroll-mt-24"
          >
            <div className="mb-5 border-b border-border pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id={`heading-${tema.slug}`}
                  className="font-heading text-2xl font-extrabold tracking-tight text-foreground"
                >
                  {tema.nome}
                </h2>
                <span className="text-xs font-semibold text-muted-foreground">
                  {itens.length} {itens.length === 1 ? "guia" : "guias"}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {tema.descricao}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {itens.map((guia) => {
                const cat = getCategoriaBySlug(guia.categoriaSlug)
                return (
                  <article
                    key={guia.slug}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-2xs transition-all hover:border-primary hover:shadow-md"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-bold text-primary">
                          {cat?.nome ?? guia.categoriaSlug}
                        </span>
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {guia.tempoLeituraMin} min
                        </span>
                      </div>
                      <h3 className="font-heading mt-2.5 text-lg font-extrabold leading-snug text-foreground group-hover:text-primary">
                        <Link href={`/guias/${guia.slug}`}>{guia.titulo}</Link>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {guia.resumo}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-border/60">
                      <Link
                        href={`/guias/${guia.slug}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-primary transition-colors group-hover:underline"
                      >
                        Ler guia
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
