export const DEFAULT_BRAND_NAME = "Crivo Certo"
export const DEFAULT_BRAND_SHORT = "Crivo Certo"
export const DEFAULT_BRAND_MONOGRAM = "CC"
export const DEFAULT_BRAND_TAGLINE = "Boas escolhas passam pelo crivo."
export const DEFAULT_BRAND_SUBTITLE = "Rankings e Guias · Brasil"

export const BRAND_COLORS = {
  petrol: "#0F4C5C",
  petrolDark: "#0A3844",
  sage: "#2D6A4F",
  cream: "#FAF8F4",
  paper: "#FFFFFF",
  linen: "#F2EFE9",
  graphite: "#182026",
  coral: "#C85A3A",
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
