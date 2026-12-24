import Link from "next/link"
import { ArrowRight, BookOpen, Scale, ShieldCheck, Store } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
import { RankingCard } from "@/components/rankings/RankingCard"
import { SearchForm } from "@/components/search/SearchForm"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getComparativosPublicados,
  getGuiasPublicados,
  getRankingsDestaqueHome,
  getRankingsPublicados,
} from "@/lib/catalogo"
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/jsonld"

export default function HomePage() {
  const categorias = getCategoriasAtivas()
  const rankingsDestaque = getRankingsDestaqueHome()
  const totalRankings = getRankingsPublicados().length
  const guias = getGuiasPublicados().slice(0, 4)
  const comparativos = getComparativosPublicados()

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />

      {/* HERO */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white via-teal-50/40 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Curadoria transparente para o Brasil
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Compare produtos com dados reais antes de comprar
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Rankings curados, comparativos lado a lado e guias de compra
              baseados exclusivamente nas especificações oficiais dos
              fabricantes. Sem preços ou avaliações inventadas — confira ofertas
              atuais no Mercado Livre, Shopee e Amazon.
            </p>

            <div className="mt-7 max-w-2xl">
              <SearchForm size="lg" />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">
                Mais buscados:
              </span>
              {rankingsDestaque.slice(0, 4).map((rank) => (
                <Link
                  key={rank.id}
                  href={`/${rank.categoriaSlug}/${rank.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 transition-colors hover:border-teal-400 hover:text-teal-800"
                >
                  {rank.palavraChavePrincipal}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RANKINGS EM DESTAQUE */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rankings populares
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Seleções completas com tabela comparativa, pontos positivos,
              pontos de atenção e links para múltiplas lojas.
            </p>
          </div>
          <Link
            href="/rankings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
          >
            Ver todos ({totalRankings})
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rankingsDestaque.map((ranking) => (
            <RankingCard key={ranking.id} ranking={ranking} />
          ))}
        </div>

        <AdBanner slotKey="home_mid" />
      </section>

      {/* CATEGORIAS */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Explore por categoria
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Todas as categorias abaixo reúnem rankings ou guias publicados e
                verificados.
              </p>
            </div>
            <Link
              href="/categorias"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
            >
              Ver categorias
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:border-teal-300 hover:bg-white hover:shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                  <CategoryIcon name={cat.icone} className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-800">
                    {cat.nome}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cat.descricaoCurta}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GUIAS E COMPARATIVOS */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900">
                <BookOpen className="size-5 text-teal-700" aria-hidden="true" />
                Guias de compra
              </h2>
              <Link
                href="/guias"
                className="text-sm font-semibold text-teal-800 hover:underline underline-offset-2"
              >
                Ver todos
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {guias.map((guia) => (
                <article
                  key={guia.slug}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-teal-300"
                >
                  <h3 className="font-bold text-slate-900">
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="hover:text-teal-800"
                    >
                      {guia.titulo}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{guia.resumo}</p>
                  <span className="mt-2 inline-block text-xs font-medium text-slate-500">
                    Leitura estimada: {guia.tempoLeituraMin} min
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900">
                <Scale className="size-5 text-teal-700" aria-hidden="true" />
                Comparativos diretos
              </h2>
              <Link
                href="/comparativos"
                className="text-sm font-semibold text-teal-800 hover:underline underline-offset-2"
              >
                Ver todos
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {comparativos.map((comp) => (
                <article
                  key={comp.slug}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-teal-300"
                >
                  <h3 className="font-bold text-slate-900">
                    <Link
                      href={`/comparativos/${comp.slug}`}
                      className="hover:text-teal-800"
                    >
                      {comp.titulo}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{comp.resumo}</p>
                  <span className="mt-2 inline-block text-xs font-medium text-teal-800">
                    {comp.opcaoANome} vs. {comp.opcaoBNome}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        <AdBanner slotKey="home_feed" />
      </section>

      {/* METODOLOGIA E TRANSPARÊNCIA */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-teal-800">
            <Store className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Compromisso editorial
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Como produzimos nossas recomendações
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 text-sm leading-relaxed text-slate-600 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-slate-900">
                Sem testes físicos fictícios
              </h3>
              <p className="mt-1">
                Não alegamos ter testado em laboratório produtos que não foram
                avaliados fisicamente. Comparamos especificações oficiais,
                recursos, compatibilidade e ergonomia declarada pelos
                fabricantes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                Sem preços ou estrelas inventadas
              </h3>
              <p className="mt-1">
                Valores, fretes e estoques mudam o tempo todo no varejo
                brasileiro. Por isso, direcionamos você para conferir as
                condições reais diretamente no Mercado Livre, Shopee e Amazon.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                Transparência sobre receita
              </h3>
              <p className="mt-1">
                O portal pode gerar receita por meio de comissões de afiliados e
                anúncios do Google AdSense (quando configurados e aprovados),
                sempre com identificação clara.{" "}
                <Link
                  href="/politica-editorial"
                  className="font-medium text-teal-800 underline underline-offset-2"
                >
                  Leia nossa Política Editorial
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
