"use client"

import { ExternalLink } from "lucide-react"
import { trackAffiliateClick } from "@/lib/analytics/events"
import type { LinkOfertaResolvido } from "@/lib/affiliates"
import { cn } from "@/lib/utils"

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
        "inline-flex items-center justify-center gap-2 rounded-lg border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm",
        oferta.corBotao
      )}
    >
      <span>{oferta.ctaLabel}</span>
      <ExternalLink className={compact ? "size-3.5" : "size-4"} aria-hidden="true" />
    </a>
  )
}
