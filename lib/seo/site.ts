export const SITE_NAME = "Afiliados ML"
export const SITE_TAGLINE =
  "Rankings, comparativos e guias de compra independentes para o Brasil"
export const SITE_DESCRIPTION =
  "Portal editorial de recomendações de produtos com rankings curados, comparativos objetivos e guias de compra baseados em especificações oficiais dos fabricantes."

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
