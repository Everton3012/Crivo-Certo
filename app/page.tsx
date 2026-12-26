import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BedDouble,
  BookOpen,
  Briefcase,
  Car,
  ChefHat,
  Coffee,
  Cpu,
  Footprints,
  Gamepad2,
  Gift,
  Headphones,
  HeartPulse,
  Home,
  Keyboard,
  Laptop,
  Luggage,
  Mouse,
  Palette,
  PawPrint,
  Printer,
  Scale,
  ShieldCheck,
  Shirt,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Wallet,
  Wrench,
} from "lucide-react"
import { AdBanner } from "@/components/ads/AdBanner"
import { AdSidebar } from "@/components/ads/AdSidebar"
import { RankingCard } from "@/components/rankings/RankingCard"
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
  { label: "Air fryer 5L", href: "/explorar?tipo=air-fryer" },
  {
    label: "Notebook estudo",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    label: "Celular 5G",
    href: "/celulares/melhores-celulares-custo-beneficio",
  },
  { label: "Tênis corrida", href: "/esporte-e-corrida/melhores-tenis-de-corrida" },
  {
    label: "Parafusadeira",
    href: "/ferramentas/melhores-parafusadeiras-e-furadeiras",
  },
  {
    label: "Cadeira NR-17",
    href: "/escritorio/melhores-cadeiras-ergonomicas-home-office",
  },
]

const NECESSIDADES_HOME = [
  {
    badge: "Casa prática",
    badgeClass: "bg-attention-soft text-attention",
    titulo: "Apartamento pequeno",
    descricao:
      "Air fryer compacta, cafeteira slim e robô de 7 cm para espaços enxutos.",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
  },
  {
    badge: "Estudo & Trabalho",
    badgeClass: "bg-accent text-accent-foreground",
    titulo: "Estudar e trabalhar com foco",
    descricao:
      "Notebook Full HD expansível + fone com cancelamento de ruído real.",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    badge: "Orçamento",
    badgeClass: "bg-positive-soft text-positive",
    titulo: "Escolher por patamar técnico",
    descricao:
      "Entenda o que realmente muda do básico ao avançado antes de gastar mais.",
    href: "/orcamento/air-fryers-entrada-intermediaria-e-oven",
  },
  {
    badge: "Alternativas",
    badgeClass: "bg-warning-soft text-warning",
    titulo: "Alternativas a modelos famosos",
    descricao:
      "Opções com recursos parecidos ao Galaxy A55 5G e o que muda na prática.",
    href: "/alternativas/alternativas-samsung-galaxy-a55-5g",
  },
  {
    badge: "Comparar",
    badgeClass: "bg-accent text-accent-foreground",
    titulo: "4 finalistas lado a lado",
    descricao:
      "Compare fichas oficiais filtrando apenas as diferenças reais.",
    href: "/comparar/air-fryers-cesto-mondial-electrolux-oster-philips",
  },
  {
    badge: "Kits & Presentes",
    badgeClass: "bg-attention-soft text-attention",
    titulo: "Volta às aulas, casa nova e presentes",
    descricao:
      "Seleções temáticas prontas para acertar na compra sem perder tempo.",
    href: "/selecoes",
  },
]

function getCategoryStyle(slug: string) {
  switch (slug) {
    case "casa-e-cozinha":
      return { Icon: ChefHat, tint: "bg-accent text-accent-foreground" }
    case "eletrodomesticos":
      return { Icon: Home, tint: "bg-positive-soft text-positive" }
    case "celulares":
      return {
        Icon: Smartphone,
        tint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
      }
    case "informatica":
      return {
        Icon: Laptop,
        tint: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
      }
    case "tecnologia":
      return {
        Icon: Headphones,
        tint: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
      }
    case "teclados":
      return { Icon: Keyboard, tint: "bg-warning-soft text-warning" }
    case "mouses":
      return { Icon: Mouse, tint: "bg-positive-soft text-positive" }
    case "headsets":
      return { Icon: Gamepad2, tint: "bg-attention-soft text-attention" }
    case "moveis-e-colchoes":
      return { Icon: BedDouble, tint: "bg-warning-soft text-warning" }
    case "casa-inteligente":
      return {
        Icon: ShieldCheck,
        tint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
      }
    case "escritorio":
      return {
        Icon: Briefcase,
        tint: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
      }
    case "beleza":
      return {
        Icon: Sparkles,
        tint: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
      }
    case "saude-e-bem-estar":
      return { Icon: HeartPulse, tint: "bg-positive-soft text-positive" }
    case "moda-esportiva":
      return {
        Icon: Shirt,
        tint: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
      }
    case "esporte-e-corrida":
      return { Icon: Footprints, tint: "bg-positive-soft text-positive" }
    case "automotivo-e-motos":
      return { Icon: Car, tint: "bg-attention-soft text-attention" }
    case "ferramentas":
      return { Icon: Wrench, tint: "bg-warning-soft text-warning" }
    case "pets-e-cuidados":
      return { Icon: PawPrint, tint: "bg-accent text-accent-foreground" }
    case "bebes-e-infantil":
      return {
        Icon: Baby,
        tint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
      }
    case "viagem-e-malas":
      return {
        Icon: Luggage,
        tint: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
      }
    case "hobbies-e-criatividade":
      return {
        Icon: Palette,
        tint: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300",
      }
    case "alimentos-e-sustentaveis":
      return { Icon: Coffee, tint: "bg-positive-soft text-positive" }
    case "profissional-e-presentes":
      return { Icon: Printer, tint: "bg-surface-elevated text-foreground" }
    default:
      return { Icon: Cpu, tint: "bg-surface-elevated text-foreground" }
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

  const destaqueCapa = rankingsDestaque[0]
  const top3Capa = destaqueCapa
    ? [...destaqueCapa.itens]
        .sort((a, b) => a.posicao - b.posicao)
        .slice(0, 3)
        .map((item) => ({
          ...item,
          produto: getProdutoById(item.produtoId),
        }))
        .filter((entry) => entry.produto !== undefined)
    : []

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />

      {/* 1. HERO EDITORIAL ASSIMÉTRICO — REVISTA NOTURNA */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Coluna principal (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span
                  className="size-2 rounded-full bg-positive"
                  aria-hidden="true"
                />
                <span>
                  {totalProdutos} fichas oficiais · Sem notas inventadas
                </span>
              </div>

              <h1 className="font-heading mt-5 text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                Compare o que importa. Escolha{" "}
                <span className="text-primary">sem errar.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Rankings objetivos, tabelas que mostram só o que muda e filtros
                inteligentes para decidir com clareza e conferir preço real no
                Mercado Livre, Amazon e Magalu.
              </p>

              {/* Busca principal */}
              <div className="mt-7 max-w-xl">
                <SearchForm
                  size="lg"
                  placeholder="Ex.: air fryer 5L, notebook para estudar, celular 5G, fone ANC..."
                  buttonLabel="Pesquisar"
                />
              </div>

              {/* Atalhos rápidos */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Em alta:
                </span>
                {HERO_SUGGESTIONS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-[34px] items-center rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground/90 transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Métricas reais sem invenção */}
              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Rankings
                  </dt>
                  <dd className="font-heading mt-1 text-2xl font-bold text-foreground tabular-nums">
                    {rankingsPublicados.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Produtos
                  </dt>
                  <dd className="font-heading mt-1 text-2xl font-bold text-foreground tabular-nums">
                    {totalProdutos}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Departamentos
                  </dt>
                  <dd className="font-heading mt-1 text-2xl font-bold text-foreground tabular-nums">
                    {departamentosAtivos.length}
                    <span className="text-sm font-medium text-muted-foreground">
                      /{totalDepartamentos}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Coluna editorial direita (5 cols) — Edição em Destaque */}
            {destaqueCapa && (
              <aside
                aria-label="Ranking em destaque na capa"
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 lg:col-span-5"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-primary"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Destaque da edição · Top {destaqueCapa.itens.length}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {destaqueCapa.atualizadoEm.split("-").reverse().join("/")}
                  </span>
                </div>

                <h2 className="font-heading mt-3 text-xl font-bold leading-snug text-foreground">
                  <Link
                    href={`/${destaqueCapa.categoriaSlug}/${destaqueCapa.slug}`}
                    className="hover:text-primary"
                  >
                    {destaqueCapa.titulo}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {destaqueCapa.subtitulo}
                </p>

                <ol className="mt-5 divide-y divide-border border-y border-border">
                  {top3Capa.map((entry) => (
                    <li
                      key={entry.produtoId}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                            entry.posicao === 1
                              ? "bg-primary text-primary-foreground"
                              : "bg-surface-elevated text-foreground"
                          }`}
                        >
                          #{entry.posicao}
                        </span>
                        <div className="min-w-0">
                          <Link
                            href={`/${destaqueCapa.categoriaSlug}/${destaqueCapa.slug}#produto-${entry.produtoId}`}
                            className="block truncate text-sm font-bold text-foreground hover:text-primary"
                          >
                            {entry.produto?.nome}
                          </Link>
                          <span className="block truncate text-xs text-muted-foreground">
                            {entry.seloPerfil}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/${destaqueCapa.categoriaSlug}/${destaqueCapa.slug}`}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Abrir ranking completo
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/explorar"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/70 hover:bg-surface-elevated"
                  >
                    <SlidersHorizontal
                      className="size-3.5 text-primary"
                      aria-hidden="true"
                    />
                    Filtrar tudo
                  </Link>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* 2. CATEGORIAS E DEPARTAMENTOS (FAIXA TONAL SUTIL) */}
      <section className="border-b border-border bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Índice do catálogo
              </span>
              <h2 className="font-heading mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Explore por categoria
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link
                href="/departamentos"
                className="text-primary hover:underline underline-offset-4"
              >
                Mapa de {totalDepartamentos} departamentos →
              </Link>
              <Link
                href="/categorias"
                className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
              >
                Ver todas as categorias
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.slice(0, 12).map((cat) => {
              const style = getCategoryStyle(cat.slug)
              const CatIcon = style.Icon
              const nRank = getRankingsPorCategoria(cat.slug).length
              const nGuia = getGuiasPorCategoria(cat.slug).length
              const nComp = getComparativosPorCategoria(cat.slug).length

              return (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  className="group flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/70"
                >
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${style.tint}`}
                  >
                    <CatIcon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-heading text-sm font-bold text-foreground group-hover:text-primary">
                      {cat.nome}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {cat.descricaoCurta}
                    </p>
                    <div className="mt-2 font-mono text-[10.5px] text-muted-foreground tabular-nums">
                      {nRank} {nRank === 1 ? "ranking" : "rankings"}
                      {nGuia > 0 ? ` · ${nGuia} guia${nGuia > 1 ? "s" : ""}` : ""}
                      {nComp > 0 ? ` · ${nComp} comp.` : ""}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {categorias.length > 12 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Mais departamentos:
                </span>
                {categorias.slice(12).map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    className="inline-flex min-h-[30px] items-center rounded-full border border-border bg-surface-subtle px-2.5 text-xs font-semibold text-foreground/90 transition-colors hover:border-primary hover:text-primary"
                  >
                    {cat.nome}
                  </Link>
                ))}
              </div>
              <Link
                href="/departamentos"
                className="shrink-0 text-xs font-bold text-primary hover:underline underline-offset-4"
              >
                Todos os {departamentosAtivos.length} departamentos →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. RANKINGS EM DESTAQUE */}
      <section className="mx-auto max-w-[1560px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[176px_minmax(0,1fr)_176px] xl:items-start">
          <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
            <AdSidebar className="xl:block" />
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Curadoria por ficha oficial
                </span>
                <h2 className="font-heading mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Rankings mais procurados
                </h2>
              </div>
              <Link
                href="/rankings"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                Ver todos os {rankingsPublicados.length} rankings
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rankingsDestaque.map((ranking) => (
                <RankingCard key={ranking.id} ranking={ranking} />
              ))}
            </div>

            <AdBanner slotKey="home_mid" />
          </div>

          <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
            <AdSidebar className="xl:block" />
          </aside>
        </div>
      </section>

      {/* 4. DESCOBERTA POR NECESSIDADE (FAIXA TONAL SUTIL) */}
      <section className="border-y border-border bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Atalhos práticos
              </span>
              <h2 className="font-heading mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Escolha pela sua necessidade
              </h2>
            </div>
            <Link
              href="/para"
              className="text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Ver todas as seleções por uso →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NECESSIDADES_HOME.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/70"
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                  <h3 className="font-heading mt-3 text-lg font-bold text-foreground group-hover:text-primary">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.descricao}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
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

      {/* 5. COMPARATIVOS, ORÇAMENTO E GUIAS (COMPOSIÇÃO EDITORIAL 2 COLUNAS) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Esquerda (7 cols): Comparativos A vs B & Comparações Múltiplas */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
                  <Scale className="size-5 text-primary" aria-hidden="true" />
                  Comparativos diretos
                </h2>
                <Link
                  href="/comparativos"
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Ver duelos A vs B →
                </Link>
              </div>

              <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
                {comparativos.slice(0, 4).map((comp) => (
                  <Link
                    key={comp.slug}
                    href={`/comparativos/${comp.slug}`}
                    className="group flex items-start justify-between gap-4 p-4 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-surface-elevated"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                        {comp.opcaoANome} vs {comp.opcaoBNome}
                      </span>
                      <div className="font-heading mt-1 text-base font-bold text-foreground group-hover:text-primary">
                        {comp.titulo}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {comp.resumo}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading flex items-center gap-2 text-xl font-bold text-foreground">
                  <SlidersHorizontal
                    className="size-5 text-positive"
                    aria-hidden="true"
                  />
                  Comparações múltiplas (3 a 5 modelos)
                </h2>
                <Link
                  href="/comparar"
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Ver todas →
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {comparacoesMultiplas.slice(0, 4).map((comp) => (
                  <Link
                    key={comp.slug}
                    href={`/comparar/${comp.slug}`}
                    className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/70"
                  >
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-positive">
                      {comp.produtoIds.length} modelos lado a lado
                    </span>
                    <div className="font-heading mt-1.5 text-sm font-bold text-foreground group-hover:text-primary">
                      {comp.titulo}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {comp.resumo}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Direita (5 cols): Guias de Compra + Orçamento + Kits */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading flex items-center gap-2 text-xl font-bold text-foreground">
                  <BookOpen
                    className="size-5 text-warning"
                    aria-hidden="true"
                  />
                  Guias de compra
                </h2>
                <Link
                  href="/guias"
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Todos os guias →
                </Link>
              </div>

              <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
                {guias.slice(0, 5).map((guia) => (
                  <li key={guia.slug}>
                    <Link
                      href={`/guias/${guia.slug}`}
                      className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-surface-elevated"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground group-hover:text-primary">
                          {guia.titulo}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                          Leitura · {guia.tempoLeituraMin} min
                        </div>
                      </div>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {orcamentos[0] && (
                <Link
                  href={`/orcamento/${orcamentos[0].slug}`}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/70"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-positive-soft text-positive">
                    <Wallet className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-positive">
                      Por orçamento
                    </div>
                    <div className="font-heading mt-0.5 text-sm font-bold text-foreground group-hover:text-primary">
                      {orcamentos[0].titulo}
                    </div>
                  </div>
                </Link>
              )}

              {selecoes[0] && (
                <Link
                  href={`/selecoes/${selecoes[0].slug}`}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/70"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-attention-soft text-attention">
                    <Gift className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-attention">
                      Kits & Presentes
                    </div>
                    <div className="font-heading mt-0.5 text-sm font-bold text-foreground group-hover:text-primary">
                      {selecoes[0].titulo}
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>

        <AdBanner slotKey="home_feed" />
      </section>

      {/* 6. MÉTODO TRANSPARENTE (SEM CLICHÊ SAAS — NUMERAÇÃO EDITORIAL) */}
      <section className="border-t border-border bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              Nosso método
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Independência editorial e zero número inventado
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border-t-2 border-primary pt-4">
              <span className="font-mono text-xs font-bold text-primary">
                01
              </span>
              <h3 className="font-heading mt-2 text-base font-bold text-foreground">
                Fichas técnicas oficiais
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Avaliamos especificações oficiais de fabricantes, recursos e
                compatibilidade — nunca inventamos estrelas, notas ou testes
                físicos em laboratório.
              </p>
            </div>

            <div className="border-t-2 border-positive pt-4">
              <span className="font-mono text-xs font-bold text-positive">
                02
              </span>
              <h3 className="font-heading mt-2 text-base font-bold text-foreground">
                Preço real direto na loja
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Como valores e estoques mudam o tempo todo, levamos você direto
                para conferir a oferta atual no Mercado Livre, Amazon e Magalu.
              </p>
            </div>

            <div className="border-t-2 border-warning pt-4">
              <span className="font-mono text-xs font-bold text-warning">
                03
              </span>
              <h3 className="font-heading mt-2 text-base font-bold text-foreground">
                Gratuito e transparente
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Links de afiliado podem gerar comissão sem nenhum custo extra
                para você, e blocos publicitários ficam sempre rotulados e
                separados dos botões de compra.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
