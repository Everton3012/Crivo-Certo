"use client"

import { useEffect, useRef } from "react"
import { AdsterraUnit } from "@/components/ads/AdsterraUnit"
import { getAdSenseConfig, type AdSlotKey } from "@/lib/ads/config"
import { resolveAdSlot } from "@/lib/ads/engine"
import { useConsentPreferences } from "@/lib/privacy/consent"
import { cn } from "@/lib/utils"

type AdSlotProps = {
  slotKey: AdSlotKey
  format?: "auto" | "fluid" | "rectangle" | "horizontal"
  layout?: string
  minHeightClass?: string
  className?: string
}

export function AdSlot({
  slotKey,
  format = "auto",
  layout,
  minHeightClass = "min-h-[120px]",
  className,
}: AdSlotProps) {
  const pushedRef = useRef(false)
  const { hydrated, preferences } = useConsentPreferences()
  const adsenseConfig = getAdSenseConfig()
  const resolved = resolveAdSlot(slotKey)
  const hasAdConsent = hydrated && preferences?.advertising === true

  useEffect(() => {
    if (resolved.network !== "adsense" || !hasAdConsent || pushedRef.current) {
      return
    }
    try {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
      pushedRef.current = true
    } catch {
      // Falha silenciosa caso bloqueador de anúncios impeça o carregamento
    }
  }, [resolved.network, hasAdConsent])

  if (resolved.network === "none") {
    if (adsenseConfig.devPreview) {
      return (
        <aside
          aria-label="Espaço reservado para publicidade (modo desenvolvimento)"
          className={cn(
            "my-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-subtle/80 px-4 py-6 text-center text-xs text-muted-foreground",
            minHeightClass,
            className
          )}
        >
          <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Publicidade · Preview Dev
          </span>
          <span className="mt-1.5 font-mono text-[11px] text-muted-foreground">
            slotKey: {slotKey} ({resolved.reason})
          </span>
        </aside>
      )
    }

    return null
  }

  // Sem consentimento explícito de publicidade (LGPD), nenhum anúncio carrega
  if (!hasAdConsent) {
    return null
  }

  return (
    <aside
      aria-label="Publicidade"
      className={cn(
        "my-8 overflow-hidden rounded-2xl border border-border bg-surface-subtle/80 px-3 py-4",
        className
      )}
    >
      <div className="mb-2 text-center font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        Publicidade
      </div>
      <div
        className={cn(
          "flex w-full items-center justify-center",
          resolved.network === "adsterra" &&
            resolved.unit.format === "display" &&
            resolved.unit.height <= 90
            ? "min-h-[60px]"
            : minHeightClass
        )}
      >
        {resolved.network === "adsense" ? (
          <ins
            className="adsbygoogle block w-full"
            style={{ display: "block" }}
            data-ad-client={resolved.publisherId}
            data-ad-slot={resolved.slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
            {...(layout ? { "data-ad-layout": layout } : {})}
          />
        ) : (
          <AdsterraUnit
            unit={resolved.unit}
            mobileFallbackUnit={resolved.mobileFallbackUnit}
          />
        )}
      </div>
    </aside>
  )
}
