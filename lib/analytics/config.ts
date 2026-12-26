const GA4_ID_REGEX = /^G-[A-Z0-9]{6,16}$/

export function getGa4MeasurementId(
  env: Record<string, string | undefined> = process.env
): string | null {
  const raw = env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim()
  if (!raw) return null
  return GA4_ID_REGEX.test(raw) ? raw : null
}

export function getGoogleSiteVerification(
  env: Record<string, string | undefined> = process.env
): string | undefined {
  const raw = env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
  return raw ? raw : undefined
}

export function getBingSiteVerification(
  env: Record<string, string | undefined> = process.env
): string | undefined {
  const raw = env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim()
  return raw ? raw : undefined
}
