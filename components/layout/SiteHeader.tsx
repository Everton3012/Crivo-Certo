"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowRight,
  ChevronDown,
  Gamepad2,
  Home,
  LayoutGrid,
  Menu,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react"
import { BrandLogo } from "@/components/brand/BrandLogo"
import {
  SearchOverlay,
  type SearchIndexItem,
} from "@/components/search/SearchOverlay"
import { FOCUS_SEARCH_RESULTS_EVENT } from "@/components/search/SearchResultsFocus"
import { ThemeToggle } from "@/components/theme/ThemeToggle"
import { cn } from "@/lib/utils"

const PRIMARY_LINKS = [
  { href: "/explorar", label: "Explorar", showAt: "md" as const },
  { href: "/rankings", label: "Rankings", showAt: "md" as const },
  { href: "/comparar", label: "Comparar", showAt: "lg" as const },
  { href: "/guias", label: "Guias", showAt: "lg" as const },
]

const ACTIVE_DEPARTMENTS = [
  {
    slug: "tecnologia-e-eletronicos",
    nome: "Tecnologia e Eletrônicos",
    corIcone: "bg-accent text-accent-foreground",
    Icon: Smartphone,
    categorias: [
      { href: "/celulares", label: "Celulares 5G" },
      { href: "/informatica", label: "Notebooks e Informática" },
      { href: "/tecnologia", label: "Fones Bluetooth e Áudio" },
    ],
  },
  {
    slug: "casa-e-cozinha",
    nome: "Casa e Cozinha",
    corIcone: "bg-warning-soft text-warning",
    Icon: Home,
    categorias: [
      { href: "/casa-e-cozinha", label: "Air Fryers e Cafeteiras" },
      { href: "/eletrodomesticos", label: "Aspiradores Robôs e Casa" },
    ],
  },
  {
    slug: "games-e-entretenimento",
    nome: "Games e Periféricos",
    corIcone: "bg-positive-soft text-positive",
    Icon: Gamepad2,
    categorias: [
      { href: "/teclados", label: "Teclados Mecânicos" },
      { href: "/mouses", label: "Mouses para FPS" },
      { href: "/headsets", label: "Headsets Gamer" },
    ],
  },
]

const MORE_ACTIVE_DEPARTMENTS = [
  { href: "/departamentos/casa-decoracao-e-moveis", label: "Móveis & Colchões" },
  { href: "/departamentos/casa-inteligente-e-seguranca", label: "Casa Inteligente" },
  { href: "/departamentos/escritorio-e-estudos", label: "Escritório" },
  { href: "/departamentos/beleza-e-cuidados-pessoais", label: "Beleza" },
  { href: "/departamentos/saude-e-bem-estar", label: "Saúde" },
  { href: "/departamentos/moda-e-acessorios", label: "Moda Funcional" },
  { href: "/departamentos/esporte-e-lazer", label: "Esporte & Bikes" },
  { href: "/departamentos/automotivo", label: "Automotivo" },
  { href: "/departamentos/ferramentas-e-construcao", label: "Ferramentas" },
  { href: "/departamentos/pets", label: "Pets" },
  { href: "/departamentos/bebes-e-criancas", label: "Bebês" },
  { href: "/departamentos/viagem-e-mobilidade", label: "Viagem" },
  { href: "/departamentos/hobbies-e-criatividade", label: "Hobbies" },
  { href: "/departamentos/alimentos-e-bebidas", label: "Café & Térmicos" },
  { href: "/departamentos/equipamentos-profissionais", label: "Profissional" },
]

const QUICK_DISCOVERY_LINKS = [
  { href: "/para", label: "Por necessidade", desc: "Apartamento, home office e foco" },
  { href: "/orcamento", label: "Por orçamento", desc: "Econômico até avançado" },
  { href: "/comparativos", label: "Duelos A vs B", desc: "Dois modelos frente a frente" },
  { href: "/alternativas", label: "Alternativas", desc: "Opções a modelos famosos" },
  { href: "/selecoes", label: "Kits & Presentes", desc: "Volta às aulas, casa nova e mais" },
  { href: "/analises", label: "Fichas completas", desc: "Análises individuais oficiais" },
]

const SUGGESTION_CHIPS = [
  { label: "Air fryer", query: "air fryer" },
  { label: "Notebook estudo", query: "notebook" },
  { label: "Celular 5G", query: "5g" },
  { label: "Fone ANC", query: "anc" },
  { label: "Mouse leve", query: "mouse" },
]

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function HeaderSearchInput({
  searchItems,
  compact = false,
  onNavigate,
}: {
  searchItems: SearchIndexItem[]
  compact?: boolean
  onNavigate?: () => void
}) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  const matches = useMemo(() => {
    const clean = normalizeText(query)
    if (!clean) return []
    const tokens = clean.split(/\s+/).filter(Boolean)
    return searchItems
      .filter((item) => {
        const hay = normalizeText(`${item.titulo} ${item.tipo} ${item.detalhe}`)
        return tokens.every((t) => hay.includes(t))
      })
      .slice(0, 6)
  }, [searchItems, query])

  const submitSearch = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) {
      setOpen(true)
      inputRef.current?.focus()
      return
    }
    setOpen(false)
    inputRef.current?.blur()
    onNavigate?.()
    if (
      typeof window !== "undefined" &&
      window.location.pathname === "/buscar" &&
      new URLSearchParams(window.location.search).get("q")?.trim() === trimmed
    ) {
      window.dispatchEvent(new CustomEvent(FOCUS_SEARCH_RESULTS_EVENT))
      return
    }
    router.push(`/buscar?q=${encodeURIComponent(trimmed)}#resultados-busca`)
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          submitSearch(query)
        }}
        className={cn(
          "flex w-full items-center rounded-xl border border-border bg-surface-subtle transition-all focus-within:border-primary focus-within:bg-card focus-within:ring-2 focus-within:ring-primary/20",
          compact ? "h-11 pl-3 pr-1.5" : "h-10 pl-3.5 pr-1.5"
        )}
      >
        <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          placeholder="Buscar produto, marca ou categoria..."
          aria-label="Buscar produtos, rankings e guias"
          className="h-full w-full min-w-0 bg-transparent px-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Pesquisar"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-primary px-3 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Buscar
        </button>
      </form>

      {open && (
        <div className="absolute right-0 left-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl">
          {!query.trim() ? (
            <div className="p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                Buscas populares
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {SUGGESTION_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setQuery(chip.query)
                      submitSearch(chip.query)
                    }}
                    className="inline-flex min-h-[34px] items-center rounded-full border border-border bg-surface-subtle px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 border-t border-border pt-2.5">
                <Link
                  href="/explorar"
                  onClick={() => {
                    setOpen(false)
                    onNavigate?.()
                  }}
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-primary hover:bg-accent"
                >
                  <span>Abrir catálogo completo com filtros inteligentes</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-2">
              {matches.length > 0 ? (
                <ul className="divide-y divide-border/70">
                  {matches.map((item) => (
                    <li key={`${item.tipo}-${item.href}-${item.titulo}`}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setOpen(false)
                          onNavigate?.()
                        }}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition-colors hover:bg-surface-elevated"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                            {item.tipo}
                          </span>
                          <div className="truncate text-sm font-semibold text-foreground">
                            {item.titulo}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {item.detalhe}
                          </div>
                        </div>
                        <ArrowRight
                          className="size-3.5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-2 text-xs text-muted-foreground">
                  Pressione Enter para buscar &ldquo;{query.trim()}&rdquo; nas
                  especificações completas.
                </p>
              )}
              <button
                type="button"
                onClick={() => submitSearch(query)}
                className="mt-1 flex w-full items-center justify-between rounded-xl bg-accent px-3 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span className="truncate">
                  Ver todos os resultados para &ldquo;{query.trim()}&rdquo;
                </span>
                <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function SiteHeader({
  searchItems = [],
}: {
  searchItems?: SearchIndexItem[]
}) {
  const pathname = usePathname()
  const [deptsOpen, setDeptsOpen] = useState(false)
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setDeptsOpen(false)
        setMobileMenuOpen(false)
        setSearchOverlayOpen(true)
      } else if (e.key === "Escape") {
        setDeptsOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const closeAll = () => {
    setDeptsOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        {/* Linha principal (Desktop, Tablet e topo do Mobile) */}
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            aria-current={pathname === "/" ? "page" : undefined}
            className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <BrandLogo
              variant="horizontal"
              className="hidden lg:inline-flex"
            />
            <BrandLogo
              variant="compact"
              className="lg:hidden"
            />
          </Link>

          {/* Barra de busca SEMPRE VISÍVEL em Tablet e Desktop (md+) */}
          <div className="hidden min-w-0 flex-1 max-w-md md:block">
            <HeaderSearchInput searchItems={searchItems} onNavigate={closeAll} />
          </div>

          {/* Navegação principal limpa (md+) */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 md:flex"
          >
            <button
              type="button"
              onClick={() => setDeptsOpen((prev) => !prev)}
              aria-expanded={deptsOpen}
              aria-controls="dropdown-departamentos"
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                deptsOpen
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground/85 hover:bg-surface-elevated hover:text-foreground"
              )}
            >
              <LayoutGrid className="size-4 text-primary" aria-hidden="true" />
              <span>Departamentos</span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-150",
                  deptsOpen ? "rotate-180" : ""
                )}
                aria-hidden="true"
              />
            </button>

            {PRIMARY_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAll}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[40px] items-center rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    link.showAt === "lg" ? "hidden lg:inline-flex" : "",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground/85 hover:bg-surface-elevated hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}

            <ThemeToggle className="ml-1" />
          </nav>

          {/* Ações mobile/tablet (< lg) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <Link
              href="/explorar"
              onClick={closeAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-elevated md:hidden"
            >
              <SlidersHorizontal className="size-3.5 text-primary" aria-hidden="true" />
              <span>Filtros</span>
            </Link>
            <ThemeToggle className="md:hidden" />
            <button
              type="button"
              onClick={() => {
                setDeptsOpen(false)
                setMobileMenuOpen((prev) => !prev)
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-panel"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Busca SEMPRE VISÍVEL no Mobile (< md, 320px–767px) */}
        <div className="border-t border-border/70 bg-background px-4 py-2 md:hidden">
          <HeaderSearchInput
            searchItems={searchItems}
            compact
            onNavigate={closeAll}
          />
        </div>

        {/* Painel limpo de Departamentos e Atalhos (md+) */}
        {deptsOpen && (
          <div
            id="dropdown-departamentos"
            className="hidden border-t border-border bg-card shadow-2xl md:block"
          >
            <div className="mx-auto max-w-6xl px-6 py-6">
              <div className="grid grid-cols-12 gap-6">
                {/* Departamentos Ativos */}
                <div className="col-span-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      18 departamentos ativos com catálogo publicado
                    </span>
                    <Link
                      href="/departamentos"
                      onClick={closeAll}
                      className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                    >
                      Ver mapa dos 18 departamentos →
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {ACTIVE_DEPARTMENTS.map((dept) => {
                      const DeptIcon = dept.Icon
                      return (
                        <div
                          key={dept.slug}
                          className="rounded-2xl border border-border bg-surface-subtle p-4"
                        >
                          <Link
                            href={`/departamentos/${dept.slug}`}
                            onClick={closeAll}
                            className="group flex items-center gap-2.5"
                          >
                            <span
                              className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl ${dept.corIcone}`}
                            >
                              <DeptIcon className="size-4" aria-hidden="true" />
                            </span>
                            <span className="font-heading text-sm font-bold text-foreground group-hover:text-primary">
                              {dept.nome}
                            </span>
                          </Link>

                          <ul className="mt-3 space-y-1.5 border-t border-border pt-3">
                            {dept.categorias.map((cat) => (
                              <li key={cat.href}>
                                <Link
                                  href={cat.href}
                                  onClick={closeAll}
                                  className="block rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
                                >
                                  {cat.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-4 rounded-2xl border border-border bg-surface-subtle p-3.5">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Mais departamentos ativos
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {MORE_ACTIVE_DEPARTMENTS.map((dept) => (
                        <Link
                          key={dept.href}
                          href={dept.href}
                          onClick={closeAll}
                          className="inline-flex min-h-[30px] items-center rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground/90 transition-colors hover:border-primary hover:text-primary"
                        >
                          {dept.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Descubra por objetivo */}
                <div className="col-span-4 border-l border-border pl-6">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Escolha do seu jeito
                  </span>
                  <ul className="mt-3 space-y-1">
                    {QUICK_DISCOVERY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="group flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-surface-elevated"
                        >
                          <div>
                            <div className="text-sm font-semibold text-foreground group-hover:text-primary">
                              {item.label}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {item.desc}
                            </div>
                          </div>
                          <ArrowRight
                            className="size-3.5 shrink-0 text-muted-foreground group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Drawer Mobile & Tablet (< lg) */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu-panel"
            className="max-h-[75vh] overflow-y-auto border-t border-border bg-card px-4 py-5 shadow-2xl lg:hidden"
          >
            <div className="space-y-6">
              {/* Atalhos Principais */}
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Navegação rápida
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {[
                    { href: "/explorar", label: "Explorar filtros" },
                    { href: "/departamentos", label: "Departamentos" },
                    { href: "/rankings", label: "Rankings Top" },
                    { href: "/comparar", label: "Comparar modelos" },
                    { href: "/guias", label: "Guias de compra" },
                    { href: "/para", label: "Por necessidade" },
                    { href: "/orcamento", label: "Por orçamento" },
                    { href: "/selecoes", label: "Kits & Presentes" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className={cn(
                        "flex min-h-[44px] items-center justify-center rounded-xl border px-3 text-center text-sm font-semibold transition-colors",
                        isActivePath(pathname, item.href)
                          ? "border-primary bg-accent text-accent-foreground"
                          : "border-border bg-surface-subtle text-foreground hover:border-primary/60"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Departamentos Ativos */}
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Departamentos ativos
                </div>
                <div className="mt-2.5 space-y-3">
                  {ACTIVE_DEPARTMENTS.map((dept) => {
                    const DeptIcon = dept.Icon
                    return (
                      <div
                        key={dept.slug}
                        className="rounded-2xl border border-border bg-surface-subtle p-3.5"
                      >
                        <Link
                          href={`/departamentos/${dept.slug}`}
                          onClick={closeAll}
                          className="flex items-center gap-2.5"
                        >
                          <span
                            className={`inline-flex size-8 items-center justify-center rounded-lg ${dept.corIcone}`}
                          >
                            <DeptIcon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="font-heading text-sm font-bold text-foreground">
                            {dept.nome}
                          </span>
                        </Link>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {dept.categorias.map((cat) => (
                            <Link
                              key={cat.href}
                              href={cat.href}
                              onClick={closeAll}
                              className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground/85 hover:border-primary hover:text-primary"
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-3 rounded-2xl border border-border bg-surface-subtle p-3.5">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Outros 15 departamentos ativos
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {MORE_ACTIVE_DEPARTMENTS.map((dept) => (
                      <Link
                        key={dept.href}
                        href={dept.href}
                        onClick={closeAll}
                        className="inline-flex min-h-[34px] items-center rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground/90 hover:border-primary hover:text-primary"
                      >
                        {dept.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay
        open={searchOverlayOpen}
        onClose={() => setSearchOverlayOpen(false)}
        items={searchItems}
      />
    </>
  )
}
