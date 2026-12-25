export const DEFAULT_BRAND_NAME = "Crivo Certo"
export const DEFAULT_BRAND_SHORT = "Crivo Certo"
export const DEFAULT_BRAND_MONOGRAM = "CC"
export const DEFAULT_BRAND_TAGLINE =
  "Descubra, compare e escolha sem complicação."
export const DEFAULT_BRAND_SUBTITLE = "Descubra & Compare · Brasil"

export const BRAND_COLORS = {
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  blueSoft: "#EFF6FF",
  green: "#16A34A",
  greenDark: "#15803D",
  greenSoft: "#F0FDF4",
  yellow: "#FACC15",
  yellowSoft: "#FEFCE8",
  coral: "#F97360",
  coralDark: "#C2410C",
  coralSoft: "#FFF1EE",
  background: "#F8FAFC",
  white: "#FFFFFF",
  surfaceSubtle: "#F1F5F9",
  text: "#1F2937",
  muted: "#475569",
  border: "#E2E8F0",
  navy: "#0F172A",
} as const

export function getBrandName(
  env: Record<string, string | undefined> = process.env
): string {
  const configured = env.NEXT_PUBLIC_SITE_NAME?.trim()
  return configured || DEFAULT_BRAND_NAME
}

export function getBrandMonogram(name?: string): string {
  const source = (name ?? getBrandName()).trim()
  if (!source) return DEFAULT_BRAND_MONOGRAM

  const words = source
    .split(/\s+/)
    .map((w) => w.replace(/[^A-Za-zÀ-ÿ0-9]/g, ""))
    .filter(Boolean)

  if (words.length >= 2) {
    return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase()
  }

  return (words[0] ?? DEFAULT_BRAND_MONOGRAM).slice(0, 2).toUpperCase()
}
