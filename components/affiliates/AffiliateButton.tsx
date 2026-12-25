"use client"

import { ArrowUpRight } from "lucide-react"
import { trackAffiliateClick } from "@/lib/analytics/events"
import type { LinkOfertaResolvido } from "@/lib/affiliates"
import type { LojaId } from "@/lib/validators/catalogo"
import { cn } from "@/lib/utils"

const STORE_DOT_COLOR: Record<LojaId, string> = {
  mercadolivre: "bg-[#FACC15] ring-1 ring-amber-500/40",
  shopee: "bg-[#F97360]",
  amazon: "bg-[#16A34A]",
  magalu: "bg-[#2563EB]",
}

type AffiliateButtonProps = {
  oferta: LinkOfertaResolvido
  produtoId: string
  produtoNome: string
  contexto?: string
  compact?: boolean
  emphasis?: "primary" | "secondary"
}

export function AffiliateButton({
  oferta,
  produtoId,
  produtoNome,
  contexto,
  compact = false,
  emphasis = "secondary",
}: AffiliateButtonProps) {
  const handleClick = () => {
    trackAffiliateClick({
      produtoId,
      produtoNome,
      lojaId: oferta.lojaId,
      tipoLink: oferta.tipoLink,
      contexto,
    })
  }

  return (
    <a
      href={oferta.url}
      target="_blank"
      rel={oferta.rel}
      onClick={handleClick}
      aria-label={`${oferta.ctaLabel}: ${produtoNome} (abre em nova aba)`}
      className={cn(
        "group inline-flex items-center justify-between gap-2.5 rounded-xl border font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2",
        compact
          ? "min-h-[44px] px-3.5 py-2 text-xs sm:min-h-[40px]"
          : "min-h-[44px] px-4 py-2.5 text-sm",
        emphasis === "primary"
          ? "border-[#2563EB] bg-[#2563EB] text-white shadow-xs hover:border-[#1D4ED8] hover:bg-[#1D4ED8]"
          : oferta.corBotao
      )}
    >
      <span className="inline-flex items-center gap-2">
        <span
          className={cn(
            "size-2 shrink-0 rounded-full",
            emphasis === "primary" ? "bg-[#FACC15]" : STORE_DOT_COLOR[oferta.lojaId]
          )}
          aria-hidden="true"
        />
        <span>{oferta.ctaLabel}</span>
      </span>
      <ArrowUpRight
        className={cn(
          "shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          compact ? "size-3.5" : "size-4"
        )}
        aria-hidden="true"
      />
    </a>
  )
}
