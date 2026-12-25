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
    corBadge:
      "bg-warning-soft text-warning border-warning-border",
    corBotao:
      "bg-card text-foreground border-border hover:border-warning hover:bg-surface-elevated",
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
    corBadge:
      "bg-attention-soft text-attention border-attention-border",
    corBotao:
      "bg-card text-foreground border-border hover:border-attention hover:bg-surface-elevated",
  },
  {
    id: "amazon",
    nome: "Amazon Brasil",
    nomeCurto: "Amazon",
    ctaLabel: "Ver na Amazon",
    dominioPrincipal: "amazon.com.br",
    dominiosPermitidos: ["amazon.com.br", "www.amazon.com.br", "amzn.to"],
    ativo: true,
    corBadge:
      "bg-positive-soft text-positive border-positive-border",
    corBotao:
      "bg-card text-foreground border-border hover:border-positive hover:bg-surface-elevated",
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
    corBadge:
      "bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/30",
    corBotao:
      "bg-card text-foreground border-border hover:border-sky-400 hover:bg-surface-elevated",
  },
]

export const lojasMap: Record<LojaId, Loja> = Object.fromEntries(
  lojas.map((loja) => [loja.id, loja])
) as Record<LojaId, Loja>

export function getLoja(id: LojaId): Loja {
  return lojasMap[id]
}
