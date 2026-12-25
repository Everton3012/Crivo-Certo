import Image from "next/image"
import {
  Headphones,
  Home,
  Keyboard,
  Laptop,
  Mic,
  Mouse,
  Package,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type CategoryTheme = {
  label: string
  surface: string
  badgeBg: string
  badgeText: string
  iconColor: string
  Icon: typeof Package
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "casa-e-cozinha": {
    label: "Casa & Cozinha",
    surface: "bg-[#FFF1EE] border-orange-200/80",
    badgeBg: "bg-white/90 text-[#C2410C]",
    badgeText: "text-[#C2410C]",
    iconColor: "text-[#F97360]",
    Icon: UtensilsCrossed,
  },
  eletrodomesticos: {
    label: "Casa Inteligente",
    surface: "bg-[#F0FDF4] border-emerald-200/80",
    badgeBg: "bg-white/90 text-[#15803D]",
    badgeText: "text-[#15803D]",
    iconColor: "text-[#16A34A]",
    Icon: Home,
  },
  celulares: {
    label: "Celulares",
    surface: "bg-[#EFF6FF] border-blue-200/80",
    badgeBg: "bg-white/90 text-[#1D4ED8]",
    badgeText: "text-[#1D4ED8]",
    iconColor: "text-[#2563EB]",
    Icon: Smartphone,
  },
  informatica: {
    label: "Informática",
    surface: "bg-indigo-50/80 border-indigo-200/80",
    badgeBg: "bg-white/90 text-indigo-700",
    badgeText: "text-indigo-700",
    iconColor: "text-[#2563EB]",
    Icon: Laptop,
  },
  tecnologia: {
    label: "Áudio & Tech",
    surface: "bg-sky-50/80 border-sky-200/80",
    badgeBg: "bg-white/90 text-sky-800",
    badgeText: "text-sky-800",
    iconColor: "text-sky-600",
    Icon: Headphones,
  },
  teclados: {
    label: "Teclados",
    surface: "bg-amber-50/75 border-amber-200/80",
    badgeBg: "bg-white/90 text-amber-900",
    badgeText: "text-amber-900",
    iconColor: "text-amber-600",
    Icon: Keyboard,
  },
  mouses: {
    label: "Mouses FPS",
    surface: "bg-emerald-50/75 border-emerald-200/80",
    badgeBg: "bg-white/90 text-[#15803D]",
    badgeText: "text-[#15803D]",
    iconColor: "text-[#16A34A]",
    Icon: Mouse,
  },
  headsets: {
    label: "Headsets",
    surface: "bg-rose-50/75 border-rose-200/80",
    badgeBg: "bg-white/90 text-rose-800",
    badgeText: "text-rose-800",
    iconColor: "text-[#F97360]",
    Icon: Mic,
  },
}

const DEFAULT_THEME: CategoryTheme = {
  label: "Produto",
  surface: "bg-slate-50 border-slate-200",
  badgeBg: "bg-white text-[#1F2937]",
  badgeText: "text-[#1F2937]",
  iconColor: "text-[#2563EB]",
  Icon: Package,
}

export function ProductVisual({
  produto,
  posicao,
}: {
  produto: ProdutoCatalogo
  posicao?: number
}) {
  const theme = CATEGORY_THEMES[produto.categoriaSlug] ?? DEFAULT_THEME
  const Icon = theme.Icon

  if (produto.imagem) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={produto.imagem}
            alt={produto.imagemAlt ?? produto.nome}
            fill
            sizes="(max-width: 768px) 100vw, 248px"
            className="object-contain p-4"
          />
        </div>
        <figcaption className="border-t border-slate-100 bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-semibold text-[#475569]">
          {produto.marca} · {theme.label}
        </figcaption>
      </figure>
    )
  }

  return (
    <div
      className={`flex aspect-[4/3] w-full flex-col justify-between rounded-2xl border p-4 shadow-2xs ${theme.surface}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-2xs ${theme.badgeBg}`}
        >
          <Icon className={`size-3.5 ${theme.iconColor}`} aria-hidden="true" />
          <span>{produto.marca}</span>
        </span>
        {typeof posicao === "number" && (
          <span
            className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-extrabold tabular-nums ${
              posicao === 1
                ? "bg-[#FACC15] text-[#1F2937]"
                : "bg-white text-[#1F2937] ring-1 ring-slate-200"
            }`}
          >
            #{posicao}
          </span>
        )}
      </div>

      <div className="my-auto py-2">
        <div className="font-heading line-clamp-2 text-lg font-extrabold leading-snug text-[#1F2937]">
          {produto.modelo}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {produto.destaquesCurtos.slice(0, 3).map((destaque) => (
            <span
              key={destaque}
              className="rounded-lg bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#334155] ring-1 ring-slate-200/80"
            >
              {destaque}
            </span>
          ))}
        </div>
      </div>

      <div className="text-[10.5px] font-medium text-[#475569]">
        Resumo da ficha oficial · {theme.label}
      </div>
    </div>
  )
}
