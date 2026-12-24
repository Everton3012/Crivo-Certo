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
            "my-10 flex flex-col items-center justify-center border-y border-dashed border-[#B8B2A6] bg-[#EDEAE2]/65 px-4 py-6 text-center text-xs text-[#52504B]",
            minHeightClass,
            className
          )}
        >
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
            Publicidade · Preview Dev
          </span>
          <span className="font-mono-tech mt-1 text-[11px] text-[#52504B]">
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
        "my-10 overflow-hidden border-y border-[#D6D1C7] bg-[#EDEAE2]/55 px-3 py-4",
        className
      )}
    >
      <div className="font-mono-tech mb-2 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[#52504B]">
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
