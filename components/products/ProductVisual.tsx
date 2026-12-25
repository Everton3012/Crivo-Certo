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
  accentBar: string
  iconTint: string
  Icon: typeof Package
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "casa-e-cozinha": {
    label: "Casa & Cozinha",
    accentBar: "bg-[#FF6B4A]",
    iconTint: "bg-accent text-accent-foreground",
    Icon: UtensilsCrossed,
  },
  eletrodomesticos: {
    label: "Casa Inteligente",
    accentBar: "bg-[#4ADE80]",
    iconTint: "bg-positive-soft text-positive",
    Icon: Home,
  },
  celulares: {
    label: "Celulares",
    accentBar: "bg-[#38BDF8]",
    iconTint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    Icon: Smartphone,
  },
  informatica: {
    label: "Informática",
    accentBar: "bg-[#A78BFA]",
    iconTint: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
    Icon: Laptop,
  },
  tecnologia: {
    label: "Áudio & Tech",
    accentBar: "bg-[#22D3EE]",
    iconTint: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
    Icon: Headphones,
  },
  teclados: {
    label: "Teclados",
    accentBar: "bg-[#FBBF24]",
    iconTint: "bg-warning-soft text-warning",
    Icon: Keyboard,
  },
  mouses: {
    label: "Mouses FPS",
    accentBar: "bg-[#4ADE80]",
    iconTint: "bg-positive-soft text-positive",
    Icon: Mouse,
  },
  headsets: {
    label: "Headsets",
    accentBar: "bg-[#FB923C]",
    iconTint: "bg-attention-soft text-attention",
    Icon: Mic,
  },
}

const DEFAULT_THEME: CategoryTheme = {
  label: "Produto",
  accentBar: "bg-primary",
  iconTint: "bg-accent text-accent-foreground",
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
      <figure className="overflow-hidden rounded-2xl border border-border bg-surface-subtle">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/95">
          <Image
            src={produto.imagem}
            alt={produto.imagemAlt ?? produto.nome}
            fill
            sizes="(max-width: 768px) 100vw, 248px"
            className="object-contain p-4"
          />
        </div>
        <figcaption className="border-t border-border bg-surface-subtle px-3 py-1.5 font-mono text-[11px] font-medium text-muted-foreground">
          {produto.marca} · {theme.label}
        </figcaption>
      </figure>
    )
  }

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-subtle p-4">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${theme.accentBar}`}
      />

      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold ${theme.iconTint}`}
        >
          <Icon className="size-3.5" aria-hidden="true" />
          <span>{produto.marca}</span>
        </span>
        {typeof posicao === "number" && (
          <span
            className={`inline-flex items-center justify-center rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
              posicao === 1
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-foreground"
            }`}
          >
            #{String(posicao).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="my-auto py-2">
        <div className="font-heading line-clamp-2 text-lg font-bold leading-snug tracking-tight text-foreground">
          {produto.modelo}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {produto.destaquesCurtos.slice(0, 3).map((destaque) => (
            <span
              key={destaque}
              className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] font-medium text-foreground/85"
            >
              {destaque}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/70 pt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>Ficha oficial</span>
        <span>{theme.label}</span>
      </div>
    </div>
  )
}
