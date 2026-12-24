import Image from "next/image"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
import { getCategoriaBySlug } from "@/lib/catalogo"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type VisualTheme = {
  label: string
  container: string
  brandBadge: string
  iconBox: string
  eyebrow: string
  title: string
  pill: string
  footer: string
  motif: "kitchen" | "home" | "tech" | "gaming" | "tools"
}

const VISUAL_THEMES: Record<VisualTheme["motif"], VisualTheme> = {
  kitchen: {
    label: "Ficha técnica · Cozinha",
    container:
      "border-[#EBD6C8] bg-gradient-to-br from-[#FFFDF9] via-[#FDF4EC] to-[#F6E4D6]",
    brandBadge: "bg-white text-[#182026] ring-1 ring-[#E4CFC0]",
    iconBox: "bg-[#C85A3A] text-white",
    eyebrow: "text-[#9A3412]",
    title: "text-[#182026]",
    pill: "bg-white/95 text-[#7C2D12] ring-1 ring-[#E8C5B0]",
    footer: "text-[#6D4D3D]",
    motif: "kitchen",
  },
  home: {
    label: "Ficha técnica · Casa",
    container:
      "border-[#CCE0D4] bg-gradient-to-br from-[#FAFDFB] via-[#EEF6F1] to-[#DFEEE5]",
    brandBadge: "bg-white text-[#182026] ring-1 ring-[#C5DBCE]",
    iconBox: "bg-[#2D6A4F] text-white",
    eyebrow: "text-[#1F4E3A]",
    title: "text-[#182026]",
    pill: "bg-white/95 text-[#1F4E3A] ring-1 ring-[#BBD5C5]",
    footer: "text-[#3D5E4C]",
    motif: "home",
  },
  tech: {
    label: "Ficha técnica · Tecnologia",
    container:
      "visual-grid-bg border-[#CBDCE2] bg-gradient-to-br from-[#FAFCFD] via-[#EEF5F7] to-[#DFECF0]",
    brandBadge: "bg-white text-[#182026] ring-1 ring-[#C2D6DC]",
    iconBox: "bg-[#0F4C5C] text-white",
    eyebrow: "text-[#0F4C5C]",
    title: "text-[#182026]",
    pill: "bg-white/95 text-[#0F4C5C] ring-1 ring-[#BDD4DC]",
    footer: "text-[#3B5963]",
    motif: "tech",
  },
  gaming: {
    label: "Ficha técnica · Periféricos",
    container:
      "border-[#2B3B45] bg-gradient-to-br from-[#182026] via-[#1E2C35] to-[#0F4C5C]",
    brandBadge: "bg-white/10 text-[#FAF8F4] ring-1 ring-white/20",
    iconBox: "bg-[#C85A3A] text-white",
    eyebrow: "text-[#B4DCE4]",
    title: "text-[#FAF8F4]",
    pill: "bg-white/10 text-[#EDF6F8] ring-1 ring-white/20",
    footer: "text-[#BAC8D1]",
    motif: "gaming",
  },
  tools: {
    label: "Ficha técnica · Ferramentas",
    container:
      "border-[#DFD2B8] bg-gradient-to-br from-[#FAF8F3] via-[#F3ECE0] to-[#EAE0CC]",
    brandBadge: "bg-white text-[#182026] ring-1 ring-[#D7C7AA]",
    iconBox: "bg-[#8A5A12] text-white",
    eyebrow: "text-[#6E450A]",
    title: "text-[#182026]",
    pill: "bg-white/95 text-[#5D3B0A] ring-1 ring-[#D8C5A0]",
    footer: "text-[#5C4E35]",
    motif: "tools",
  },
}

function getThemeForCategory(categoriaSlug: string): VisualTheme {
  switch (categoriaSlug) {
    case "casa-e-cozinha":
      return VISUAL_THEMES.kitchen
    case "eletrodomesticos":
      return VISUAL_THEMES.home
    case "teclados":
    case "mouses":
    case "headsets":
      return VISUAL_THEMES.gaming
    case "ferramentas":
      return VISUAL_THEMES.tools
    case "celulares":
    case "informatica":
    case "tecnologia":
    default:
      return VISUAL_THEMES.tech
  }
}

function DecorativeMotif({ motif }: { motif: VisualTheme["motif"] }) {
  if (motif === "kitchen") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-7 -bottom-7 size-28 rounded-full border-[10px] border-[#C85A3A]/10"
      />
    )
  }
  if (motif === "home") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -bottom-5 size-24 rounded-2xl border-2 border-[#2D6A4F]/15 rotate-12"
      />
    )
  }
  if (motif === "gaming") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 size-28 rounded-full bg-[radial-gradient(circle,rgba(200,90,58,0.22)_0%,transparent_70%)]"
      />
    )
  }
  if (motif === "tools") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-2 w-16 rounded-full bg-[repeating-linear-gradient(90deg,rgba(138,90,18,0.25)_0_4px,transparent_4px_8px)]"
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-6 -bottom-6 size-24 rounded-full border border-[#0F4C5C]/20"
    />
  )
}

export function ProductVisual({ produto }: { produto: ProdutoCatalogo }) {
  const categoria = getCategoriaBySlug(produto.categoriaSlug)
  const theme = getThemeForCategory(produto.categoriaSlug)

  if (produto.imagem) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5DFD5] bg-white">
        <Image
          src={produto.imagem}
          alt={produto.imagemAlt ?? produto.nome}
          fill
          sizes="(max-width: 768px) 100vw, 256px"
          className="object-contain p-3"
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-xl border p-4 ${theme.container}`}
    >
      <DecorativeMotif motif={theme.motif} />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow-2xs ${theme.brandBadge}`}
        >
          {produto.marca}
        </span>
        <span
          className={`flex size-8 items-center justify-center rounded-lg shadow-2xs ${theme.iconBox}`}
        >
          <CategoryIcon name={categoria?.icone ?? "Package"} className="size-4" />
        </span>
      </div>

      <div className="relative z-10">
        <div
          className={`text-[10px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
        >
          {theme.label}
        </div>
        <div
          className={`font-editorial mt-0.5 line-clamp-2 text-[17px] font-bold leading-snug ${theme.title}`}
        >
          {produto.modelo}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {produto.destaquesCurtos.slice(0, 3).map((destaque) => (
            <span
              key={destaque}
              className={`tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.pill}`}
            >
              {destaque}
            </span>
          ))}
        </div>
        <p className={`mt-2 text-[10px] font-medium ${theme.footer}`}>
          Ilustração técnica · Dados do fabricante
        </p>
      </div>
    </div>
  )
}
