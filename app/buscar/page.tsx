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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="border-b-2 border-[#111111] pb-6">
        <span className="rubric text-[#A63429]">Pesquisa no acervo</span>
        <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111]">
          Buscar no {SITE_NAME}
        </h1>
        <p className="mt-2 text-sm text-[#52504B]">
          Encontre rankings, modelos catalogados, guias de compra e comparativos
          diretos.
        </p>

        <div className="mt-6 max-w-2xl">
          <SearchForm defaultValue={resultado.termo} size="lg" />
        </div>
      </header>

      {!resultado.termo ? (
        <section className="mt-10">
          <h2 className="rubric text-[#52504B]">
            Rankings recomendados para começar
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {sugestoes.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </section>
      ) : resultado.total === 0 ? (
        <div className="mt-10 border border-[#D6D1C7] bg-white p-8 text-center">
          <h2 className="font-editorial text-2xl font-medium text-[#111111]">
            Nenhum resultado encontrado para &ldquo;{resultado.termo}&rdquo;
          </h2>
          <p className="mt-2 text-sm text-[#52504B]">
            Tente termos mais curtos como &ldquo;air fryer&rdquo;,
            &ldquo;celular&rdquo;, &ldquo;notebook&rdquo;, &ldquo;fone&rdquo; ou
            &ldquo;mouse&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#52504B]">
            {resultado.total} resultado{resultado.total === 1 ? "" : "s"} para{" "}
            <strong className="text-[#111111]">
              &ldquo;{resultado.termo}&rdquo;
            </strong>
          </p>

          {resultado.rankings.length > 0 && (
            <section>
              <h2 className="rubric border-b border-[#111111] pb-2 text-[#111111]">
                Rankings ({resultado.rankings.length})
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {resultado.rankings.map((ranking) => (
                  <RankingCard key={ranking.id} ranking={ranking} />
                ))}
              </div>
            </section>
          )}

          {resultado.produtos.length > 0 && (
            <section>
              <h2 className="rubric border-b border-[#111111] pb-2 text-[#111111]">
                Produtos catalogados ({resultado.produtos.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {resultado.produtos.map(({ produto, ranking }) => (
                  <article
                    key={produto.id}
                    className="border border-[#D6D1C7] bg-white p-5"
                  >
                    <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                      {produto.marca}
                    </div>
                    <h3 className="font-editorial mt-1 text-xl font-medium text-[#111111]">
                      {produto.nome}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#52504B]">
                      {produto.resumo}
                    </p>
                    {ranking && (
                      <Link
                        href={`/${ranking.categoriaSlug}/${ranking.slug}#produto-${produto.id}`}
                        className="font-mono-tech mt-3 inline-block text-[11px] uppercase tracking-[0.06em] text-[#111111] underline underline-offset-4 hover:text-[#A63429]"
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
              <h2 className="rubric border-b border-[#111111] pb-2 text-[#111111]">
                Guias de compra ({resultado.guias.length})
              </h2>
              <ul className="divide-y divide-[#D6D1C7]">
                {resultado.guias.map((guia) => (
                  <li key={guia.slug} className="py-4">
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="font-editorial text-xl font-medium text-[#111111] hover:text-[#A63429]"
                    >
                      {guia.titulo}
                    </Link>
                    <p className="mt-1 text-sm text-[#52504B]">{guia.resumo}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {resultado.comparativos.length > 0 && (
            <section>
              <h2 className="rubric border-b border-[#111111] pb-2 text-[#111111]">
                Comparativos ({resultado.comparativos.length})
              </h2>
              <ul className="divide-y divide-[#D6D1C7]">
                {resultado.comparativos.map((comp) => (
                  <li key={comp.slug} className="py-4">
                    <Link
                      href={`/comparativos/${comp.slug}`}
                      className="font-editorial text-xl font-medium text-[#111111] hover:text-[#A63429]"
                    >
                      {comp.titulo}
                    </Link>
                    <p className="mt-1 text-sm text-[#52504B]">{comp.resumo}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {resultado.experiencias.length > 0 && (
            <section>
              <h2 className="rubric border-b border-[#111111] pb-2 text-[#111111]">
                Análises, alternativas e seleções ({resultado.experiencias.length})
              </h2>
              <ul className="divide-y divide-[#D6D1C7]">
                {resultado.experiencias.map((exp) => (
                  <li key={exp.href} className="py-4">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
                      {exp.formato}
                    </span>
                    <div>
                      <Link
                        href={exp.href}
                        className="font-editorial text-xl font-medium text-[#111111] hover:text-[#A63429]"
                      >
                        {exp.titulo}
                      </Link>
                    </div>
                    <p className="mt-1 text-sm text-[#52504B]">{exp.resumo}</p>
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
