import Link from "next/link"
import { Info } from "lucide-react"

export function AffiliateDisclosureBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-[#EFF6FF]/80 px-4 py-3 text-xs leading-relaxed text-[#334155]"
    >
      <Info
        className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
        aria-hidden="true"
      />
      <p>
        <strong className="font-semibold text-[#1E40AF]">Transparência:</strong>{" "}
        usamos links para lojas parceiras. Quando você compra por um link
        afiliado ativo, podemos receber uma pequena comissão — sem nenhum custo
        extra para você. Preços e estoques são definidos diretamente por cada
        loja.{" "}
        <Link
          href="/divulgacao-de-afiliados"
          className="font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
        >
          Saiba como funciona
        </Link>
        .
      </p>
    </div>
  )
}
