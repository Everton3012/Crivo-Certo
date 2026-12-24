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
import { SITE_TAGLINE } from "@/lib/seo/site"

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

      {/* BANDA 1: HERO EDITORIAL EM DUAS COLUNAS (Warm Cream) */}
      <section className="relative overflow-hidden border-b border-[#E5DFD5] bg-[#FAF8F4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0F4C5C] via-[#2D6A4F] to-[#C85A3A]"
        />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.22fr_0.98fr] lg:items-center lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F4C5C]/20 bg-[#E8F2F4] px-3 py-1 text-xs font-semibold text-[#0F4C5C]">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {SITE_TAGLINE}
            </span>

            <h1 className="font-editorial mt-4 text-3xl font-bold tracking-tight text-[#182026] sm:text-5xl sm:leading-[1.08]">
              Escolha melhor antes de comprar nas principais lojas
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3B4752] sm:text-lg">
              Rankings Top 10, comparativos diretos e guias práticos construídos
              sobre especificações oficiais de fabricantes — sem preços ou
              avaliações inventadas.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchForm size="lg" />
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#4B5762]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#0F4C5C]" aria-hidden="true" />
                Sem testes fictícios
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Store className="size-4 text-[#0F4C5C]" aria-hidden="true" />
                Mercado Livre, Shopee e Amazon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scale className="size-4 text-[#0F4C5C]" aria-hidden="true" />
                Comparativos objetivos
              </span>
            </div>
          </div>

          {/* Painel de Destaques Editoriais acima da dobra */}
          <aside className="rounded-2xl border border-[#E5DFD5] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
                <Award className="size-4 text-[#C85A3A]" aria-hidden="true" />
                Destaques editoriais
              </h2>
              <Link
                href="/rankings"
                className="text-xs font-semibold text-[#4B5762] hover:text-[#0F4C5C] hover:underline underline-offset-2"
              >
                Ver todos
              </Link>
            </div>

            <ul className="mt-3 divide-y divide-[#F2EFE9]">
              {rankingsDestaque.slice(0, 3).map((rank, index) => (
                <li key={rank.id} className="py-3.5 first:pt-1 last:pb-1">
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="group flex items-start gap-3.5"
                  >
                    <span
                      className={`tabular-nums mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold text-white transition-colors ${
                        index === 0
                          ? "bg-[#C85A3A]"
                          : "bg-[#182026] group-hover:bg-[#0F4C5C]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial text-base font-bold leading-snug text-[#182026] group-hover:text-[#0F4C5C]">
                        {rank.titulo}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#4B5762]">
                        <span className="tabular-nums">{rank.itens.length} modelos</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          Atualizado {formatarDataCurta(rank.atualizadoEm)}
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* BANDA 2: RANKINGS POPULARES */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C85A3A]">
              Curadoria principal
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold tracking-tight text-[#182026] sm:text-3xl">
              Rankings populares
            </h2>
            <p className="mt-1 text-sm text-[#4B5762]">
              Seleções ordenadas por perfil com tabela comparativa, pontos
              positivos e de atenção.
            </p>
          </div>
          <Link
            href="/rankings"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#0A3844]"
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

      {/* BANDA 3: RECOMENDAÇÕES POR CATEGORIA (Crisp Paper contrast band) */}
      <section className="border-y border-[#E5DFD5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                Explore por tema
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold tracking-tight text-[#182026] sm:text-3xl">
                Recomendações por categoria
              </h2>
              <p className="mt-1 text-sm text-[#4B5762]">
                Somente categorias ativas com rankings, guias ou comparativos
                publicados.
              </p>
            </div>
            <Link
              href="/categorias"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#0A3844]"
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
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF8F4] p-5 transition-all hover:border-[#0F4C5C]/45 hover:bg-white hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8F2F4] text-[#0F4C5C] transition-colors group-hover:bg-[#0F4C5C] group-hover:text-white">
                        <CategoryIcon name={cat.icone} className="size-5" />
                      </span>
                      <span className="tabular-nums text-[11px] font-semibold text-[#4B5762]">
                        {catRankings.length + totalGuias + totalComps} conteúdos
                      </span>
                    </div>
                    <h3 className="font-editorial mt-3 text-lg font-bold text-[#182026]">
                      <Link
                        href={`/${cat.slug}`}
                        className="hover:text-[#0F4C5C]"
                      >
                        {cat.nome}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5762]">
                      {cat.descricaoCurta}
                    </p>
                  </div>

                  {principal && (
                    <Link
                      href={`/${principal.categoriaSlug}/${principal.slug}`}
                      className="mt-3.5 border-t border-[#E5DFD5] pt-2.5 text-xs font-semibold text-[#0F4C5C] hover:underline underline-offset-2"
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

      {/* BANDA 4: GUIAS, COMPARATIVOS E ATUALIZAÇÕES (Editorial hairline rhythm) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD5] pb-3">
              <h2 className="font-editorial inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-[#182026]">
                <BookOpen className="size-5 text-[#0F4C5C]" aria-hidden="true" />
                Guias de compra
              </h2>
              <Link
                href="/guias"
                className="text-sm font-semibold text-[#0F4C5C] hover:underline underline-offset-2"
              >
                Ver todos
              </Link>
            </div>
            <div className="divide-y divide-[#E5DFD5]">
              {guias.slice(0, 4).map((guia) => (
                <article key={guia.slug} className="py-4 first:pt-4">
                  <h3 className="font-editorial text-lg font-bold text-[#182026]">
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="hover:text-[#0F4C5C]"
                    >
                      {guia.titulo}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5762]">
                    {guia.resumo}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#4B5762]">
                    <Clock className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
                    Leitura estimada: {guia.tempoLeituraMin} min
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD5] pb-3">
              <h2 className="font-editorial inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-[#182026]">
                <Scale className="size-5 text-[#0F4C5C]" aria-hidden="true" />
                Comparativos diretos
              </h2>
              <Link
                href="/comparativos"
                className="text-sm font-semibold text-[#0F4C5C] hover:underline underline-offset-2"
              >
                Ver todos
              </Link>
            </div>
            <div className="divide-y divide-[#E5DFD5]">
              {comparativos.map((comp) => (
                <article key={comp.slug} className="py-4 first:pt-4">
                  <h3 className="font-editorial text-lg font-bold text-[#182026]">
                    <Link
                      href={`/comparativos/${comp.slug}`}
                      className="hover:text-[#0F4C5C]"
                    >
                      {comp.titulo}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5762]">
                    {comp.resumo}
                  </p>
                  <span className="mt-2 inline-flex rounded-full bg-[#ECF4F0] px-2.5 py-0.5 text-xs font-semibold text-[#1F4E3A]">
                    {comp.opcaoANome} vs. {comp.opcaoBNome}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Atualizações recentes */}
        <div className="mt-12 rounded-2xl border border-[#E5DFD5] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-xl font-bold tracking-tight text-[#182026]">
              Conteúdos recentes e atualizados
            </h2>
            <span className="tabular-nums text-xs font-medium text-[#4B5762]">
              {rankingsPublicados.length + guias.length + comparativos.length}{" "}
              páginas editoriais publicadas
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {conteudosRecentes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded-xl border border-[#ECE7DE] bg-[#FAF8F4] p-4 transition-colors hover:border-[#0F4C5C]/45 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wide text-[#0F4C5C]">
                      {item.tipo}
                    </span>
                    <span className="tabular-nums text-[#4B5762]">
                      {formatarDataCurta(item.data)}
                    </span>
                  </div>
                  <div className="font-editorial mt-1.5 text-base font-bold leading-snug text-[#182026]">
                    {item.titulo}
                  </div>
                </div>
                <span className="mt-2 text-xs text-[#4B5762]">
                  {item.detalhe}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <AdBanner slotKey="home_feed" />
      </section>

      {/* BANDA 5: COMPROMISSO EDITORIAL (Deep Graphite anchor) */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="rounded-2xl bg-[#182026] p-6 text-[#E8ECEF] sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 text-[#F6A48B]">
            <ShieldCheck className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Compromisso editorial e transparência
            </span>
          </div>
          <h2 className="font-editorial mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Como avaliamos os produtos recomendados
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 text-sm leading-relaxed text-[#CAD3DB] md:grid-cols-3">
            <div>
              <h3 className="font-bold text-white">Sem testes físicos fictícios</h3>
              <p className="mt-1.5">
                Não alegamos ter testado em laboratório produtos que não foram
                avaliados fisicamente. Comparamos fichas oficiais, recursos,
                compatibilidade e ergonomia declarada pelos fabricantes.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white">Sem preços ou estrelas falsas</h3>
              <p className="mt-1.5">
                Preços e estoques mudam o tempo todo. Você confere valores reais
                diretamente no Mercado Livre, Shopee e Amazon antes de decidir.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white">Monetização transparente</h3>
              <p className="mt-1.5">
                Comissões de afiliados e Google AdSense (quando habilitado)
                sustentam o portal sem custo extra para você. Leia nossa{" "}
                <Link
                  href="/politica-editorial"
                  className="font-semibold text-[#F6A48B] underline underline-offset-2 hover:text-white"
                >
                  Política Editorial
                </Link>{" "}
                e{" "}
                <Link
                  href="/divulgacao-de-afiliados"
                  className="font-semibold text-[#F6A48B] underline underline-offset-2 hover:text-white"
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
