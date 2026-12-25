import type { Loja, LojaId } from "@/lib/validators/catalogo"

export const lojas: Loja[] = [
  {
    id: "mercadolivre",
    nome: "Mercado Livre",
    nomeCurto: "Mercado Livre",
    ctaLabel: "Ver no Mercado Livre",
    dominioPrincipal: "mercadolivre.com.br",
    dominiosPermitidos: [
      "mercadolivre.com.br",
      "www.mercadolivre.com.br",
      "lista.mercadolivre.com.br",
      "produto.mercadolivre.com.br",
      "mercadolivre.com",
      "meli.la",
    ],
    ativo: true,
    corBadge: "bg-amber-50 text-amber-900 border-amber-200",
    corBotao:
      "bg-white text-[#1F2937] border-slate-300 hover:border-[#2563EB] hover:bg-blue-50/70 hover:text-[#1D4ED8]",
  },
  {
    id: "shopee",
    nome: "Shopee",
    nomeCurto: "Shopee",
    ctaLabel: "Ver na Shopee",
    dominioPrincipal: "shopee.com.br",
    dominiosPermitidos: [
      "shopee.com.br",
      "www.shopee.com.br",
      "shope.ee",
      "s.shopee.com.br",
    ],
    ativo:
      process.env.NEXT_PUBLIC_SHOPEE_ENABLED?.trim().toLowerCase() === "true",
    corBadge: "bg-orange-50 text-orange-900 border-orange-200",
    corBotao:
      "bg-white text-[#1F2937] border-slate-300 hover:border-[#F97360] hover:bg-orange-50/70 hover:text-[#C2410C]",
  },
  {
    id: "amazon",
    nome: "Amazon Brasil",
    nomeCurto: "Amazon",
    ctaLabel: "Ver na Amazon",
    dominioPrincipal: "amazon.com.br",
    dominiosPermitidos: ["amazon.com.br", "www.amazon.com.br", "amzn.to"],
    ativo: true,
    corBadge: "bg-blue-50 text-blue-900 border-blue-200",
    corBotao:
      "bg-white text-[#1F2937] border-slate-300 hover:border-[#16A34A] hover:bg-emerald-50/70 hover:text-[#15803D]",
  },
  {
    id: "magalu",
    nome: "Magazine Luiza",
    nomeCurto: "Magalu",
    ctaLabel: "Ver no Magalu",
    dominioPrincipal: "magazineluiza.com.br",
    dominiosPermitidos: [
      "magazineluiza.com.br",
      "www.magazineluiza.com.br",
      "magazinevoce.com.br",
      "www.magazinevoce.com.br",
      "maga.lu",
    ],
    ativo: Boolean(process.env.NEXT_PUBLIC_MAGALU_STORE_SLUG?.trim()),
    corBadge: "bg-sky-50 text-sky-900 border-sky-200",
    corBotao:
      "bg-white text-[#1F2937] border-slate-300 hover:border-[#2563EB] hover:bg-sky-50/70 hover:text-[#1D4ED8]",
  },
]

export const lojasMap: Record<LojaId, Loja> = Object.fromEntries(
  lojas.map((loja) => [loja.id, loja])
) as Record<LojaId, Loja>

export function getLoja(id: LojaId): Loja {
  return lojasMap[id]
}
