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
  mobileFallbackUnit,
}: {
  unit: AdsterraDisplayConfig | AdsterraNativeConfig
  mobileFallbackUnit?: AdsterraDisplayConfig
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    container.innerHTML = ""

    const activeUnit =
      unit.format === "display" &&
      unit.width > 340 &&
      mobileFallbackUnit &&
      window.innerWidth < unit.width + 48
        ? mobileFallbackUnit
        : unit

    if (activeUnit.format === "display") {
      container.style.maxWidth = `${activeUnit.width}px`
      container.style.minHeight = `${activeUnit.height}px`
    } else {
      container.style.maxWidth = ""
      container.style.minHeight = ""
    }

    if (activeUnit.format === "native") {
      try {
        const div = document.createElement("div")
        div.id = activeUnit.containerId
        container.appendChild(div)

        const script = document.createElement("script")
        script.async = true
        script.setAttribute("data-cfasync", "false")
        script.src = activeUnit.scriptUrl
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
                key: activeUnit.key,
                format: "iframe",
                height: activeUnit.height,
                width: activeUnit.width,
                params: {},
              }

              const script = document.createElement("script")
              script.type = "text/javascript"
              script.async = true
              script.setAttribute("data-cfasync", "false")
              script.src = activeUnit.scriptUrl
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
  }, [unit, mobileFallbackUnit])

  return (
    <div
      ref={containerRef}
      className="flex w-full max-w-full items-center justify-center overflow-hidden"
      style={
        unit.format === "display"
          ? { maxWidth: `${unit.width}px`, minHeight: `${unit.height}px` }
          : undefined
      }
    />
  )
}
