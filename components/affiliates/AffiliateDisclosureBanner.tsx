import Link from "next/link"
import { Info } from "lucide-react"

export function AffiliateDisclosureBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-xs leading-relaxed text-muted-foreground"
    >
      <Info
        className="mt-0.5 size-4 shrink-0 text-primary"
        aria-hidden="true"
      />
      <p>
        <strong className="font-semibold text-foreground">Transparência:</strong>{" "}
        usamos links para lojas parceiras. Quando você compra por um link
        afiliado ativo, podemos receber uma pequena comissão — sem nenhum custo
        extra para você. Preços e estoques são definidos diretamente por cada
        loja.{" "}
        <Link
          href="/divulgacao-de-afiliados"
          className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          Saiba como funciona
        </Link>
        .
      </p>
    </div>
  )
}
