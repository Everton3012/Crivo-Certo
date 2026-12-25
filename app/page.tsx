import Link from "next/link"
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Cpu,
  Gamepad2,
  Gift,
  Headphones,
  Home,
  Keyboard,
  Laptop,
  Mouse,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  Wallet,
} from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { SearchForm } from "@/components/search/SearchForm"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getCategoriasAtivas,
  getComparacoesMultiplasPublicadas,
  getComparativosPorCategoria,
  getComparativosPublicados,
  getGuiasPorCategoria,
  getGuiasPublicados,
  getProdutoById,
  getRankingsDestaqueHome,
  getRankingsPorCategoria,
  getRankingsPublicados,
  getSelecoesEditoriaisPublicadas,
  getSelecoesOrcamentoPublicadas,
  getTodosProdutos,
} from "@/lib/catalogo"
import {
  getDepartamentosAtivos,
  getTodosDepartamentos,
} from "@/lib/discovery"
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/jsonld"

const HERO_SUGGESTIONS = [
  { label: "Air fryer 5 litros", href: "/explorar?tipo=air-fryer" },
  { label: "Notebook para estudar", href: "/para/estudar-e-trabalhar-em-casa-com-foco" },
  { label: "Celular 5G", href: "/celulares/melhores-celulares-custo-beneficio" },
  { label: "Apartamento pequeno", href: "/para/apartamento-pequeno-cozinha-e-limpeza" },
  { label: "Fone Bluetooth ANC", href: "/tecnologia/melhores-fones-bluetooth" },
  { label: "Mouse leve FPS", href: "/mouses/melhor-mouse-para-fps" },
]

const NECESSIDADES_HOME = [
  {
    badge: "Casa prática",
    badgeClass: "bg-[#FFF1EE] text-[#C2410C]",
    titulo: "Apartamento pequeno",
    descricao: "Air fryer compacta, cafeteira slim e robô de 7 cm para espaços enxutos.",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
  },
  {
    badge: "Estudo & Trabalho",
    badgeClass: "bg-[#EFF6FF] text-[#1D4ED8]",
    titulo: "Estudar e trabalhar com foco",
    descricao: "Notebook Full HD expansível + fone com cancelamento de ruído real.",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    badge: "Orçamento inteligente",
    badgeClass: "bg-[#F0FDF4] text-[#15803D]",
    titulo: "Escolher por faixa de investimento",
    descricao: "Entenda o que realmente muda do básico ao avançado antes de gastar mais.",
    href: "/orcamento/air-fryers-entrada-intermediaria-e-oven",
  },
  {
    badge: "Alternativas",
    badgeClass: "bg-[#FEFCE8] text-[#854D0E]",
    titulo: "Alternativas a modelos famosos",
    descricao: "Veja opções com recursos parecidos ao Galaxy A55 5G e entenda o que muda.",
    href: "/alternativas/alternativas-samsung-galaxy-a55-5g",
  },
  {
    badge: "Comparar",
    badgeClass: "bg-[#EFF6FF] text-[#1D4ED8]",
    titulo: "4 finalistas lado a lado",
    descricao: "Compare especificações oficiais filtrando apenas as diferenças reais.",
    href: "/comparar/air-fryers-cesto-mondial-electrolux-oster-philips",
  },
  {
    badge: "Kits & Presentes",
    badgeClass: "bg-[#FFF1EE] text-[#C2410C]",
    titulo: "Volta às aulas, casa nova e presentes",
    descricao: "Seleções temáticas prontas para facilitar a escolha sem perder tempo.",
    href: "/selecoes",
  },
]

function getCategoryStyle(slug: string) {
  switch (slug) {
    case "casa-e-cozinha":
      return {
        Icon: ChefHat,
        bg: "bg-[#FFF1EE]",
        text: "text-[#C2410C]",
      }
    case "eletrodomesticos":
      return {
        Icon: Home,
        bg: "bg-[#FEFCE8]",
        text: "text-[#854D0E]",
      }
    case "celulares":
      return {
        Icon: Smartphone,
        bg: "bg-[#EFF6FF]",
        text: "text-[#2563EB]",
      }
    case "informatica":
      return {
        Icon: Laptop,
        bg: "bg-[#EFF6FF]",
        text: "text-[#1D4ED8]",
      }
    case "tecnologia":
      return {
        Icon: Headphones,
        bg: "bg-[#F0FDF4]",
        text: "text-[#15803D]",
      }
    case "teclados":
      return {
        Icon: Keyboard,
        bg: "bg-[#F0FDF4]",
        text: "text-[#15803D]",
      }
    case "mouses":
      return {
        Icon: Mouse,
        bg: "bg-[#FFF1EE]",
        text: "text-[#C2410C]",
      }
    case "headsets":
      return {
        Icon: Gamepad2,
        bg: "bg-[#EFF6FF]",
        text: "text-[#2563EB]",
      }
    default:
      return {
        Icon: Cpu,
        bg: "bg-slate-100",
        text: "text-slate-700",
      }
  }
}

export default function HomePage() {
  const categorias = getCategoriasAtivas()
  const departamentosAtivos = getDepartamentosAtivos()
  const totalDepartamentos = getTodosDepartamentos().length
  const totalProdutos = getTodosProdutos().length
  const rankingsPublicados = getRankingsPublicados()
  const rankingsDestaque = getRankingsDestaqueHome()
  const guias = getGuiasPublicados()
  const comparativos = getComparativosPublicados()
  const comparacoesMultiplas = getComparacoesMultiplasPublicadas()
  const orcamentos = getSelecoesOrcamentoPublicadas()
  const selecoes = getSelecoesEditoriaisPublicadas()

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />

      {/* 1. HERO AMIGÁVEL COM BUSCA EM DESTAQUE */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs">
              <span
                className="size-2 rounded-full bg-[#16A34A]"
                aria-hidden="true"
              />
              <span>
                {totalProdutos} produtos analisados · Fichas oficiais · Sem notas inventadas
              </span>
            </div>

            <h1 className="font-heading mt-5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-5xl sm:leading-[1.12]">
              Descubra e compare o produto{" "}
              <span className="text-[#2563EB]">certo para você</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Rankings claros, comparações lado a lado e filtros inteligentes
              para ajudar você a escolher bem e conferir o melhor preço no
              Mercado Livre, Shopee, Amazon e Magalu.
            </p>

            {/* Barra de busca grande */}
            <div className="mx-auto mt-7 max-w-2xl">
              <SearchForm
                size="lg"
                placeholder="Ex.: air fryer 5L, notebook para estudar, celular 5G, fone ANC..."
                buttonLabel="Pesquisar"
              />
            </div>

            {/* Sugestões clicáveis */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Em alta:
              </span>
              {HERO_SUGGESTIONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Atalhos rápidos por Departamento Ativo */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {departamentosAtivos.map((dept, index) => {
              const colors = [
                {
                  border: "hover:border-[#2563EB]",
                  badge: "bg-[#EFF6FF] text-[#1D4ED8]",
                  Icon: Smartphone,
                },
                {
                  border: "hover:border-[#F97360]",
                  badge: "bg-[#FFF1EE] text-[#C2410C]",
                  Icon: Home,
                },
                {
                  border: "hover:border-[#16A34A]",
                  badge: "bg-[#F0FDF4] text-[#15803D]",
                  Icon: Gamepad2,
                },
              ][index % 3]
              const DeptIcon = colors.Icon

              return (
                <Link
                  key={dept.slug}
                  href={`/departamentos/${dept.slug}`}
                  className={`group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:shadow-md ${colors.border}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${colors.badge}`}
                    >
                      <DeptIcon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-heading truncate text-sm font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                        {dept.nome}
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {dept.categoriasSlugs.length} categorias publicadas
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <Link
              href="/explorar"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 text-white shadow-2xs transition-colors hover:bg-[#1D4ED8]"
            >
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Abrir filtros inteligentes ({totalProdutos} produtos)
            </Link>
            <Link
              href="/departamentos"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-slate-700 shadow-2xs transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8]"
            >
              Ver todos os {totalDepartamentos} departamentos mapeados
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIAS POPULARES */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              Categorias populares
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#1F2937] sm:text-3xl">
              Explore por categoria
            </h2>
          </div>
          <Link
            href="/categorias"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline underline-offset-4"
          >
            Ver todas as categorias
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((cat) => {
            const catRankings = getRankingsPorCategoria(cat.slug)
            const principal = catRankings[0]
            const totalConteudos =
              catRankings.length +
              getGuiasPorCategoria(cat.slug).length +
              getComparativosPorCategoria(cat.slug).length
            const style = getCategoryStyle(cat.slug)
            const Icon = style.Icon

            return (
              <div
                key={cat.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex size-11 items-center justify-center rounded-xl ${style.bg} ${style.text}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {totalConteudos}{" "}
                      {totalConteudos === 1 ? "conteúdo" : "conteúdos"}
                    </span>
                  </div>

                  <h3 className="font-heading mt-4 text-lg font-bold text-[#1F2937]">
                    <Link
                      href={`/${cat.slug}`}
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      {cat.nome}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {cat.descricaoCurta}
                  </p>
                </div>

                {principal && (
                  <Link
                    href={`/${principal.categoriaSlug}/${principal.slug}`}
                    className="mt-4 inline-flex items-center gap-1 border-t border-slate-100 pt-3 text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4"
                  >
                    <span className="line-clamp-1">{principal.titulo}</span>
                    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. DESCOBERTAS POR NECESSIDADE */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1EE] px-3 py-1 text-xs font-bold text-[#C2410C]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Comece pelo que você precisa
              </span>
              <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#1F2937] sm:text-3xl">
                O que você quer resolver hoje?
              </h2>
            </div>
            <Link
              href="/para"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline underline-offset-4"
            >
              Ver todas as descobertas
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NECESSIDADES_HOME.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-[#2563EB] hover:bg-white hover:shadow-md"
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                  <h3 className="font-heading mt-3 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.descricao}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  Explorar seleção
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RANKINGS E RECOMENDAÇÕES EM DESTAQUE */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEFCE8] px-3 py-1 text-xs font-bold text-[#854D0E]">
              <Award className="size-3.5" aria-hidden="true" />
              Mais acessados
            </span>
            <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#1F2937] sm:text-3xl">
              Rankings e produtos recomendados
            </h2>
          </div>
          <Link
            href="/rankings"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline underline-offset-4"
          >
            Ver todos os {rankingsPublicados.length} rankings
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {(rankingsDestaque.length > 0 ? rankingsDestaque : rankingsPublicados)
            .slice(0, 6)
            .map((rank, index) => {
              const topItem = [...rank.itens].sort(
                (a, b) => a.posicao - b.posicao
              )[0]
              const topProd = topItem
                ? getProdutoById(topItem.produtoId)
                : undefined

              return (
                <article
                  key={rank.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-[#2563EB]/60 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          index === 0
                            ? "bg-[#FACC15] text-[#1F2937]"
                            : "bg-[#EFF6FF] text-[#1D4ED8]"
                        }`}
                      >
                        Top {rank.itens.length}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {rank.itens.length} modelos comparados
                      </span>
                    </div>

                    <h3 className="font-heading mt-3 text-lg font-bold leading-snug text-[#1F2937]">
                      <Link
                        href={`/${rank.categoriaSlug}/${rank.slug}`}
                        className="transition-colors hover:text-[#2563EB]"
                      >
                        {rank.titulo}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                      {rank.subtitulo}
                    </p>

                    {topProd && (
                      <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#15803D]">
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          <span>#1 na seleção · {topItem?.seloPerfil}</span>
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#1F2937]">
                          {topProd.nome}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {topProd.destaquesCurtos.slice(0, 2).map((d) => (
                            <span
                              key={d}
                              className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200/80"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <Link
                      href={`/${rank.categoriaSlug}/${rank.slug}`}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Ver ranking completo
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
        </div>

        <AdBanner slotKey="home_mid" />
      </section>

      {/* 5. COMPARAÇÕES POPULARES (A vs B & MÚLTIPLAS) */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
                <Scale className="size-3.5" aria-hidden="true" />
                Lado a lado
              </span>
              <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#1F2937] sm:text-3xl">
                Comparações populares
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href="/comparativos"
                className="text-[#2563EB] hover:underline underline-offset-4"
              >
                Todos A vs B →
              </Link>
              <Link
                href="/comparar"
                className="text-[#15803D] hover:underline underline-offset-4"
              >
                Comparações múltiplas →
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {comparativos.slice(0, 2).map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparativos/${comp.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-[#2563EB] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-lg bg-white px-2.5 py-1 text-[#1F2937] ring-1 ring-slate-200">
                      {comp.opcaoANome}
                    </span>
                    <span className="rounded-full bg-[#2563EB] px-2 py-0.5 text-[10px] text-white">
                      VS
                    </span>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-[#1F2937] ring-1 ring-slate-200">
                      {comp.opcaoBNome}
                    </span>
                  </div>
                  <h3 className="font-heading mt-3 text-lg font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                    {comp.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{comp.resumo}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  Ver diferenças e veredito
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}

            {comparacoesMultiplas.slice(0, 2).map((comp) => (
              <Link
                key={comp.slug}
                href={`/comparar/${comp.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-[#16A34A] hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="inline-flex rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                    {comp.produtoIds.length} modelos lado a lado
                  </span>
                  <h3 className="font-heading mt-3 text-lg font-bold text-[#1F2937] group-hover:text-[#15803D]">
                    {comp.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{comp.resumo}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                  Abrir matriz interativa
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ORÇAMENTO, KITS E GUIAS DE COMPRA */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Esquerda: Por Orçamento & Kits */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-heading flex items-center gap-2 text-2xl font-extrabold text-[#1F2937]">
                  <Wallet className="size-5 text-[#16A34A]" aria-hidden="true" />
                  Escolha por orçamento
                </h2>
                <Link
                  href="/orcamento"
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Ver todos →
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {orcamentos.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/orcamento/${item.slug}`}
                    className="group block rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-[#16A34A] hover:shadow-md"
                  >
                    <div className="text-xs font-bold text-[#15803D]">
                      {item.patamares.length} faixas comparadas · Sem preços inventados
                    </div>
                    <div className="font-heading mt-1 text-base font-bold text-[#1F2937] group-hover:text-[#15803D]">
                      {item.titulo}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{item.resumo}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-heading flex items-center gap-2 text-2xl font-extrabold text-[#1F2937]">
                  <Gift className="size-5 text-[#C2410C]" aria-hidden="true" />
                  Kits, presentes e datas
                </h2>
                <Link
                  href="/selecoes"
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Ver todos →
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {selecoes.slice(0, 4).map((sel) => (
                  <Link
                    key={sel.slug}
                    href={`/selecoes/${sel.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-[#F97360] hover:shadow-md"
                  >
                    <span className="inline-flex rounded-full bg-[#FFF1EE] px-2 py-0.5 text-[11px] font-bold text-[#C2410C]">
                      {sel.sazonalidade}
                    </span>
                    <div className="font-heading mt-2 text-sm font-bold text-[#1F2937] group-hover:text-[#C2410C]">
                      {sel.titulo}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Direita: Guias práticos */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading flex items-center gap-2 text-2xl font-extrabold text-[#1F2937]">
                <BookOpen className="size-5 text-[#2563EB]" aria-hidden="true" />
                Guias rápidos de compra
              </h2>
              <Link
                href="/guias"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Todos os guias →
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {guias.slice(0, 5).map((guia) => (
                <Link
                  key={guia.slug}
                  href={`/guias/${guia.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-[#2563EB] hover:shadow-md"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-[#2563EB]">
                      Leitura rápida · {guia.tempoLeituraMin} min
                    </span>
                    <h3 className="font-heading mt-1 text-base font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                      {guia.titulo}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {guia.resumo}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <AdBanner slotKey="home_feed" />
      </section>

      {/* 7. TRANSPARÊNCIA EM LINGUAGEM SIMPLES */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="rounded-3xl border border-blue-200 bg-[#EFF6FF] p-6 sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D4ED8] shadow-2xs">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Transparência de verdade
            </span>
            <h2 className="font-heading mt-3 text-2xl font-extrabold text-[#1F2937] sm:text-3xl">
              Como o Crivo Certo ajuda você a escolher melhor
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <CheckCircle2 className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading mt-3 text-base font-bold text-[#1F2937]">
                Dados reais dos fabricantes
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Comparamos manuais e fichas oficiais sem inventar testes físicos
                ou avaliações falsas. Você vê o que cada modelo entrega na prática.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-white p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
                <Store className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading mt-3 text-base font-bold text-[#1F2937]">
                Preço real direto na loja
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Como preços mudam toda hora, levamos você direto para conferir o
                valor atualizado no Mercado Livre, Shopee, Amazon e Magalu.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-white p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#FEFCE8] text-[#854D0E]">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading mt-3 text-base font-bold text-[#1F2937]">
                Gratuito e transparente
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Ganhamos uma pequena comissão quando você compra pelos links
                parceiros, sem pagar nada a mais.{" "}
                <Link
                  href="/politica-editorial"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Saiba como funciona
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
