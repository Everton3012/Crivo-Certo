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
    <div className="visual-grid-bg flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-teal-50/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-800 shadow-2xs ring-1 ring-slate-200">
          {produto.marca}
        </span>
        <span className="flex size-8 items-center justify-center rounded-lg bg-teal-700 text-white shadow-2xs">
          <CategoryIcon name={categoria?.icone ?? "Package"} className="size-4" />
        </span>
      </div>

      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
          Ficha técnica oficial
        </div>
        <div className="mt-0.5 text-base font-extrabold leading-snug text-slate-950">
          {produto.modelo}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {produto.destaquesCurtos.map((destaque) => (
            <span
              key={destaque}
              className="tabular-nums rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-teal-900 ring-1 ring-teal-200"
            >
              {destaque}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
