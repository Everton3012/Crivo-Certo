import Image from "next/image"
import {
  Baby,
  BedDouble,
  Briefcase,
  Car,
  Coffee,
  Footprints,
  Headphones,
  HeartPulse,
  Home,
  Keyboard,
  Laptop,
  Luggage,
  Mic,
  Mouse,
  Package,
  Palette,
  PawPrint,
  Printer,
  ShieldCheck,
  Shirt,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  Wrench,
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
    label: "Eletrodomésticos",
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
  "moveis-e-colchoes": {
    label: "Móveis & Colchões",
    accentBar: "bg-[#F59E0B]",
    iconTint: "bg-warning-soft text-warning",
    Icon: BedDouble,
  },
  "casa-inteligente": {
    label: "Casa Inteligente",
    accentBar: "bg-[#38BDF8]",
    iconTint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    Icon: ShieldCheck,
  },
  escritorio: {
    label: "Escritório",
    accentBar: "bg-[#818CF8]",
    iconTint: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
    Icon: Briefcase,
  },
  beleza: {
    label: "Beleza",
    accentBar: "bg-[#F472B6]",
    iconTint: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
    Icon: Sparkles,
  },
  "saude-e-bem-estar": {
    label: "Saúde",
    accentBar: "bg-[#34D399]",
    iconTint: "bg-positive-soft text-positive",
    Icon: HeartPulse,
  },
  "moda-esportiva": {
    label: "Moda Funcional",
    accentBar: "bg-[#A78BFA]",
    iconTint: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
    Icon: Shirt,
  },
  "esporte-e-corrida": {
    label: "Esporte & Bikes",
    accentBar: "bg-[#4ADE80]",
    iconTint: "bg-positive-soft text-positive",
    Icon: Footprints,
  },
  "automotivo-e-motos": {
    label: "Automotivo",
    accentBar: "bg-[#FB923C]",
    iconTint: "bg-attention-soft text-attention",
    Icon: Car,
  },
  ferramentas: {
    label: "Ferramentas",
    accentBar: "bg-[#FBBF24]",
    iconTint: "bg-warning-soft text-warning",
    Icon: Wrench,
  },
  "pets-e-cuidados": {
    label: "Pets",
    accentBar: "bg-[#F97316]",
    iconTint: "bg-accent text-accent-foreground",
    Icon: PawPrint,
  },
  "bebes-e-infantil": {
    label: "Bebês & Infantil",
    accentBar: "bg-[#60A5FA]",
    iconTint: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    Icon: Baby,
  },
  "viagem-e-malas": {
    label: "Viagem & Malas",
    accentBar: "bg-[#22D3EE]",
    iconTint: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
    Icon: Luggage,
  },
  "hobbies-e-criatividade": {
    label: "Hobbies & Música",
    accentBar: "bg-[#E879F9]",
    iconTint: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300",
    Icon: Palette,
  },
  "alimentos-e-sustentaveis": {
    label: "Café & Térmicos",
    accentBar: "bg-[#34D399]",
    iconTint: "bg-positive-soft text-positive",
    Icon: Coffee,
  },
  "profissional-e-presentes": {
    label: "Profissional",
    accentBar: "bg-[#94A3B8]",
    iconTint: "bg-surface-elevated text-foreground",
    Icon: Printer,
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
