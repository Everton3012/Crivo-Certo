import Image from "next/image"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

const CATEGORY_CODE: Record<string, string> = {
  "casa-e-cozinha": "COZINHA",
  eletrodomesticos: "CASA",
  celulares: "MOBILE",
  informatica: "INFORMÁTICA",
  tecnologia: "ÁUDIO & TECH",
  teclados: "PERIFÉRICOS",
  mouses: "PERIFÉRICOS",
  headsets: "ÁUDIO & SETUP",
}

export function ProductVisual({
  produto,
  posicao,
}: {
  produto: ProdutoCatalogo
  posicao?: number
}) {
  const categoryCode =
    CATEGORY_CODE[produto.categoriaSlug] ?? "ESPECIFICAÇÃO"

  if (produto.imagem) {
    return (
      <figure className="border border-[#D6D1C7] bg-white">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={produto.imagem}
            alt={produto.imagemAlt ?? produto.nome}
            fill
            sizes="(max-width: 768px) 100vw, 248px"
            className="object-contain p-4"
          />
        </div>
        <figcaption className="font-mono-tech border-t border-[#EDEAE2] px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] text-[#52504B]">
          {produto.marca} · {categoryCode}
        </figcaption>
      </figure>
    )
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#111111] bg-white p-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#D6D1C7] pb-2">
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
          {produto.marca}
        </span>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
          {categoryCode}
        </span>
      </div>

      <div className="my-auto py-2">
        {typeof posicao === "number" && (
          <div
            className={`font-editorial tabular-nums text-3xl leading-none ${
              posicao === 1 ? "text-[#A63429]" : "text-[#8D877C]"
            }`}
          >
            {String(posicao).padStart(2, "0")}
          </div>
        )}
        <div className="font-editorial mt-1 line-clamp-2 text-[19px] font-medium leading-snug text-[#111111]">
          {produto.modelo}
        </div>
        <ul className="font-mono-tech mt-2.5 space-y-1 text-[11px] text-[#52504B] tabular-nums">
          {produto.destaquesCurtos.slice(0, 3).map((destaque) => (
            <li key={destaque} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[#A63429]">
                —
              </span>
              <span className="truncate">{destaque}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="font-mono-tech border-t border-[#EDEAE2] pt-2 text-[9.5px] uppercase tracking-[0.08em] text-[#6B6861]">
        Ficha técnica oficial · Sem foto do fabricante
      </div>
    </div>
  )
}
