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
    corBadge: "bg-[#EDEAE2] text-[#111111] border-[#D6D1C7]",
    corBotao:
      "bg-white text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]",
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
    corBadge: "bg-[#EDEAE2] text-[#111111] border-[#D6D1C7]",
    corBotao:
      "bg-white text-[#111111] border-[#B8B2A6] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]",
  },
  {
    id: "amazon",
    nome: "Amazon Brasil",
    nomeCurto: "Amazon",
    ctaLabel: "Ver na Amazon",
    dominioPrincipal: "amazon.com.br",
    dominiosPermitidos: ["amazon.com.br", "www.amazon.com.br", "amzn.to"],
    ativo: true,
    corBadge: "bg-[#EDEAE2] text-[#111111] border-[#D6D1C7]",
    corBotao:
      "bg-white text-[#111111] border-[#B8B2A6] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]",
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
    corBadge: "bg-[#EDEAE2] text-[#111111] border-[#D6D1C7]",
    corBotao:
      "bg-white text-[#111111] border-[#B8B2A6] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]",
  },
]

export const lojasMap: Record<LojaId, Loja> = Object.fromEntries(
  lojas.map((loja) => [loja.id, loja])
) as Record<LojaId, Loja>

export function getLoja(id: LojaId): Loja {
  return lojasMap[id]
}
