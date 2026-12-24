import Link from "next/link"

export function AffiliateDisclosureBanner() {
  return (
    <div
      role="note"
      className="border-y border-[#D6D1C7] py-3 text-xs leading-relaxed text-[#52504B]"
    >
      <span className="font-mono-tech mr-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A63429]">
        Transparência
      </span>
      Este caderno contém links para lojas parceiras. Quando um link de afiliado
      estiver ativo e você concluir uma compra, podemos receber comissão sem
      custo adicional para você. Preços e estoques são definidos exclusivamente
      por cada lojista.{" "}
      <Link
        href="/divulgacao-de-afiliados"
        className="font-medium text-[#111111] underline underline-offset-4 hover:text-[#A63429]"
      >
        Entenda nossa política
      </Link>
      .
    </div>
  )
}
