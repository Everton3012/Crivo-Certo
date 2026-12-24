import type { Metadata } from "next"
import Link from "next/link"
import { SearchForm } from "@/components/search/SearchForm"
import { RankingCard } from "@/components/rankings/RankingCard"
import { buscarNoPortal, getRankingsDestaqueHome } from "@/lib/catalogo"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Buscar Produtos, Rankings e Guias",
  description: `Pesquise no catálogo editorial do ${SITE_NAME} por produto, categoria, ranking ou guia de compra.`,
  robots: {
    index: false,
    follow: true,
  },
}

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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Buscar no portal
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Encontre rankings, produtos comparados, guias de compra e comparativos
        diretos.
      </p>

      <div className="mt-6 max-w-2xl">
        <SearchForm defaultValue={resultado.termo} size="lg" />
      </div>

      {!resultado.termo ? (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900">
            Rankings recomendados para começar
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {sugestoes.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      ) : resultado.total === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-slate-900">
            Nenhum resultado encontrado para &ldquo;{resultado.termo}&rdquo;
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Tente termos mais curtos como &ldquo;air fryer&rdquo;,
            &ldquo;celular&rdquo;, &ldquo;notebook&rdquo;, &ldquo;fone&rdquo; ou
            &ldquo;mouse&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          <p className="text-sm text-slate-600">
            Encontramos <strong>{resultado.total}</strong> resultado
            {resultado.total === 1 ? "" : "s"} para{" "}
            <strong>&ldquo;{resultado.termo}&rdquo;</strong>.
          </p>

          {resultado.rankings.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">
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
              <h2 className="text-xl font-bold text-slate-900">
                Produtos catalogados ({resultado.produtos.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {resultado.produtos.map(({ produto, ranking }) => (
                  <article
                    key={produto.id}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                      {produto.marca}
                    </div>
                    <h3 className="mt-1 font-bold text-slate-900">
                      {produto.nome}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                      {produto.resumo}
                    </p>
                    {ranking && (
                      <Link
                        href={`/${ranking.categoriaSlug}/${ranking.slug}#produto-${produto.id}`}
                        className="mt-3 inline-block text-xs font-semibold text-teal-800 underline underline-offset-2"
                      >
                        Ver no ranking: {ranking.titulo}
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {resultado.guias.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Guias de compra ({resultado.guias.length})
              </h2>
              <ul className="mt-3 space-y-2">
                {resultado.guias.map((guia) => (
                  <li
                    key={guia.slug}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="font-bold text-slate-900 hover:text-teal-800"
                    >
                      {guia.titulo}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">{guia.resumo}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {resultado.comparativos.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Comparativos ({resultado.comparativos.length})
              </h2>
              <ul className="mt-3 space-y-2">
                {resultado.comparativos.map((comp) => (
                  <li
                    key={comp.slug}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Link
                      href={`/comparativos/${comp.slug}`}
                      className="font-bold text-slate-900 hover:text-teal-800"
                    >
                      {comp.titulo}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">{comp.resumo}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
