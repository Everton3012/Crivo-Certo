import Link from "next/link"
import { Info } from "lucide-react"

export function AffiliateDisclosureBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-[#E5DFD5] bg-[#F2EFE9]/80 px-4 py-3 text-xs leading-relaxed text-[#3B4752]"
    >
      <Info className="mt-0.5 size-4 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
      <p>
        <strong className="text-[#182026]">Transparência:</strong> este conteúdo
        contém links para lojas parceiras. Quando um link de afiliado estiver
        ativo e você concluir uma compra, podemos receber uma comissão sem custo
        adicional para você. Preços e disponibilidade devem ser conferidos
        diretamente na loja.{" "}
        <Link
          href="/divulgacao-de-afiliados"
          className="font-semibold text-[#0F4C5C] underline underline-offset-2 hover:text-[#0A3844]"
        >
          Saiba mais
        </Link>
        .
      </p>
    </div>
  )
}
