export const DEFAULT_BRAND_NAME = "Crivo Certo"
export const DEFAULT_BRAND_SHORT = "Crivo Certo"
export const DEFAULT_BRAND_MONOGRAM = "CC"
export const DEFAULT_BRAND_TAGLINE = "Boas escolhas passam pelo crivo."
export const DEFAULT_BRAND_SUBTITLE = "Caderno de Curadoria · Brasil"

export const BRAND_COLORS = {
  paper: "#F7F5F0",
  white: "#FFFFFF",
  stone: "#EDEAE2",
  ink: "#111111",
  deepInk: "#141413",
  graphite: "#52504B",
  rule: "#D6D1C7",
  seal: "#A63429",
  sealDark: "#8A2920",
  sealSoft: "#F7EBE9",
  positive: "#1B5E43",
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
