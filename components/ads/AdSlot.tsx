"use client"

import { useEffect, useRef } from "react"
import { getAdSenseConfig, getSlotConfig, type AdSlotKey } from "@/lib/ads/config"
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
  const config = getAdSenseConfig()
  const slotConfig = getSlotConfig(slotKey)

  useEffect(() => {
    if (!slotConfig || pushedRef.current) return
    try {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
      pushedRef.current = true
    } catch {
      // Falha silenciosa caso bloqueador de anúncios impeça o carregamento
    }
  }, [slotConfig])

  if (!slotConfig) {
    if (config.devPreview) {
      return (
        <aside
          aria-label="Espaço reservado para publicidade (modo desenvolvimento)"
          className={cn(
            "my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-xs text-slate-500",
            minHeightClass,
            className
          )}
        >
          <span className="font-semibold uppercase tracking-wider text-slate-600">
            Publicidade · Preview Dev
          </span>
          <span className="mt-1 font-mono text-[11px] text-slate-400">
            slotKey: {slotKey}
          </span>
        </aside>
      )
    }

    return null
  }

  return (
    <aside
      aria-label="Publicidade"
      className={cn(
        "my-6 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2",
        className
      )}
    >
      <div className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-slate-500">
        Publicidade
      </div>
      <div className={cn("flex w-full items-center justify-center", minHeightClass)}>
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={slotConfig.publisherId}
          data-ad-slot={slotConfig.slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
          {...(layout ? { "data-ad-layout": layout } : {})}
        />
      </div>
    </aside>
  )
}
