import Link from "next/link"
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Scale,
  ShieldCheck,
  Store,
} from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
import { RankingCard } from "@/components/rankings/RankingCard"
import { SearchForm } from "@/components/search/SearchForm"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getComparativosPorCategoria,
  getComparativosPublicados,
  getGuiasPorCategoria,
  getGuiasPublicados,
  getRankingsDestaqueHome,
  getRankingsPorCategoria,
  getRankingsPublicados,
} from "@/lib/catalogo"
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/jsonld"

function formatarDataCurta(iso: string): string {
  return iso.split("-").reverse().join("/")
}

export default function HomePage() {
  const categorias = getCategoriasAtivas()
  const rankingsPublicados = getRankingsPublicados()
  const rankingsDestaque = getRankingsDestaqueHome()
  const guias = getGuiasPublicados()
  const comparativos = getComparativosPublicados()

  const conteudosRecentes = [
    ...rankingsPublicados.map((r) => ({
      tipo: "Ranking" as const,
      titulo: r.titulo,
      href: `/${r.categoriaSlug}/${r.slug}`,
      data: r.atualizadoEm,
      detalhe: `${r.itens.length} modelos`,
    })),
    ...guias.map((g) => ({
      tipo: "Guia" as const,
      titulo: g.titulo,
      href: `/guias/${g.slug}`,
      data: g.atualizadoEm,
      detalhe: `${g.tempoLeituraMin} min`,
    })),
    ...comparativos.map((c) => ({
      tipo: "Comparativo" as const,
      titulo: c.titulo,
      href: `/comparativos/${c.slug}`,
      data: c.atualizadoEm,
      detalhe: `${c.opcaoANome} vs. ${c.opcaoBNome}`,
    })),
  ]
    .sort((a, b) => b.data.localeCompare(a.data))
    .slice(0, 6)

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />

      {/* HERO EDITORIAL EM DUAS COLUNAS */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-teal-50/40 to-slate-100/70">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Portal independente de recomendações · Brasil
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
              Escolha melhor antes de comprar nas principais lojas
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Rankings Top 10, comparativos diretos e guias práticos construídos
              sobre especificações oficiais de fabricantes — sem preços ou
              avaliações inventadas.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchForm size="lg" />
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-teal-700" aria-hidden="true" />
                Sem testes fictícios
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Store className="size-4 text-teal-700" aria-hidden="true" />
                Mercado Livre, Shopee e Amazon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scale className="size-4 text-teal-700" aria-hidden="true" />
                Tabelas comparativas objetivas
              </span>
            </div>
          </div>

          {/* Destaques Editoriais acima da dobra */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
                <Award className="size-4" aria-hidden="true" />
                Destaques editoriais
              </h2>
              <Link
                href="/rankings"
                className="text-xs font-semibold text-slate-600 hover:text-teal-800"
              >
                Ver todos
              </Link>
            </div>

            <ul className="mt-3 divide-y divide-slate-100">
              {rankingsDestaque.slice(0, 3).map((rank, index) => (
                <li key={rank.id} className="py-3 first:pt-1 last:pb-1">
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="group flex items-start gap-3"
                  >
                    <span className="tabular-nums mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-extrabold text-white group-hover:bg-teal-700">
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold leading-snug text-slate-900 group-hover:text-teal-800">
                        {rank.titulo}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <span>{rank.itens.length} modelos</span>
                        <span>·</span>
                        <span>Atualizado {formatarDataCurta(rank.atualizadoEm)}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* RANKINGS POPULARES */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Rankings populares
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Seleções curadas com resumo imediato, tabela comparativa, pontos
              positivos e de atenção.
            </p>
          </div>
          <Link
            href="/rankings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
          >
            Ver todos ({rankingsPublicados.length})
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

      {/* RECOMENDAÇÕES POR CATEGORIA */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Recomendações por categoria
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Somente categorias ativas com rankings ou guias publicados.
              </p>
            </div>
            <Link
              href="/categorias"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
            >
              Diretório completo
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((cat) => {
              const catRankings = getRankingsPorCategoria(cat.slug)
              const principal = catRankings[0]
              const totalGuias = getGuiasPorCategoria(cat.slug).length
              const totalComps = getComparativosPorCategoria(cat.slug).length

              return (
                <div
                  key={cat.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-all hover:border-teal-300 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                        <CategoryIcon name={cat.icone} className="size-5" />
                      </span>
                      <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                        {catRankings.length + totalGuias + totalComps} conteúdos
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900">
                      <Link href={`/${cat.slug}`} className="hover:text-teal-800">
                        {cat.nome}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {cat.descricaoCurta}
                    </p>
                  </div>

                  {principal && (
                    <Link
                      href={`/${principal.categoriaSlug}/${principal.slug}`}
                      className="mt-3.5 border-t border-slate-200/70 pt-2.5 text-xs font-semibold text-teal-800 hover:underline underline-offset-2"
                    >
                      {principal.titulo} →
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* GUIAS E COMPARATIVOS */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-950">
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
              {guias.slice(0, 4).map((guia) => (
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
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="size-3.5" aria-hidden="true" />
                    Leitura estimada: {guia.tempoLeituraMin} min
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-950">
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
                  <span className="mt-2 inline-flex rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                    {comp.opcaoANome} vs. {comp.opcaoBNome}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* CONTEÚDOS RECENTES */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950">
              Conteúdos recentes e atualizados
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {rankingsPublicados.length + guias.length + comparativos.length}{" "}
              páginas editoriais publicadas
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {conteudosRecentes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-teal-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wide text-teal-800">
                      {item.tipo}
                    </span>
                    <span className="tabular-nums text-slate-500">
                      {formatarDataCurta(item.data)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold leading-snug text-slate-900">
                    {item.titulo}
                  </div>
                </div>
                <span className="mt-2 text-xs text-slate-500">
                  {item.detalhe}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <AdBanner slotKey="home_feed" />
      </section>

      {/* METODOLOGIA E TRANSPARÊNCIA */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="rounded-2xl bg-slate-950 p-6 text-slate-100 sm:p-8">
          <div className="flex items-center gap-2 text-teal-300">
            <Store className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Compromisso editorial e transparência
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
            Como avaliamos os produtos recomendados
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 text-sm leading-relaxed text-slate-300 md:grid-cols-3">
            <div>
              <h3 className="font-bold text-white">Sem testes físicos fictícios</h3>
              <p className="mt-1">
                Não alegamos ter testado em laboratório produtos que não foram
                avaliados fisicamente. Comparamos fichas oficiais, recursos,
                compatibilidade e ergonomia declarada pelos fabricantes.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white">Sem preços ou estrelas falsas</h3>
              <p className="mt-1">
                Preços e estoques mudam o tempo todo. Você confere valores reais
                diretamente no Mercado Livre, Shopee e Amazon antes de decidir.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white">Monetização transparente</h3>
              <p className="mt-1">
                Comissões de afiliados e Google AdSense (quando habilitado)
                sustentam o portal sem custo extra para você. Leia nossa{" "}
                <Link
                  href="/politica-editorial"
                  className="font-semibold text-teal-300 underline underline-offset-2 hover:text-white"
                >
                  Política Editorial
                </Link>{" "}
                e{" "}
                <Link
                  href="/divulgacao-de-afiliados"
                  className="font-semibold text-teal-300 underline underline-offset-2 hover:text-white"
                >
                  Divulgação de Afiliados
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
