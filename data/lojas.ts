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
    corBadge: "bg-amber-100 text-amber-900 border-amber-200",
    corBotao: "bg-amber-400 text-slate-950 hover:bg-amber-300 border-amber-500/40",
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
    corBadge: "bg-orange-100 text-orange-900 border-orange-200",
    corBotao: "bg-orange-600 text-white hover:bg-orange-500 border-orange-700/30",
  },
  {
    id: "amazon",
    nome: "Amazon Brasil",
    nomeCurto: "Amazon",
    ctaLabel: "Ver na Amazon",
    dominioPrincipal: "amazon.com.br",
    dominiosPermitidos: [
      "amazon.com.br",
      "www.amazon.com.br",
      "amzn.to",
    ],
    ativo: true,
    corBadge: "bg-sky-100 text-sky-900 border-sky-200",
    corBotao: "bg-slate-900 text-white hover:bg-slate-800 border-slate-950/30",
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
    corBadge: "bg-blue-100 text-blue-900 border-blue-200",
    corBotao: "bg-blue-600 text-white hover:bg-blue-500 border-blue-700/30",
  },
]

export const lojasMap: Record<LojaId, Loja> = Object.fromEntries(
  lojas.map((loja) => [loja.id, loja])
) as Record<LojaId, Loja>

export function getLoja(id: LojaId): Loja {
  return lojasMap[id]
}
