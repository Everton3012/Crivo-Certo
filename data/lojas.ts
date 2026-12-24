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
    corBadge: "bg-[#FEF9E7] text-[#6B4E00] border-[#E7CE7B]",
    corBotao:
      "bg-[#FEF9E7] text-[#182026] hover:bg-[#FCEFB8] border-[#DFC05B]",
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
    ativo: true,
    corBadge: "bg-[#FFF3EE] text-[#9A3412] border-[#F0B39A]",
    corBotao:
      "bg-[#FFF3EE] text-[#9A3412] hover:bg-[#FFE3D6] border-[#EFA585]",
  },
  {
    id: "amazon",
    nome: "Amazon Brasil",
    nomeCurto: "Amazon",
    ctaLabel: "Ver na Amazon",
    dominioPrincipal: "amazon.com.br",
    dominiosPermitidos: ["amazon.com.br", "www.amazon.com.br", "amzn.to"],
    ativo: true,
    corBadge: "bg-[#EDF2F7] text-[#182026] border-[#CBD5E1]",
    corBotao: "bg-[#182026] text-white hover:bg-[#2A3640] border-[#182026]",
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
    ],
    ativo: false,
    corBadge: "bg-[#EEF5FF] text-[#1E40AF] border-[#93C5FD]",
    corBotao:
      "bg-[#EEF5FF] text-[#1E40AF] hover:bg-[#DBEAFE] border-[#93C5FD]",
  },
]

export const lojasMap: Record<LojaId, Loja> = Object.fromEntries(
  lojas.map((loja) => [loja.id, loja])
) as Record<LojaId, Loja>

export function getLoja(id: LojaId): Loja {
  return lojasMap[id]
}
