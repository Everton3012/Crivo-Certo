"use client"

import Script from "next/script"
import { getAdSenseConfig } from "@/lib/ads/config"
import { getActiveAdNetwork } from "@/lib/ads/engine"
import { useConsentPreferences } from "@/lib/privacy/consent"

/**
 * Carrega adsbygoogle.js EXCLUSIVAMENTE quando:
 * 1. A rede ativa for Google AdSense (exclusividade mútua)
 * 2. NEXT_PUBLIC_ADSENSE_ENABLED=true e ca-pub válido
 * 3. O visitante tiver concedido consentimento de publicidade (LGPD)
 */
export function AdSenseScript() {
  const { hydrated, preferences } = useConsentPreferences()
  const activeNetwork = getActiveAdNetwork()
  const config = getAdSenseConfig()

  if (
    !hydrated ||
    preferences?.advertising !== true ||
    activeNetwork !== "adsense" ||
    !config.isConfigured ||
    !config.publisherId
  ) {
    return null
  }

  return (
    <Script
      id="google-adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.publisherId}`}
    />
  )
}
