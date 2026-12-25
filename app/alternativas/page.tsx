import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, RefreshCw } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getAlternativasPublicadas,
  getCategoriaBySlug,
  getProdutoById,
} from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Alternativas a Produtos Populares",
  description:
    "Encontre substitutos reais para modelos famosos — vendo claramente o que cada alternativa mantém e o que muda na ficha oficial.",
  alternates: { canonical: "/alternativas" },
}

export default function AlternativasPage() {
  const itens = getAlternativasPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Alternativas", path: "/alternativas" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-xs font-bold text-warning">
          <RefreshCw className="size-3.5" aria-hidden="true" />
          Opções equivalentes
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Alternativas a Produtos Populares
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Quando um modelo famoso está caro, sem estoque ou não encaixa no seu
          uso, mostramos substitutos reais destacando o que iguala e o que muda.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {itens.map((item) => {
          const cat = getCategoriaBySlug(item.categoriaSlug)
          const refProd = getProdutoById(item.produtoReferenciaId)

          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground">
                    {cat?.nome ?? item.categoriaSlug}
                  </span>
                  <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-primary tabular-nums">
                    {item.alternativas.length} alternativas
                  </span>
                </div>

                {refProd && (
                  <div className="mt-3 rounded-xl border border-border/70 bg-surface-subtle px-3.5 py-2.5 text-xs">
                    <span className="font-semibold text-muted-foreground">
                      Modelo de referência:
                    </span>
                    <div className="font-heading mt-0.5 text-base font-bold text-foreground">
                      {refProd.nome}
                    </div>
                  </div>
                )}

                <h2 className="font-heading mt-4 text-xl font-extrabold leading-snug text-foreground group-hover:text-primary">
                  <Link href={`/alternativas/${item.slug}`}>{item.titulo}</Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.resumo}
                </p>
              </div>

              <div className="mt-5 border-t border-border/70 pt-3.5">
                <Link
                  href={`/alternativas/${item.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  Comparar alternativas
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
