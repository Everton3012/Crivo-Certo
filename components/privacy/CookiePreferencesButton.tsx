"use client"

import { Button } from "@/components/ui/button"

export function CookiePreferencesButton({
  className,
  variant = "link",
  label = "Gerenciar preferências de cookies",
}: {
  className?: string
  variant?: "link" | "outline" | "secondary" | "default"
  label?: string
}) {
  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={() => {
        window.dispatchEvent(new Event("afiliados-ml:open-cookie-settings"))
      }}
    >
      {label}
    </Button>
  )
}
