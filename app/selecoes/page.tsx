import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Gift } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getSelecoesEditoriaisPublicadas } from "@/lib/catalogo"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"

export const metadata: Metadata = {
  title: "Seleções, Kits e Ideias de Presentes",
  description:
    "Kits práticos organizados por momento — volta às aulas, casa nova e ideias de presentes úteis — com revisão programada e zero preços inventados.",
  alternates: { canonical: "/selecoes" },
}

export default function SelecoesPage() {
  const selecoes = getSelecoesEditoriaisPublicadas()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Kits e Seleções", path: "/selecoes" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1EE] px-3 py-1 text-xs font-bold text-[#C2410C]">
          <Gift className="size-3.5" aria-hidden="true" />
          Kits, presentes e datas
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
          Seleções Temáticas e Ideias de Presentes
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
          Kits práticos reunidos por objetivo — como volta às aulas, casa nova e
          presentes úteis — sempre com revisão periódica transparente.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {selecoes.map((sel) => (
          <article
            key={sel.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-[#F97360] hover:shadow-md"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-[#FFF1EE] px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]">
                  {sel.sazonalidade}
                </span>
                <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                  Até {sel.validadeEditorial.split("-").reverse().join("/")}
                </span>
              </div>

              <h2 className="font-heading mt-3 text-xl font-extrabold leading-snug text-[#1F2937] group-hover:text-[#C2410C]">
                <Link href={`/selecoes/${sel.slug}`}>{sel.titulo}</Link>
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {sel.resumo}
              </p>

              <ul className="mt-4 space-y-1.5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs text-slate-700">
                {sel.grupos.map((g) => (
                  <li key={g.id} className="font-semibold">
                    {g.titulo}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-2">
              <Link
                href={`/selecoes/${sel.slug}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline"
              >
                Abrir seleção completa
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
