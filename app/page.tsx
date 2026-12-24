import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriaBySlug,
  getCategoriasAtivas,
  getComparativosPorCategoria,
  getComparativosPublicados,
  getGuiasPorCategoria,
  getGuiasPublicados,
  getProdutoById,
  getRankingsDestaqueHome,
  getRankingsPorCategoria,
  getRankingsPublicados,
} from "@/lib/catalogo"
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/jsonld"

function formatarDataCurta(iso: string): string {
  return iso.split("-").reverse().join("/")
}

const NECESSIDADES_HOME = [
  {
    codigo: "01",
    titulo: "Apartamento pequeno e bancada estreita",
    criterio: "Eletros enxutos, cafeteira compacta e robô slim de 7 cm",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
    formato: "Por necessidade",
  },
  {
    codigo: "02",
    titulo: "Estudar e trabalhar em casa com foco",
    criterio: "Notebook Full HD expansível + headphone com ANC híbrido",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
    formato: "Por necessidade",
  },
  {
    codigo: "03",
    titulo: "Subir de patamar sem gastar à toa",
    criterio: "Escada técnica Entrada → Intermediário → Avançado",
    href: "/orcamento/air-fryers-entrada-intermediaria-e-oven",
    formato: "Por orçamento",
  },
  {
    codigo: "04",
    titulo: "Substitutos reais ao Galaxy A55 5G",
    criterio: "Delta objetivo: o que iguala e o que muda em 4 rivais",
    href: "/alternativas/alternativas-samsung-galaxy-a55-5g",
    formato: "Alternativas",
  },
  {
    codigo: "05",
    titulo: "4 finalistas na mesma régua técnica",
    criterio: "Matriz múltipla com filtro de diferenças e escalas reais",
    href: "/comparar/air-fryers-cesto-mondial-electrolux-oster-philips",
    formato: "Comparar",
  },
  {
    codigo: "06",
    titulo: "Kits prontos para volta às aulas e casa nova",
    criterio: "Edições sazonais com data de validade e revisão declarada",
    href: "/selecoes",
    formato: "Seleções",
  },
]

const FORMATOS_ESPECIAIS_HOME = [
  {
    rotulo: "Comparação Múltipla",
    descricao: "3 a 5 modelos lado a lado com filtro de diferenças",
    href: "/comparar",
  },
  {
    rotulo: "Por Necessidade",
    descricao: "Requisitos do ambiente antes da lista de modelos",
    href: "/para",
  },
  {
    rotulo: "Por Patamar Técnico",
    descricao: "Entrada → Intermediário → Avançado sem preços falsos",
    href: "/orcamento",
  },
  {
    rotulo: "Alternativas",
    descricao: "Delta objetivo contra modelos populares do mercado",
    href: "/alternativas",
  },
  {
    rotulo: "Análises Individuais",
    descricao: "Dossiês técnicos baseados em fichas oficiais",
    href: "/analises",
  },
  {
    rotulo: "Seleções Sazonais",
    descricao: "Kits temáticos com validade e revisão transparente",
    href: "/selecoes",
  },
]

export default function HomePage() {
  const categorias = getCategoriasAtivas()
  const rankingsPublicados = getRankingsPublicados()
  const rankingsDestaque = getRankingsDestaqueHome()
  const guias = getGuiasPublicados()
  const comparativos = getComparativosPublicados()

  const capaRanking = rankingsDestaque[0] ?? rankingsPublicados[0]
  const capaCategoria = capaRanking
    ? getCategoriaBySlug(capaRanking.categoriaSlug)
    : undefined
  const capaTopItem = capaRanking
    ? [...capaRanking.itens].sort((a, b) => a.posicao - b.posicao)[0]
    : undefined
  const capaTopProduto = capaTopItem
    ? getProdutoById(capaTopItem.produtoId)
    : undefined

  const indiceEdicao = rankingsDestaque.slice(1, 5)
  const segundoDestaque = rankingsDestaque[1] ?? rankingsPublicados[1]
  const segundoTopItem = segundoDestaque
    ? [...segundoDestaque.itens].sort((a, b) => a.posicao - b.posicao)[0]
    : undefined
  const segundoTopProduto = segundoTopItem
    ? getProdutoById(segundoTopItem.produtoId)
    : undefined

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />

      {/* EXPEDIENTE EDITORIAL */}
      <div className="border-b border-[#D6D1C7] bg-[#F7F5F0]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <span className="rubric text-[#52504B]">
            Edição Brasil · Curadoria baseada em especificações oficiais
          </span>
          <span className="rubric hidden text-[#52504B] sm:inline">
            Sem preços ou avaliações inventadas
          </span>
        </div>
      </div>

      {/* BANDA 1: CAPA DE JORNAL ASSIMÉTRICA (8 / 4) */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Coluna Principal — Matéria de Capa */}
          {capaRanking && (
            <div className="lg:col-span-8 lg:pr-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rubric font-semibold text-[#A63429]">
                  Ranking de capa
                </span>
                <span aria-hidden="true" className="text-[#B8B2A6]">
                  /
                </span>
                <span className="rubric text-[#52504B]">
                  {capaCategoria?.nome ?? capaRanking.categoriaSlug}
                </span>
                <span aria-hidden="true" className="text-[#B8B2A6]">
                  /
                </span>
                <span className="font-mono-tech tabular-nums text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
                  Atualizado {formatarDataCurta(capaRanking.atualizadoEm)}
                </span>
              </div>

              <h1 className="font-editorial mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-[#111111] sm:text-5xl lg:text-[56px]">
                <Link
                  href={`/${capaRanking.categoriaSlug}/${capaRanking.slug}`}
                  className="transition-colors hover:text-[#A63429]"
                >
                  {capaRanking.titulo}
                </Link>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#3A3936] sm:text-lg">
                {capaRanking.subtitulo}
              </p>

              {/* Distinção Matéria vs. Objeto Recomendável (Direção B) */}
              {capaTopProduto && (
                <div className="mt-7 border border-[#D6D1C7] border-l-[3px] border-l-[#A63429] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rubric font-semibold text-[#A63429]">
                      #01 na seleção · {capaTopItem?.seloPerfil}
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
                      {capaTopProduto.marca}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <div className="font-editorial text-2xl font-medium text-[#111111]">
                        {capaTopProduto.nome}
                      </div>
                      <div className="font-mono-tech mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#52504B] tabular-nums">
                        {capaTopProduto.destaquesCurtos.map((d) => (
                          <span key={d}>{d}</span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href={`/${capaRanking.categoriaSlug}/${capaRanking.slug}#produto-${capaTopProduto.id}`}
                      className="font-mono-tech inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] transition-colors hover:border-[#A63429] hover:bg-[#A63429]"
                    >
                      Ver ficha #01
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/${capaRanking.categoriaSlug}/${capaRanking.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#111111] pb-1 text-sm font-semibold text-[#111111] transition-colors hover:border-[#A63429] hover:text-[#A63429]"
                >
                  Ler o Top {capaRanking.itens.length} completo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${capaRanking.categoriaSlug}/${capaRanking.slug}#comparativo`}
                  className="font-mono-tech inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.08em] text-[#52504B] transition-colors hover:text-[#111111]"
                >
                  Ir direto à tabela comparativa →
                </Link>
              </div>
            </div>
          )}

          {/* Coluna Direita — Índice da Edição (Filetes finos, zero caixas) */}
          <aside className="border-t border-[#111111] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:border-[#D6D1C7] lg:pt-0 lg:pl-8">
            <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2.5">
              <h2 className="rubric font-semibold text-[#111111]">
                Índice da edição
              </h2>
              <Link
                href="/rankings"
                className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#A63429] hover:underline underline-offset-4"
              >
                Todos ({rankingsPublicados.length})
              </Link>
            </div>

            <ol className="divide-y divide-[#D6D1C7]">
              {indiceEdicao.map((rank, index) => {
                const cat = getCategoriaBySlug(rank.categoriaSlug)
                return (
                  <li key={rank.id} className="py-4">
                    <Link
                      href={`/${rank.categoriaSlug}/${rank.slug}`}
                      className="group flex items-start gap-4"
                    >
                      <span className="font-editorial tabular-nums text-2xl leading-none text-[#8D877C] transition-colors group-hover:text-[#A63429]">
                        0{index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                          {cat?.nome ?? rank.categoriaSlug} ·{" "}
                          {rank.itens.length > 5
                            ? `Top ${rank.itens.length}`
                            : `Top ${rank.itens.length}`}
                        </span>
                        <div className="font-editorial mt-1 text-lg font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                          {rank.titulo}
                        </div>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ol>

            <div className="mt-4 border-t border-[#D6D1C7] pt-4">
              <Link
                href="/buscar"
                className="font-mono-tech inline-flex min-h-[40px] items-center justify-between gap-2 text-xs uppercase tracking-[0.08em] text-[#111111] transition-colors hover:text-[#A63429]"
              >
                <span>Pesquisar no catálogo completo</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* BANDA 2: ESCOLHA POR NECESSIDADE (Descoberta Direção B em Pedra #EDEAE2) */}
      <section className="border-y border-[#D6D1C7] bg-[#EDEAE2]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#111111] pb-4">
            <div>
              <span className="rubric text-[#A63429]">
                Descoberta orientada ao uso
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl">
                Comece pelo que você precisa resolver
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="max-w-sm text-sm text-[#52504B]">
                Filtre por necessidade, tipo de produto, nível contextual e
                especificações oficiais.
              </p>
              <Link
                href="/explorar"
                className="font-mono-tech inline-flex min-h-[44px] items-center border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] transition-colors hover:border-[#A63429] hover:bg-[#A63429]"
              >
                Abrir filtros dinâmicos →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D6D1C7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {NECESSIDADES_HOME.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex flex-col justify-between py-6 transition-colors hover:bg-[#F7F5F0]/70 sm:p-6 ${
                  idx % 2 === 1 ? "sm:border-l sm:border-[#D6D1C7]" : ""
                } ${
                  idx % 3 !== 0 ? "lg:border-l lg:border-[#D6D1C7]" : "lg:border-l-0"
                } ${
                  idx >= 2 ? "sm:border-t sm:border-[#D6D1C7]" : ""
                } ${
                  idx >= 3 ? "lg:border-t lg:border-[#D6D1C7]" : "lg:border-t-0"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-[#A63429] tabular-nums">
                      {item.codigo}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                      {item.formato}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                    {item.criterio}
                  </p>
                </div>
                <span className="font-mono-tech mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]">
                  Explorar seleção
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BANDA 3: ÍNDICE COMPARATIVO DOS RANKINGS (Assimetria + Direção C) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#111111] pb-4">
          <div>
            <span className="rubric text-[#A63429]">Curadoria principal</span>
            <h2 className="font-editorial mt-1 text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl">
              Rankings e matrizes publicadas
            </h2>
          </div>
          <Link
            href="/rankings"
            className="font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 text-xs uppercase tracking-[0.08em] text-[#111111] hover:text-[#A63429]"
          >
            Filtrar todos ({rankingsPublicados.length})
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Destaque lateral esquerdo (5 cols) */}
          {segundoDestaque && (
            <div className="lg:col-span-5 lg:border-r lg:border-[#D6D1C7] lg:pr-8">
              <span className="rubric text-[#52504B]">
                Em evidência · Top {segundoDestaque.itens.length}
              </span>
              <h3 className="font-editorial mt-2 text-3xl font-medium leading-tight text-[#111111]">
                <Link
                  href={`/${segundoDestaque.categoriaSlug}/${segundoDestaque.slug}`}
                  className="hover:text-[#A63429]"
                >
                  {segundoDestaque.titulo}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3A3936]">
                {segundoDestaque.subtitulo}
              </p>

              {segundoTopProduto && (
                <div className="mt-5 border border-[#D6D1C7] bg-white p-4">
                  <div className="rubric text-[#A63429]">
                    #01 na matriz · {segundoTopItem?.seloPerfil}
                  </div>
                  <div className="font-editorial mt-1 text-xl font-medium text-[#111111]">
                    {segundoTopProduto.nome}
                  </div>
                  <div className="font-mono-tech mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#52504B]">
                    {segundoTopProduto.destaquesCurtos.map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href={`/${segundoDestaque.categoriaSlug}/${segundoDestaque.slug}`}
                className="font-mono-tech mt-5 inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#111111] underline underline-offset-4 hover:text-[#A63429]"
              >
                Abrir comparativo completo
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Lista tabular escaneável à direita (7 cols) */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="hidden grid-cols-[1fr_auto_auto] gap-4 border-b border-[#D6D1C7] pb-2 sm:grid">
              <span className="rubric text-[#52504B]">Ranking & #1 atual</span>
              <span className="rubric text-[#52504B]">Modelos</span>
              <span className="rubric text-[#52504B]">Acesso</span>
            </div>
            <ul className="divide-y divide-[#D6D1C7]">
              {rankingsPublicados.map((rank) => {
                const topItem = [...rank.itens].sort(
                  (a, b) => a.posicao - b.posicao
                )[0]
                const topProd = topItem
                  ? getProdutoById(topItem.produtoId)
                  : undefined
                return (
                  <li key={rank.id}>
                    <Link
                      href={`/${rank.categoriaSlug}/${rank.slug}`}
                      className="group grid grid-cols-1 items-center gap-2 py-4 transition-colors hover:bg-white/70 sm:grid-cols-[1fr_auto_auto] sm:gap-4 sm:px-2"
                    >
                      <div className="min-w-0">
                        <div className="font-editorial text-lg font-medium leading-snug text-[#111111] group-hover:text-[#A63429]">
                          {rank.titulo}
                        </div>
                        {topProd && (
                          <div className="mt-0.5 text-xs text-[#52504B]">
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#A63429]">
                              #1
                            </span>{" "}
                            {topProd.nome}
                          </div>
                        )}
                      </div>
                      <span className="font-mono-tech tabular-nums text-xs text-[#52504B]">
                        {rank.itens.length} modelos
                      </span>
                      <span className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] group-hover:text-[#A63429]">
                        Comparar
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <AdBanner slotKey="home_mid" />
      </section>

      {/* BANDA 4: COMPARAÇÕES A vs B & GUIAS DE COMPRA */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Esquerda (7 cols): Comparativos diretos A × B */}
          <div className="lg:col-span-7 lg:pr-10">
            <div className="flex items-end justify-between border-b-2 border-[#111111] pb-3">
              <div>
                <span className="rubric text-[#A63429]">
                  Decisões frente a frente
                </span>
                <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                  Comparações A vs B
                </h2>
              </div>
              <Link
                href="/comparativos"
                className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#52504B] hover:text-[#111111]"
              >
                Ver todos →
              </Link>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
              {comparativos.map((comp) => (
                <article key={comp.slug} className="py-6">
                  <div className="font-mono-tech flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.08em]">
                    <span className="text-[#111111]">{comp.opcaoANome}</span>
                    <span className="text-[#A63429]">×</span>
                    <span className="text-[#111111]">{comp.opcaoBNome}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-medium leading-snug text-[#111111]">
                    <Link
                      href={`/comparativos/${comp.slug}`}
                      className="hover:text-[#A63429]"
                    >
                      {comp.titulo}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                    {comp.resumo}
                  </p>
                  <Link
                    href={`/comparativos/${comp.slug}`}
                    className="font-mono-tech mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#A63429] hover:underline underline-offset-4"
                  >
                    Ver matriz e veredito
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Direita (5 cols): Guias de compra */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#D6D1C7] lg:pl-10">
            <div className="flex items-end justify-between border-b-2 border-[#111111] pb-3">
              <div>
                <span className="rubric text-[#52504B]">Leitura prática</span>
                <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                  Guias de compra
                </h2>
              </div>
              <Link
                href="/guias"
                className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#52504B] hover:text-[#111111]"
              >
                Ver todos →
              </Link>
            </div>

            <div className="divide-y divide-[#D6D1C7]">
              {guias.map((guia) => (
                <article key={guia.slug} className="py-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B] tabular-nums">
                    Leitura · {guia.tempoLeituraMin} min
                  </div>
                  <h3 className="font-editorial mt-1 text-xl font-medium leading-snug text-[#111111]">
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="hover:text-[#A63429]"
                    >
                      {guia.titulo}
                    </Link>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[#52504B]">
                    {guia.resumo}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BANDA 4.5: ÍNDICE DE FORMATOS EDITORIAIS ESPECIALIZADOS */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="border-t-2 border-[#111111] pt-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
            <div>
              <span className="rubric text-[#A63429]">
                Leitura sob medida para sua dúvida
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Outros formatos do acervo
              </h2>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#52504B]">
              10 formatos editoriais ativos
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D6D1C7] border-y border-[#D6D1C7] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {FORMATOS_ESPECIAIS_HOME.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-[#F7F5F0] ${
                  idx % 2 === 1 ? "sm:border-l sm:border-[#D6D1C7]" : ""
                } ${
                  idx % 3 !== 0 ? "lg:border-l lg:border-[#D6D1C7]" : "lg:border-l-0"
                } ${
                  idx >= 2 ? "sm:border-t sm:border-[#D6D1C7]" : ""
                } ${
                  idx >= 3 ? "lg:border-t lg:border-[#D6D1C7]" : "lg:border-t-0"
                }`}
              >
                <div>
                  <div className="font-editorial text-xl font-medium text-[#111111] group-hover:text-[#A63429]">
                    {item.rotulo}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52504B]">
                    {item.descricao}
                  </p>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#52504B] group-hover:text-[#A63429]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BANDA 5: DIRETÓRIO EDITORIAL POR CATEGORIA (Branco limpo, filetes) */}
      <section className="border-y border-[#D6D1C7] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#111111] pb-4">
            <div>
              <span className="rubric text-[#52504B]">Acervo organizado</span>
              <h2 className="font-editorial mt-1 text-3xl font-medium text-[#111111]">
                Explorar por categoria
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/departamentos"
                className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#A63429] hover:underline underline-offset-4"
              >
                Departamentos (13 modelados) →
              </Link>
              <Link
                href="/categorias"
                className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#111111] hover:text-[#A63429]"
              >
                Diretório completo →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D6D1C7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {categorias.map((cat, idx) => {
              const catRankings = getRankingsPorCategoria(cat.slug)
              const principal = catRankings[0]
              const totalConteudos =
                catRankings.length +
                getGuiasPorCategoria(cat.slug).length +
                getComparativosPorCategoria(cat.slug).length

              return (
                <div
                  key={cat.slug}
                  className={`flex flex-col justify-between py-6 sm:p-5 ${
                    idx % 2 === 1 ? "sm:border-l sm:border-[#D6D1C7]" : ""
                  } ${
                    idx % 4 !== 0
                      ? "lg:border-l lg:border-[#D6D1C7]"
                      : "lg:border-l-0"
                  } ${
                    idx >= 2 ? "sm:border-t sm:border-[#D6D1C7]" : ""
                  } ${
                    idx >= 4
                      ? "lg:border-t lg:border-[#D6D1C7]"
                      : "lg:border-t-0"
                  }`}
                >
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B] tabular-nums">
                      {totalConteudos} conteúdos
                    </div>
                    <h3 className="font-editorial mt-2 text-2xl font-medium text-[#111111]">
                      <Link
                        href={`/${cat.slug}`}
                        className="hover:text-[#A63429]"
                      >
                        {cat.nome}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52504B]">
                      {cat.descricaoCurta}
                    </p>
                  </div>

                  {principal && (
                    <Link
                      href={`/${principal.categoriaSlug}/${principal.slug}`}
                      className="mt-4 border-t border-[#EDEAE2] pt-3 text-xs font-medium text-[#111111] hover:text-[#A63429]"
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

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdBanner slotKey="home_feed" />
      </div>

      {/* BANDA 6: MANIFESTO EDITORIAL (Tinta Profunda #141413) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t-2 border-[#A63429] bg-[#141413] px-6 py-10 text-[#F7F5F0] sm:px-10 sm:py-12">
          <span className="rubric text-[#E6887D]">
            Compromisso editorial e transparência
          </span>
          <h2 className="font-editorial mt-2 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl">
            Curadoria que trata especificações como fato —{" "}
            <span className="italic text-[#D6D1C7]">
              nunca como vitrine de promessas.
            </span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 text-sm leading-relaxed text-[#C9C4BA] md:grid-cols-3">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[#F7F5F0]">
                01 · Sem testes fictícios
              </h3>
              <p className="mt-2">
                Não afirmamos testar em laboratório produtos que não foram
                avaliados fisicamente. Comparamos fichas oficiais, manuais,
                compatibilidade e critérios práticos de uso.
              </p>
            </div>
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[#F7F5F0]">
                02 · Sem preços ou estrelas falsas
              </h3>
              <p className="mt-2">
                Valores e estoques variam a cada hora. Direcionamos você para
                conferir o preço real diretamente no Mercado Livre, Shopee e
                Amazon.
              </p>
            </div>
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[#F7F5F0]">
                03 · Monetização transparente
              </h3>
              <p className="mt-2">
                Comissões de afiliados e Google AdSense (quando habilitado)
                sustentam o portal sem custo extra. Leia nossa{" "}
                <Link
                  href="/politica-editorial"
                  className="text-[#F7F5F0] underline underline-offset-4 hover:text-[#E6887D]"
                >
                  Política Editorial
                </Link>{" "}
                e{" "}
                <Link
                  href="/divulgacao-de-afiliados"
                  className="text-[#F7F5F0] underline underline-offset-4 hover:text-[#E6887D]"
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
