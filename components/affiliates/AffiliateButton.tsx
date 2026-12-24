"use client"

import { ExternalLink } from "lucide-react"
import { trackAffiliateClick } from "@/lib/analytics/events"
import type { LinkOfertaResolvido } from "@/lib/affiliates"
import type { LojaId } from "@/lib/validators/catalogo"
import { cn } from "@/lib/utils"

const STORE_DOT_COLOR: Record<LojaId, string> = {
  mercadolivre: "bg-[#D99B00]",
  shopee: "bg-[#EA580C]",
  amazon: "bg-[#F59E0B]",
  magalu: "bg-[#2563EB]",
}

type AffiliateButtonProps = {
  oferta: LinkOfertaResolvido
  produtoId: string
  produtoNome: string
  contexto?: string
  compact?: boolean
}

export function AffiliateButton({
  oferta,
  produtoId,
  produtoNome,
  contexto,
  compact = false,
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
        "inline-flex items-center justify-center gap-2 rounded-lg border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:ring-offset-2",
        compact
          ? "min-h-[44px] px-3.5 py-2 text-xs sm:min-h-[38px]"
          : "min-h-[44px] px-4 py-2.5 text-sm",
        oferta.corBotao
      )}
    >
      <span
        className={cn("size-2 shrink-0 rounded-full", STORE_DOT_COLOR[oferta.lojaId])}
        aria-hidden="true"
      />
      <span>{oferta.ctaLabel}</span>
      <ExternalLink className={compact ? "size-3.5 opacity-80" : "size-4 opacity-80"} aria-hidden="true" />
    </a>
  )
}
