"use client"

import { ArrowUpRight } from "lucide-react"
import { trackAffiliateClick } from "@/lib/analytics/events"
import type { LinkOfertaResolvido } from "@/lib/affiliates"
import type { LojaId } from "@/lib/validators/catalogo"
import { cn } from "@/lib/utils"

const STORE_DOT_COLOR: Record<LojaId, string> = {
  mercadolivre: "bg-[#FBBF24]",
  shopee: "bg-[#FB923C]",
  amazon: "bg-[#4ADE80]",
  magalu: "bg-[#38BDF8]",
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
        "group inline-flex items-center justify-between gap-2.5 rounded-xl border font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        compact
          ? "min-h-[44px] px-3.5 py-2 text-xs sm:min-h-[40px]"
          : "min-h-[44px] px-4 py-2.5 text-sm",
        emphasis === "primary"
          ? "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover"
          : oferta.corBotao
      )}
    >
      <span className="inline-flex items-center gap-2">
        <span
          className={cn(
            "size-2 shrink-0 rounded-full",
            emphasis === "primary"
              ? "bg-primary-foreground/80"
              : STORE_DOT_COLOR[oferta.lojaId]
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
