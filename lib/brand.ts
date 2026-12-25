export const DEFAULT_BRAND_NAME = "Crivo Certo"
export const DEFAULT_BRAND_SHORT = "Crivo Certo"
export const DEFAULT_BRAND_MONOGRAM = "CC"
export const DEFAULT_BRAND_TAGLINE =
  "Descubra, compare e escolha sem complicação."
export const DEFAULT_BRAND_SUBTITLE = "Crivo Editorial · Brasil"

/**
 * Paleta Oficial Crivo Certo — Direção C: Revista Noturna (D-019, Dark-First)
 * Usada nos assets gerados via next/og, manifest.ts e documentação de marca.
 */
export const BRAND_COLORS = {
  // Superfícies Dark (Padrão)
  canvas: "#111113",
  surfaceSubtle: "#16161A",
  card: "#19191D",
  elevated: "#232329",
  border: "#2E2E36",

  // Tipografia Dark (WCAG AA+)
  text: "#F4F4F5",
  muted: "#A1A1AA",

  // Assinatura & Sinais Semânticos Dark
  coral: "#FF6B4A",
  coralHover: "#FF8266",
  coralLight: "#D9482B",
  gold: "#FBBF24",
  mint: "#4ADE80",
  amber: "#FB923C",
  sky: "#38BDF8",

  // Superfícies Light (Toggle opcional)
  lightCanvas: "#FAF9F7",
  lightCard: "#FFFFFF",
  lightText: "#18181B",
  lightMuted: "#52525B",
  lightBorder: "#E4E1DA",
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
