import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react"
import { SearchForm } from "@/components/search/SearchForm"
import { RankingCard } from "@/components/rankings/RankingCard"
import { buscarNoPortal, getRankingsDestaqueHome } from "@/lib/catalogo"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Buscar Produtos, Rankings e Guias",
  description: `Pesquise no catálogo do ${SITE_NAME} por produto, marca, categoria, ranking ou guia de compra.`,
  robots: {
    index: false,
    follow: true,
  },
}

const POPULAR_QUERIES = [
  "air fryer",
  "celular 5g",
  "notebook",
  "fone bluetooth",
  "aspirador robo",
  "cafeteira",
  "mouse fps",
  "teclado mecanico",
]

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const termo = typeof q === "string" ? q : ""
  const resultado = buscarNoPortal(termo)
  const sugestoes = getRankingsDestaqueHome().slice(0, 3)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
          <Search className="size-3.5" aria-hidden="true" />
          Busca completa
        </span>
        <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937]">
          Buscar no {SITE_NAME}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Encontre produtos, rankings, comparativos, guias de compra e seleções
          por necessidade.
        </p>

        <div className="mt-5 max-w-2xl">
          <SearchForm defaultValue={resultado.termo} size="lg" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">
            Sugestões:
          </span>
          {POPULAR_QUERIES.map((term) => (
            <Link
              key={term}
              href={`/buscar?q=${encodeURIComponent(term)}`}
              className="inline-flex min-h-[32px] items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
            >
              {term}
            </Link>
          ))}
        </div>
      </header>

      {!resultado.termo ? (
        <section className="mt-10">
          <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
            Rankings recomendados para começar
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {sugestoes.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      ) : resultado.total === 0 ? (
        <div className="mt-8 space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xs">
            <h2 className="font-heading text-2xl font-bold text-[#1F2937]">
              Nenhum resultado para &ldquo;{resultado.termo}&rdquo;
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
              Tente palavras mais curtas (como &ldquo;air fryer&rdquo;,
              &ldquo;celular&rdquo;, &ldquo;notebook&rdquo; ou &ldquo;fone&rdquo;)
              ou explore todos os produtos com filtros inteligentes.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/explorar"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                Explorar catálogo com filtros
              </Link>
              <Link
                href="/rankings"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 text-sm font-semibold text-[#1F2937] hover:border-[#2563EB]"
              >
                Ver todos os rankings
              </Link>
            </div>
          </div>

          <section>
            <h3 className="font-heading text-lg font-bold text-[#1F2937]">
              Você também pode gostar
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {sugestoes.map((ranking) => (
                <RankingCard key={ranking.id} ranking={ranking} />
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          <p className="text-sm font-semibold text-slate-600">
            Encontramos{" "}
            <strong className="text-[#1F2937]">
              {resultado.total} resultado{resultado.total === 1 ? "" : "s"}
            </strong>{" "}
            para &ldquo;{resultado.termo}&rdquo;
          </p>

          {resultado.rankings.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Rankings ({resultado.rankings.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {resultado.rankings.map((ranking) => (
                  <RankingCard key={ranking.id} ranking={ranking} />
                ))}
              </div>
            </section>
          )}

          {resultado.produtos.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Produtos ({resultado.produtos.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {resultado.produtos.map(({ produto, ranking }) => (
                  <article
                    key={produto.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                      {produto.marca}
                    </span>
                    <h3 className="font-heading mt-2 text-lg font-bold text-[#1F2937]">
                      {produto.nome}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                      {produto.resumo}
                    </p>
                    {ranking && (
                      <Link
                        href={`/${ranking.categoriaSlug}/${ranking.slug}#produto-${produto.id}`}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                      >
                        Ver no ranking: {ranking.titulo}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {resultado.guias.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Guias de compra ({resultado.guias.length})
              </h2>
              <div className="mt-4 space-y-3">
                {resultado.guias.map((guia) => (
                  <Link
                    key={guia.slug}
                    href={`/guias/${guia.slug}`}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-[#2563EB]"
                  >
                    <div className="font-heading text-base font-bold text-[#1F2937] hover:text-[#2563EB]">
                      {guia.titulo}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{guia.resumo}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {resultado.comparativos.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Comparativos ({resultado.comparativos.length})
              </h2>
              <div className="mt-4 space-y-3">
                {resultado.comparativos.map((comp) => (
                  <Link
                    key={comp.slug}
                    href={`/comparativos/${comp.slug}`}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-[#16A34A]"
                  >
                    <div className="font-heading text-base font-bold text-[#1F2937]">
                      {comp.titulo}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{comp.resumo}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {resultado.experiencias.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2937]">
                Análises, alternativas e seleções ({resultado.experiencias.length})
              </h2>
              <div className="mt-4 space-y-3">
                {resultado.experiencias.map((exp) => (
                  <Link
                    key={exp.href}
                    href={exp.href}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-[#2563EB]"
                  >
                    <span className="inline-flex rounded-full bg-[#FFF1EE] px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]">
                      {exp.formato}
                    </span>
                    <div className="font-heading mt-1.5 text-base font-bold text-[#1F2937]">
                      {exp.titulo}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{exp.resumo}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
