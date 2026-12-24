import Script from "next/script"
import { getAdSenseConfig } from "@/lib/ads/config"

export function AdSenseScript() {
  const config = getAdSenseConfig()

  if (!config.isConfigured || !config.publisherId) {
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
