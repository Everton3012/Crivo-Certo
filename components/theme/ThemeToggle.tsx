"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

const THEME_STORAGE_KEY = "crivo-theme"
const THEME_EVENT = "crivo-theme-change"

type ThemeMode = "dark" | "light"

function readTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark"
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  const handler = () => callback()
  window.addEventListener(THEME_EVENT, handler)
  window.addEventListener("storage", handler)
  return () => {
    window.removeEventListener(THEME_EVENT, handler)
    window.removeEventListener("storage", handler)
  }
}

export function applyTheme(next: ThemeMode): void {
  if (typeof document === "undefined") return
  const root = document.documentElement
  if (next === "dark") {
    root.classList.add("dark")
    root.style.colorScheme = "dark"
  } else {
    root.classList.remove("dark")
    root.style.colorScheme = "light"
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    // Storage pode estar indisponível em navegação privada estrita
  }
  window.dispatchEvent(new Event(THEME_EVENT))
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readTheme,
    () => "dark" as ThemeMode
  )
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      aria-label={
        isDark ? "Alternar para modo claro" : "Alternar para modo escuro"
      }
      title={isDark ? "Modo claro" : "Modo escuro"}
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {isDark ? (
        <Sun className="size-4 text-warning" aria-hidden="true" />
      ) : (
        <Moon className="size-4 text-foreground" aria-hidden="true" />
      )}
    </button>
  )
}
