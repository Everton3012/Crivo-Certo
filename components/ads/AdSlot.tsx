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
            "my-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C9C1B4] bg-[#F2EFE9]/70 px-4 py-6 text-center text-xs text-[#4B5762]",
            minHeightClass,
            className
          )}
        >
          <span className="font-semibold uppercase tracking-wider text-[#2C363F]">
            Publicidade · Preview Dev
          </span>
          <span className="mt-1 font-mono text-[11px] text-[#4B5762]">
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
        "my-8 overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#F2EFE9]/65 px-3 py-2.5",
        className
      )}
    >
      <div className="mb-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-[#4B5762]">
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
