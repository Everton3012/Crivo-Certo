import Image from "next/image"
import { CategoryIcon } from "@/components/icons/CategoryIcon"
import { getCategoriaBySlug } from "@/lib/catalogo"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

export function ProductVisual({ produto }: { produto: ProdutoCatalogo }) {
  const categoria = getCategoriaBySlug(produto.categoriaSlug)

  if (produto.imagem) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Image
          src={produto.imagem}
          alt={produto.imagemAlt ?? produto.nome}
          fill
          sizes="(max-width: 768px) 100vw, 240px"
          className="object-contain p-3"
        />
      </div>
    )
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-teal-50/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 shadow-2xs ring-1 ring-slate-200">
          {produto.marca}
        </span>
        <span className="flex size-8 items-center justify-center rounded-lg bg-teal-700/10 text-teal-800">
          <CategoryIcon name={categoria?.icone ?? "Package"} className="size-4" />
        </span>
      </div>

      <div>
        <div className="text-sm font-bold leading-snug text-slate-900">
          {produto.modelo}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {produto.destaquesCurtos.map((destaque) => (
            <span
              key={destaque}
              className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200/80"
            >
              {destaque}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
