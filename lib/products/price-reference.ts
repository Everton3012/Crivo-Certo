import type { FaixaPrecoReferencia } from "@/lib/validators/catalogo"

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
})

export function formatBrlRange(ref: FaixaPrecoReferencia): string {
  const min = BRL_FORMATTER.format(ref.minBrl)
  const max = BRL_FORMATTER.format(ref.maxBrl)
  return ref.minBrl === ref.maxBrl ? min : `${min} – ${max}`
}

export function formatShortDatePtBr(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match) return isoDate
  return `${match[3]}/${match[2]}/${match[1]}`
}
