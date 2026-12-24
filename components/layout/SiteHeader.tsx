"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, Search, X } from "lucide-react"
import { BrandLogo } from "@/components/brand/BrandLogo"
import { SearchForm } from "@/components/search/SearchForm"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/rankings", label: "Rankings" },
  { href: "/guias", label: "Guias" },
  { href: "/comparativos", label: "Comparativos" },
  { href: "/politica-editorial", label: "Metodologia" },
]

const CATEGORY_LINKS = [
  { href: "/casa-e-cozinha", label: "Casa e Cozinha" },
  { href: "/celulares", label: "Celulares" },
  { href: "/informatica", label: "Informática" },
  { href: "/tecnologia", label: "Tecnologia e Áudio" },
  { href: "/eletrodomesticos", label: "Eletrodomésticos" },
  { href: "/teclados", label: "Teclados" },
  { href: "/mouses", label: "Mouses" },
  { href: "/headsets", label: "Headsets" },
]

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [tabletSearchOpen, setTabletSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DFD5] bg-[#FAF8F4]/95 shadow-2xs backdrop-blur-xs">
      {/* Camada 1: Marca, Busca e Navegação Principal */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
        >
          <BrandLogo variant="primary" tone="light" className="hidden sm:inline-flex" />
          <BrandLogo variant="compact" tone="light" className="sm:hidden" />
        </Link>

        {/* Busca inline no desktop (lg+) */}
        <div className="hidden max-w-sm flex-1 lg:block">
          <SearchForm
            placeholder="Buscar air fryer, celular, notebook..."
            size="sm"
          />
        </div>

        {/* Navegação principal (md+) + botão de busca dedicado no tablet (768–1023px) */}
        <div className="hidden items-center gap-1 md:flex">
          <nav aria-label="Navegação principal" className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]",
                    active
                      ? "bg-[#E8F2F4] font-semibold text-[#0F4C5C]"
                      : "text-[#2C363F] hover:bg-[#F2EFE9] hover:text-[#0F4C5C]"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* P0-1: Acesso visível à busca entre 768px e 1023px */}
          <button
            type="button"
            onClick={() => setTabletSearchOpen((prev) => !prev)}
            aria-expanded={tabletSearchOpen}
            aria-controls="tablet-search-drawer"
            aria-label={tabletSearchOpen ? "Fechar busca" : "Abrir busca"}
            className={cn(
              "ml-1 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] lg:hidden",
              tabletSearchOpen
                ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                : "border-[#D9D2C6] bg-white text-[#182026] hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
            )}
          >
            {tabletSearchOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Search className="size-4" aria-hidden="true" />
            )}
            <span>Buscar</span>
          </button>
        </div>

        {/* Controles mobile (<768px) com alvos de toque 44x44px (P0-3) */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            href="/buscar"
            aria-label="Ir para busca"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[#D9D2C6] bg-white text-[#182026] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
          >
            <Search className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[#D9D2C6] bg-white text-[#182026] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
          >
            {menuOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Gaveta de busca para tablet (768px–1023px) */}
      {tabletSearchOpen && (
        <div
          id="tablet-search-drawer"
          className="hidden border-t border-[#E5DFD5] bg-white px-6 py-3 md:block lg:hidden"
        >
          <div className="mx-auto max-w-2xl">
            <SearchForm
              autoFocus
              placeholder="Buscar air fryer, celular, notebook ou guia..."
              size="sm"
            />
          </div>
        </div>
      )}

      {/* Camada 2: Barra Rápida de Categorias com destaque de rota ativa e indicador de rolagem */}
      <div className="relative border-t border-[#E5DFD5] bg-[#F2EFE9]">
        <nav
          aria-label="Categorias em destaque"
          className="no-scrollbar mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-1 pr-10 sm:px-6 lg:pr-6"
        >
          {CATEGORY_LINKS.map((cat) => {
            const active = isActivePath(pathname, cat.href)
            return (
              <Link
                key={cat.href}
                href={cat.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[38px] shrink-0 items-center rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]",
                  active
                    ? "bg-[#0F4C5C] text-white shadow-2xs"
                    : "text-[#3B4752] hover:bg-white hover:text-[#0F4C5C]"
                )}
              >
                {cat.label}
              </Link>
            )
          })}
          <Link
            href="/categorias"
            aria-current={pathname === "/categorias" ? "page" : undefined}
            className={cn(
              "inline-flex min-h-[38px] shrink-0 items-center rounded-md px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]",
              pathname === "/categorias"
                ? "bg-[#0F4C5C] text-white"
                : "text-[#0F4C5C] hover:bg-white"
            )}
          >
            Ver todas →
          </Link>
        </nav>
        {/* Fade de rolagem horizontal para mobile/tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F2EFE9] via-[#F2EFE9]/80 to-transparent lg:hidden"
        />
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E5DFD5] bg-white px-4 py-4 shadow-md md:hidden"
        >
          <SearchForm placeholder="Buscar produto ou guia..." size="sm" />
          <nav
            aria-label="Navegação mobile"
            className="mt-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#E8F2F4] text-[#0F4C5C]"
                      : "text-[#182026] hover:bg-[#F2EFE9]"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/categorias"
              aria-current={pathname === "/categorias" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F4C5C] hover:bg-[#E8F2F4]"
            >
              Todas as categorias
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
