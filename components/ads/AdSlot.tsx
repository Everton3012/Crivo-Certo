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
            "my-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-100/80 px-4 py-6 text-center text-xs text-[#475569]",
            minHeightClass,
            className
          )}
        >
          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
            Publicidade · Preview Dev
          </span>
          <span className="mt-1.5 font-mono text-[11px] text-[#475569]">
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
        "my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100/75 px-3 py-4",
        className
      )}
    >
      <div className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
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
