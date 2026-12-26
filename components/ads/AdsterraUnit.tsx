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

let atOptionsQueue: Promise<void> = Promise.resolve()

function enqueueDisplayScript(run: () => Promise<void>): Promise<void> {
  const next = atOptionsQueue.then(run, run)
  atOptionsQueue = next.catch(() => {})
  return next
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

    let cancelled = false
    container.innerHTML = ""

    if (unit.format === "native") {
      try {
        const div = document.createElement("div")
        div.id = unit.containerId
        container.appendChild(div)

        const script = document.createElement("script")
        script.async = true
        script.setAttribute("data-cfasync", "false")
        script.src = unit.scriptUrl
        container.appendChild(script)
      } catch {
        // Falha silenciosa em caso de bloqueador de anúncios ou erro externo
      }
    } else {
      void enqueueDisplayScript(
        () =>
          new Promise<void>((resolve) => {
            if (cancelled || !containerRef.current) {
              resolve()
              return
            }

            let settled = false
            const finish = () => {
              if (!settled) {
                settled = true
                resolve()
              }
            }

            const timer = window.setTimeout(finish, 3000)

            try {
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
              script.onload = () => {
                window.clearTimeout(timer)
                finish()
              }
              script.onerror = () => {
                window.clearTimeout(timer)
                finish()
              }
              container.appendChild(script)
            } catch {
              window.clearTimeout(timer)
              finish()
            }
          })
      )
    }

    return () => {
      cancelled = true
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
