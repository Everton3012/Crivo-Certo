import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { getCategoriaBySlug } from "@/lib/catalogo"
import {
  getDepartamentosAtivos,
  getDepartamentosEmExpansao,
  getProdutosEnriquecidos,
  getTiposProdutoPorDepartamento,
} from "@/lib/discovery"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Departamentos e Arquitetura do Catálogo",
  description: `Navegue pelos departamentos ativos do ${SITE_NAME} e acompanhe a expansão estruturada da plataforma de descoberta de produtos no Brasil.`,
  alternates: { canonical: "/departamentos" },
}

export default function DepartamentosPage() {
  const ativos = getDepartamentosAtivos()
  const emExpansao = getDepartamentosEmExpansao()
  const enriquecidos = getProdutosEnriquecidos()

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Departamentos", path: "/departamentos" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-6 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="rubric text-[#A63429]">Taxonomia universal</span>
          <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
            Departamentos do Acervo
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#52504B]">
            Nossa arquitetura organiza o catálogo em departamentos, categorias,
            tipos de produto, níveis contextuais e atributos específicos. Apenas
            departamentos com produtos e curadoria verificados geram páginas
            publicadas — zero páginas vazias.
          </p>
        </div>

        <Link
          href="/explorar"
          className="font-mono-tech inline-flex min-h-[44px] shrink-0 items-center border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] hover:border-[#A63429] hover:bg-[#A63429]"
        >
          Abrir explorador com filtros →
        </Link>
      </header>

      {/* DEPARTAMENTOS ATIVOS COM CONTEÚDO VERIFICADO */}
      <section className="mt-10">
        <div className="flex items-end justify-between border-b border-[#D6D1C7] pb-3">
          <h2 className="font-editorial text-2xl font-medium text-[#111111]">
            Departamentos publicados ({ativos.length})
          </h2>
          <span className="font-mono-tech text-xs text-[#52504B] tabular-nums">
            {enriquecidos.length} produtos classificados
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {ativos.map((dept, idx) => {
            const tipos = getTiposProdutoPorDepartamento(dept.slug).filter(
              (t) => t.status === "ativo"
            )
            const totalProds = enriquecidos.filter(
              (e) => e.departamento.slug === dept.slug
            ).length

            return (
              <article
                key={dept.slug}
                className="flex flex-col justify-between border-t-2 border-[#111111] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-[#A63429] tabular-nums">
                      0{idx + 1} · ATIVO
                    </span>
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[#52504B] tabular-nums">
                      {totalProds} modelos · {tipos.length} tipos
                    </span>
                  </div>

                  <h3 className="font-editorial mt-3 text-3xl font-medium text-[#111111]">
                    <Link
                      href={`/departamentos/${dept.slug}`}
                      className="hover:text-[#A63429]"
                    >
                      {dept.nome}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                    {dept.descricaoCurta}
                  </p>

                  <div className="mt-5 border-t border-[#EDEAE2] pt-4">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                      Categorias e tipos ativos
                    </span>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {dept.categoriasSlugs.map((cSlug) => {
                        const cat = getCategoriaBySlug(cSlug)
                        return (
                          <li key={cSlug}>
                            <Link
                              href={`/${cSlug}`}
                              className="text-[#111111] hover:text-[#A63429] hover:underline underline-offset-4"
                            >
                              {cat?.nome ?? cSlug}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#D6D1C7] pt-4">
                  <Link
                    href={`/departamentos/${dept.slug}`}
                    className="font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] hover:text-[#A63429]"
                  >
                    Abrir departamento
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/explorar?departamento=${dept.slug}`}
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[#52504B] hover:text-[#111111]"
                  >
                    Filtrar ({totalProds})
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ROADMAP TRANSPARENTE DE EXPANSÃO (NÃO GERA PÁGINAS VAZIAS INDEXÁVEIS) */}
      <section className="mt-16 border-t-2 border-[#111111] bg-[#EDEAE2] p-6 sm:p-8">
        <div className="max-w-3xl">
          <span className="rubric text-[#A63429]">
            Arquitetura preparada para expansão ({emExpansao.length} departamentos)
          </span>
          <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
            Próximos departamentos modelados
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
            Estes departamentos já possuem taxonomia, níveis contextuais e
            esquemas de atributos prontos na plataforma, mas permanecem fora do
            índice público até receberem fichas técnicas oficiais revisadas —
            evitando páginas vazias.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {emExpansao.map((dept) => {
            const blueprints = getTiposProdutoPorDepartamento(dept.slug)
            return (
              <div
                key={dept.slug}
                className="border border-[#D6D1C7] bg-[#F7F5F0] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-xl font-medium text-[#111111]">
                    {dept.nome}
                  </span>
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.1em] text-[#52504B]">
                    Em expansão
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52504B]">
                  {dept.descricaoCurta}
                </p>
                <div className="font-mono-tech mt-3 border-t border-[#D6D1C7] pt-2 text-[10px] text-[#52504B]">
                  {dept.subcategoriasPlanejadas.slice(0, 4).join(" · ")}
                </div>
                {blueprints.length > 0 && (
                  <div className="font-mono-tech mt-1.5 text-[10px] font-medium text-[#A63429]">
                    Schema pronto:{" "}
                    {blueprints.map((b) => b.nomePlural).join(", ")}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
