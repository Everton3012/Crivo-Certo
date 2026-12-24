import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getSelecoesEditoriaisPublicadas } from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Seleções Editoriais e Sazonais",
  description:
    "Vitrines editoriais organizadas por momento de vida e temporada — com data de validade e revisão declaradas, sem falsa urgência nem preços fictícios.",
  alternates: { canonical: "/selecoes" },
}

export default function SelecoesPage() {
  const selecoes = getSelecoesEditoriaisPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Seleções Editoriais", path: "/selecoes" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Edições temáticas</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
          Seleções Editoriais e Sazonais
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#52504B]">
          Kits práticos reunidos por objetivo — como volta às aulas e casa nova
          — com data de validade e próxima revisão transparentes.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {selecoes.map((sel) => (
          <article
            key={sel.slug}
            className="group flex flex-col justify-between border-t-2 border-[#111111] pt-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rubric text-[#A63429]">{sel.sazonalidade}</span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B] tabular-nums">
                  Válida até{" "}
                  {sel.validadeEditorial.split("-").reverse().join("/")}
                </span>
              </div>

              <h2 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                <Link href={`/selecoes/${sel.slug}`}>{sel.titulo}</Link>
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                {sel.resumo}
              </p>

              <ul className="mt-4 space-y-1 border-y border-[#D6D1C7] bg-white px-3.5 py-3 text-xs text-[#222220]">
                {sel.grupos.map((g) => (
                  <li key={g.id} className="font-medium">
                    {g.titulo}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-2">
              <Link
                href={`/selecoes/${sel.slug}`}
                className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]"
              >
                Explorar edição temática
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
