"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react"
import { BrandLogo } from "@/components/brand/BrandLogo"
import {
  SearchOverlay,
  type SearchIndexItem,
} from "@/components/search/SearchOverlay"
import { cn } from "@/lib/utils"

const PRIMARY_LINKS = [
  { href: "/rankings", label: "Rankings" },
  { href: "/comparativos", label: "Comparativos" },
  { href: "/guias", label: "Guias" },
]

const CATEGORY_GROUPS = [
  {
    group: "Casa & Cozinha",
    items: [
      { href: "/casa-e-cozinha", label: "Casa e Cozinha" },
      { href: "/eletrodomesticos", label: "Eletrodomésticos" },
    ],
  },
  {
    group: "Tech & Mobile",
    items: [
      { href: "/celulares", label: "Celulares" },
      { href: "/informatica", label: "Informática" },
      { href: "/tecnologia", label: "Tecnologia e Áudio" },
    ],
  },
  {
    group: "Setup & Periféricos",
    items: [
      { href: "/teclados", label: "Teclados" },
      { href: "/mouses", label: "Mouses" },
      { href: "/headsets", label: "Headsets" },
    ],
  },
]

const NEED_DISCOVERY = [
  {
    label: "Apartamento pequeno (cozinha & limpeza)",
    detail: "Dimensões compactas e robô de 7 cm",
    href: "/para/apartamento-pequeno-cozinha-e-limpeza",
  },
  {
    label: "Estudar e trabalhar em casa com foco",
    detail: "Notebook Full HD + headphone ANC",
    href: "/para/estudar-e-trabalhar-em-casa-com-foco",
  },
  {
    label: "Escolher por patamar de investimento",
    detail: "Entrada → Intermediário → Avançado",
    href: "/orcamento",
  },
  {
    label: "Alternativas a modelos famosos",
    detail: "Delta técnico: o que iguala e o que muda",
    href: "/alternativas",
  },
  {
    label: "Comparar 3 a 5 modelos lado a lado",
    detail: "Matriz com filtro de diferenças",
    href: "/comparar",
  },
  {
    label: "Seleções sazonais e kits prontos",
    detail: "Volta às aulas e casa nova",
    href: "/selecoes",
  },
]

const EDITORIAL_LINKS = [
  { href: "/explorar", label: "Explorar catálogo (filtros)" },
  { href: "/departamentos", label: "Departamentos & taxonomia" },
  { href: "/rankings", label: "Rankings Top 10 & Top 5" },
  { href: "/comparar", label: "Comparações múltiplas" },
  { href: "/comparativos", label: "Comparações A vs B" },
  { href: "/para", label: "Por necessidade real" },
  { href: "/orcamento", label: "Por patamar técnico" },
  { href: "/alternativas", label: "Alternativas a populares" },
  { href: "/analises", label: "Análises individuais" },
  { href: "/selecoes", label: "Seleções editoriais" },
  { href: "/guias", label: "Guias de compra" },
  { href: "/categorias", label: "Todas as categorias" },
  { href: "/politica-editorial", label: "Metodologia e critérios" },
]

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader({
  searchItems = [],
}: {
  searchItems?: SearchIndexItem[]
}) {
  const pathname = usePathname()
  const [exploreOpen, setExploreOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<"categorias" | "necessidades" | "editorial">("categorias")

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setExploreOpen(false)
        setMobileMenuOpen(false)
        setSearchOpen(true)
      } else if (e.key === "Escape") {
        setExploreOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const closeAll = () => {
    setExploreOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#111111] bg-[#F7F5F0]/96 backdrop-blur-xs">
        {/* Camada única limpa de 56px */}
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              onClick={closeAll}
              aria-current={pathname === "/" ? "page" : undefined}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0]"
            >
              <BrandLogo
                variant="horizontal"
                tone="light"
                className="hidden sm:inline-flex"
              />
              <BrandLogo
                variant="compact"
                tone="light"
                className="sm:hidden"
              />
            </Link>

            {/* Navegação principal (md+): Explorar + links diretos sem poluição */}
            <nav
              aria-label="Navegação principal"
              className="hidden items-center gap-1 md:flex"
            >
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-expanded={exploreOpen}
                aria-controls="mega-panel-explorar"
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]",
                  exploreOpen
                    ? "bg-[#111111] text-[#F7F5F0]"
                    : "text-[#111111] hover:text-[#A63429]"
                )}
              >
                <span>Explorar</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-150",
                    exploreOpen ? "rotate-180" : ""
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
                      "inline-flex min-h-[40px] items-center px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]",
                      link.href === "/guias" ? "hidden lg:inline-flex" : "",
                      active
                        ? "font-semibold text-[#A63429] underline decoration-2 underline-offset-[18px]"
                        : "font-medium text-[#222220] hover:text-[#A63429]"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Ações à direita: Busca acessível em TODAS as larguras (320px–1440px) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                closeAll()
                setSearchOpen(true)
              }}
              aria-label="Abrir busca no acervo"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-[#111111] bg-white px-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F7F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429] sm:min-h-[38px] sm:px-3.5"
            >
              <Search className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="font-mono-tech hidden border border-current/25 px-1.5 py-0.5 text-[10px] opacity-70 lg:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                setExploreOpen(false)
                setMobileMenuOpen((prev) => !prev)
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer-explorar"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center border border-[#111111] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F7F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mega-Painel Explorar (Desktop / Tablet md+) */}
        {exploreOpen && (
          <div
            id="mega-panel-explorar"
            className="hidden border-t border-[#111111] bg-[#F7F5F0] md:block"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-12 gap-0 px-6 py-7">
              {/* Coluna 1: Por Departamento & Categoria */}
              <div className="col-span-4 border-r border-[#D6D1C7] pr-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="rubric text-[#A63429]">
                    01 · Departamentos & categorias
                  </div>
                  <Link
                    href="/departamentos"
                    onClick={closeAll}
                    className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#52504B] hover:text-[#111111]"
                  >
                    Ver todos →
                  </Link>
                </div>
                <div className="mt-4 space-y-4">
                  {CATEGORY_GROUPS.map((group) => (
                    <div key={group.group}>
                      <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
                        {group.group}
                      </div>
                      <ul className="mt-1.5 space-y-1">
                        {group.items.map((cat) => {
                          const active = isActivePath(pathname, cat.href)
                          return (
                            <li key={cat.href}>
                              <Link
                                href={cat.href}
                                onClick={closeAll}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "inline-flex py-0.5 text-sm transition-colors hover:text-[#A63429]",
                                  active
                                    ? "font-semibold text-[#A63429]"
                                    : "text-[#111111]"
                                )}
                              >
                                {cat.label}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna 2: Por Necessidade (Descoberta Direção B) */}
              <div className="col-span-5 border-r border-[#D6D1C7] px-6">
                <div className="rubric text-[#A63429]">
                  02 · Por necessidade real
                </div>
                <ul className="mt-4 divide-y divide-[#D6D1C7]">
                  {NEED_DISCOVERY.map((need) => (
                    <li key={need.href}>
                      <Link
                        href={need.href}
                        onClick={closeAll}
                        className="group flex items-center justify-between gap-3 py-2.5 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-[#111111] group-hover:text-[#A63429]">
                            {need.label}
                          </div>
                          <div className="text-xs text-[#52504B]">
                            {need.detail}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-[#52504B] group-hover:text-[#A63429]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coluna 3: Formatos e Metodologia */}
              <div className="col-span-3 flex flex-col justify-between pl-6">
                <div>
                  <div className="rubric text-[#A63429]">
                    03 · Formatos & acervo
                  </div>
                  <ul className="mt-4 space-y-2">
                    {EDITORIAL_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="text-sm font-medium text-[#111111] transition-colors hover:text-[#A63429] hover:underline underline-offset-4"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#D6D1C7] pt-3 text-xs leading-relaxed text-[#52504B]">
                  Avaliações técnicas baseadas exclusivamente em especificações
                  oficiais dos fabricantes — sem notas ou preços inventados.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Drawer Mobile com abas limpas (<768px) */}
        {mobileMenuOpen && (
          <div
            id="mobile-drawer-explorar"
            className="border-t border-[#111111] bg-[#F7F5F0] md:hidden"
          >
            <div
              role="tablist"
              aria-label="Seções do menu"
              className="grid grid-cols-3 border-b border-[#D6D1C7]"
            >
              {(
                [
                  { id: "categorias", label: "Categorias" },
                  { id: "necessidades", label: "Necessidades" },
                  { id: "editorial", label: "Acervo" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={mobileTab === tab.id}
                  onClick={() => setMobileTab(tab.id)}
                  className={cn(
                    "font-mono-tech min-h-[44px] text-[11px] uppercase tracking-[0.08em] transition-colors",
                    mobileTab === tab.id
                      ? "bg-[#111111] font-semibold text-[#F7F5F0]"
                      : "text-[#52504B] hover:text-[#111111]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="max-h-[68vh] overflow-y-auto px-4 py-4">
              {mobileTab === "categorias" && (
                <div className="space-y-4">
                  {CATEGORY_GROUPS.map((group) => (
                    <div key={group.group}>
                      <div className="rubric text-[#A63429]">{group.group}</div>
                      <ul className="mt-1.5 divide-y divide-[#D6D1C7] border-y border-[#D6D1C7]">
                        {group.items.map((cat) => (
                          <li key={cat.href}>
                            <Link
                              href={cat.href}
                              onClick={closeAll}
                              className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#111111]"
                            >
                              <span>{cat.label}</span>
                              <ArrowUpRight className="size-3.5 text-[#52504B]" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {mobileTab === "necessidades" && (
                <ul className="divide-y divide-[#D6D1C7] border-y border-[#D6D1C7]">
                  {NEED_DISCOVERY.map((need) => (
                    <li key={need.href}>
                      <Link
                        href={need.href}
                        onClick={closeAll}
                        className="flex min-h-[52px] items-center justify-between gap-3 py-2.5"
                      >
                        <div>
                          <div className="text-sm font-medium text-[#111111]">
                            {need.label}
                          </div>
                          <div className="text-xs text-[#52504B]">
                            {need.detail}
                          </div>
                        </div>
                        <ArrowUpRight className="size-3.5 shrink-0 text-[#A63429]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {mobileTab === "editorial" && (
                <ul className="divide-y divide-[#D6D1C7] border-y border-[#D6D1C7]">
                  {EDITORIAL_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#111111]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="size-3.5 text-[#52504B]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </header>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={searchItems}
      />
    </>
  )
}
