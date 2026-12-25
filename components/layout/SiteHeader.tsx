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
    corIcone: "bg-[#EFF6FF] text-[#2563EB]",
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
    corIcone: "bg-[#FFF1EE] text-[#C2410C]",
    Icon: Home,
    categorias: [
      { href: "/casa-e-cozinha", label: "Air Fryers e Cafeteiras" },
      { href: "/eletrodomesticos", label: "Aspiradores Robôs e Casa" },
    ],
  },
  {
    slug: "games-e-entretenimento",
    nome: "Games e Periféricos",
    corIcone: "bg-[#F0FDF4] text-[#15803D]",
    Icon: Gamepad2,
    categorias: [
      { href: "/teclados", label: "Teclados Mecânicos" },
      { href: "/mouses", label: "Mouses para FPS" },
      { href: "/headsets", label: "Headsets Gamer" },
    ],
  },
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
    setOpen(false)
    onNavigate?.()
    router.push(trimmed ? `/buscar?q=${encodeURIComponent(trimmed)}` : "/buscar")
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
          "flex w-full items-center rounded-xl border border-slate-200 bg-[#F8FAFC] transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2563EB]/20",
          compact ? "h-11 pl-3 pr-1.5" : "h-10 pl-3.5 pr-1.5"
        )}
      >
        <Search className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          placeholder="Buscar produto, marca ou categoria..."
          aria-label="Buscar produtos, rankings e guias"
          className="h-full w-full min-w-0 bg-transparent px-2.5 text-sm text-[#1F2937] placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Pesquisar"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          Buscar
        </button>
      </form>

      {open && (
        <div className="absolute right-0 left-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          {!query.trim() ? (
            <div className="p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Sparkles className="size-3.5 text-[#2563EB]" aria-hidden="true" />
                Buscas populares
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUGGESTION_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setQuery(chip.query)
                      submitSearch(chip.query)
                    }}
                    className="inline-flex min-h-[34px] items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 border-t border-slate-100 pt-2.5">
                <Link
                  href="/explorar"
                  onClick={() => {
                    setOpen(false)
                    onNavigate?.()
                  }}
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                >
                  <span>Abrir catálogo completo com filtros inteligentes</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-2">
              {matches.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                  {matches.map((item) => (
                    <li key={`${item.tipo}-${item.href}-${item.titulo}`}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setOpen(false)
                          onNavigate?.()
                        }}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition-colors hover:bg-[#F8FAFC]"
                      >
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold text-[#2563EB]">
                            {item.tipo}
                          </span>
                          <div className="truncate text-sm font-semibold text-[#1F2937]">
                            {item.titulo}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {item.detalhe}
                          </div>
                        </div>
                        <ArrowRight
                          className="size-3.5 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-2 text-xs text-slate-500">
                  Pressione Enter para buscar &ldquo;{query.trim()}&rdquo; nas
                  especificações completas.
                </p>
              )}
              <button
                type="button"
                onClick={() => submitSearch(query)}
                className="mt-1 flex w-full items-center justify-between rounded-xl bg-[#EFF6FF] px-3 py-2.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE]"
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
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-2xs backdrop-blur-xs">
        {/* Linha principal (Desktop, Tablet e topo do Mobile) */}
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            aria-current={pathname === "/" ? "page" : undefined}
            className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <BrandLogo
              variant="horizontal"
              tone="light"
              className="hidden lg:inline-flex"
            />
            <BrandLogo
              variant="compact"
              tone="light"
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
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
                deptsOpen
                  ? "bg-[#EFF6FF] text-[#1D4ED8]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#1F2937]"
              )}
            >
              <LayoutGrid className="size-4 text-[#2563EB]" aria-hidden="true" />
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
                    "inline-flex min-h-[40px] items-center rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
                    link.showAt === "lg" ? "hidden lg:inline-flex" : "",
                    active
                      ? "bg-[#EFF6FF] text-[#1D4ED8]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#1F2937]"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Ações mobile/tablet (< lg) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <Link
              href="/explorar"
              onClick={closeAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] md:hidden"
            >
              <SlidersHorizontal className="size-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>Filtros</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setDeptsOpen(false)
                setMobileMenuOpen((prev) => !prev)
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-panel"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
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
        <div className="border-t border-slate-100 bg-white px-4 py-2 md:hidden">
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
            className="hidden border-t border-slate-200 bg-white shadow-xl md:block"
          >
            <div className="mx-auto max-w-6xl px-6 py-6">
              <div className="grid grid-cols-12 gap-6">
                {/* Departamentos Ativos */}
                <div className="col-span-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Departamentos ativos com catálogo publicado
                    </span>
                    <Link
                      href="/departamentos"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4"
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
                          className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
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
                            <span className="font-heading text-sm font-bold text-[#1F2937] group-hover:text-[#2563EB]">
                              {dept.nome}
                            </span>
                          </Link>

                          <ul className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-3">
                            {dept.categorias.map((cat) => (
                              <li key={cat.href}>
                                <Link
                                  href={cat.href}
                                  onClick={closeAll}
                                  className="block rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-white hover:text-[#2563EB]"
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
                </div>

                {/* Descubra por objetivo */}
                <div className="col-span-4 border-l border-slate-200 pl-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Escolha do seu jeito
                  </span>
                  <ul className="mt-3 space-y-1">
                    {QUICK_DISCOVERY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="group flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F8FAFC]"
                        >
                          <div>
                            <div className="text-sm font-semibold text-[#1F2937] group-hover:text-[#2563EB]">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500">
                              {item.desc}
                            </div>
                          </div>
                          <ArrowRight
                            className="size-3.5 shrink-0 text-slate-400 group-hover:text-[#2563EB]"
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
            className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-5 shadow-xl lg:hidden"
          >
            <div className="space-y-6">
              {/* Atalhos Principais */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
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
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-slate-200 bg-[#F8FAFC] text-[#1F2937] hover:border-[#2563EB]"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Departamentos Ativos */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Departamentos ativos
                </div>
                <div className="mt-2.5 space-y-3">
                  {ACTIVE_DEPARTMENTS.map((dept) => {
                    const DeptIcon = dept.Icon
                    return (
                      <div
                        key={dept.slug}
                        className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5"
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
                          <span className="font-heading text-sm font-bold text-[#1F2937]">
                            {dept.nome}
                          </span>
                        </Link>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {dept.categorias.map((cat) => (
                            <Link
                              key={cat.href}
                              href={cat.href}
                              onClick={closeAll}
                              className="inline-flex min-h-[36px] items-center rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#1D4ED8]"
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )
                  })}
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
