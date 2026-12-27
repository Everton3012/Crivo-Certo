import { FAIXA_MERCADO_LABELS } from "@/data/taxonomia"
import { getClassificacaoDoProduto } from "@/lib/discovery"
import {
  formatBrlRange,
  formatShortDatePtBr,
} from "@/lib/products/price-reference"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type PriceReferenceBadgeProps = {
  produto: ProdutoCatalogo
  variant?: "badge" | "card"
}

export function PriceReferenceBadge({
  produto,
  variant = "card",
}: PriceReferenceBadgeProps) {
  const classificacao = getClassificacaoDoProduto(produto.id)
  const faixaLabel = classificacao
    ? FAIXA_MERCADO_LABELS[classificacao.faixaMercado]
    : null
  const ref = produto.faixaPrecoReferencia

  if (!faixaLabel && !ref) {
    return null
  }

  if (variant === "badge") {
    return (
      <span className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-semibold text-foreground/90">
        {faixaLabel && <span>Faixa: {faixaLabel}</span>}
        {faixaLabel && ref && <span aria-hidden="true">·</span>}
        {ref && (
          <span className="font-mono tabular-nums">{formatBrlRange(ref)}</span>
        )}
      </span>
    )
  }

  return (
    <div className="mb-3 rounded-xl border border-border/80 bg-card px-3.5 py-2.5 text-xs leading-relaxed">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        {faixaLabel && (
          <span className="text-muted-foreground">
            Faixa de mercado:{" "}
            <strong className="font-bold text-foreground">{faixaLabel}</strong>
          </span>
        )}
        {ref && (
          <span className="font-mono font-bold text-foreground tabular-nums">
            Média de referência: {formatBrlRange(ref)}
          </span>
        )}
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        {ref
          ? `Verificado em ${formatShortDatePtBr(ref.verificadoEm)} · ${ref.fonte}. O valor real varia por loja e promoção.`
          : "Preço varia por loja e promoção — confira o valor atualizado diretamente abaixo."}
      </p>
    </div>
  )
}
