import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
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
    "Curadorias organizadas pelo problema prático do seu dia a dia — apartamentos pequenos, estudos, home office e escolhas rápidas Top 3.",
  alternates: { canonical: "/para" },
}

export default function PorNecessidadePage() {
  const selecoes = getSelecoesNecessidadePublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Por Necessidade", path: "/para" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-attention-soft px-3 py-1 text-xs font-bold text-attention">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Descoberta por necessidade
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Produtos por Necessidade Real
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Comece pelo que você quer resolver em casa, nos estudos ou no trabalho:
          mostramos o que é indispensável, o que evitar e os modelos ideais.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {selecoes.map((item) => {
          const cat = getCategoriaBySlug(item.categoriaSlug)
          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-attention-soft px-2.5 py-0.5 text-[11px] font-bold text-attention">
                    {item.cenario}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {cat?.nome ?? item.categoriaSlug} · {item.itens.length}{" "}
                    escolhas
                  </span>
                </div>
                <h2 className="font-heading mt-3 text-xl font-extrabold leading-snug text-foreground group-hover:text-primary">
                  <Link href={`/para/${item.slug}`}>{item.titulo}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.resumo}
                </p>

                <div className="mt-4 rounded-xl border border-border bg-accent p-3.5 text-xs text-foreground/90">
                  <strong className="font-bold text-primary">
                    Critério principal:
                  </strong>{" "}
                  {item.requisitosObrigatorios[0]}
                </div>
              </div>

              <div className="mt-5 border-t border-border/70 pt-3.5">
                <Link
                  href={`/para/${item.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  Ver requisitos e seleção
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
