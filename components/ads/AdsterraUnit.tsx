"use client"

import { useEffect, useRef } from "react"
import type {
  AdsterraDisplayConfig,
  AdsterraNativeConfig,
} from "@/lib/ads/engine"

declare global {
  interface Window {
    atOptions?: {
      key: string
      format: "iframe"
      height: number
      width: number
      params: Record<string, unknown>
    }
  }
}

export function AdsterraUnit({
  unit,
}: {
  unit: AdsterraDisplayConfig | AdsterraNativeConfig
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ""

    try {
      if (unit.format === "native") {
        const div = document.createElement("div")
        div.id = unit.containerId
        container.appendChild(div)

        const script = document.createElement("script")
        script.async = true
        script.setAttribute("data-cfasync", "false")
        script.src = unit.scriptUrl
        container.appendChild(script)
      } else {
        window.atOptions = {
          key: unit.key,
          format: "iframe",
          height: unit.height,
          width: unit.width,
          params: {},
        }

        const script = document.createElement("script")
        script.type = "text/javascript"
        script.async = true
        script.setAttribute("data-cfasync", "false")
        script.src = unit.scriptUrl
        container.appendChild(script)
      }
    } catch {
      // Falha silenciosa em caso de bloqueador de anúncios ou erro externo
    }

    return () => {
      container.innerHTML = ""
    }
  }, [unit])

  return (
    <div
      ref={containerRef}
      className="flex w-full items-center justify-center overflow-hidden"
      style={
        unit.format === "display"
          ? { maxWidth: `${unit.width}px`, minHeight: `${unit.height}px` }
          : undefined
      }
    />
  )
}
