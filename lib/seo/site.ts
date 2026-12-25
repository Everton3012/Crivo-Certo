import { DEFAULT_BRAND_TAGLINE, getBrandName } from "@/lib/brand"

export const SITE_NAME = getBrandName()
export const SITE_TAGLINE = DEFAULT_BRAND_TAGLINE
export const SITE_DESCRIPTION =
  "Descubra, compare e escolha produtos sem complicação no Brasil. Rankings, comparações lado a lado, filtros inteligentes e guias práticos baseados em fichas oficiais."

export const INSTITUTIONAL_PATHS = [
  "/sobre",
  "/contato",
  "/politica-de-privacidade",
  "/politica-de-cookies",
  "/termos-de-uso",
  "/divulgacao-de-afiliados",
  "/politica-editorial",
] as const

export function getSiteUrl(
  env: Record<string, string | undefined> = process.env
): string {
  const configured = env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) {
    return configured.replace(/\/+$/, "")
  }

  const vercelUrl = env.VERCEL_URL?.trim()
  if (vercelUrl) {
    const withProtocol = vercelUrl.startsWith("http")
      ? vercelUrl
      : `https://${vercelUrl}`
    return withProtocol.replace(/\/+$/, "")
  }

  return "http://localhost:3000"
}

export function absoluteUrl(
  path: string,
  env: Record<string, string | undefined> = process.env
): string {
  const base = getSiteUrl(env)
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return normalizedPath === "/" ? base : `${base}${normalizedPath}`
}
