import Link from "next/link"
import { Info } from "lucide-react"

export function AffiliateDisclosureBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
    >
      <Info className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
      <p>
        <strong>Transparência:</strong> este conteúdo contém links para lojas
        parceiras. Quando um link de afiliado estiver ativo e você concluir uma
        compra, podemos receber uma comissão sem custo adicional para você.
        Preços e disponibilidade devem ser conferidos diretamente na loja.{" "}
        <Link
          href="/divulgacao-de-afiliados"
          className="font-medium text-teal-800 underline underline-offset-2 hover:text-teal-950"
        >
          Saiba mais
        </Link>
        .
      </p>
    </div>
  )
}
