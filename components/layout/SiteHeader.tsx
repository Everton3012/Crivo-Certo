"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, Search, X } from "lucide-react"
import { SearchForm } from "@/components/search/SearchForm"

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

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-2xs backdrop-blur-xs">
      {/* Camada 1: Marca, Busca e Navegação Principal */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-teal-700 text-sm font-extrabold tracking-tight text-white shadow-xs">
            AM
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight">
              Afiliados ML
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Rankings e Guias · Brasil
            </span>
          </span>
        </Link>

        <div className="hidden max-w-sm flex-1 lg:block">
          <SearchForm placeholder="Buscar air fryer, celular, notebook..." size="sm" />
        </div>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-teal-800"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            href="/buscar"
            aria-label="Ir para busca"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            <Search className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            {menuOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Camada 2: Barra Rápida de Categorias */}
      <div className="border-t border-slate-100 bg-slate-50/90">
        <nav
          aria-label="Categorias em destaque"
          className="no-scrollbar mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6"
        >
          {CATEGORY_LINKS.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-teal-800 hover:shadow-2xs"
            >
              {cat.label}
            </Link>
          ))}
          <Link
            href="/categorias"
            className="shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold text-teal-800 hover:bg-white"
          >
            Ver todas →
          </Link>
        </nav>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <SearchForm placeholder="Buscar produto ou guia..." size="sm" />
          <nav
            aria-label="Navegação mobile"
            className="mt-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/categorias"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50"
            >
              Todas as categorias
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
