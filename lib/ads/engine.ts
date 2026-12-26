import {
  getAdSenseConfig,
  getDefaultPublicAdEnv,
  getSlotConfig,
  type AdSlotKey,
} from "@/lib/ads/config"

export type AdNetworkId = "none" | "adsterra" | "adsense"
export type AdDensityMode = "launch" | "full"

export type AdsterraDisplayConfig = {
  format: "display"
  key: string
  scriptUrl: string
  width: number
  height: number
}

export type AdsterraNativeConfig = {
  format: "native"
  containerId: string
  scriptUrl: string
}

export type AdsterraConfig = {
  enabled: boolean
  isConfigured: boolean
  display: AdsterraDisplayConfig | null
  banner: AdsterraDisplayConfig | null
  sidebar: AdsterraDisplayConfig | null
  native: AdsterraNativeConfig | null
  blockedFormats: readonly string[]
}

export type AdSlotPolicy = {
  slotKey: AdSlotKey
  pageType: "home" | "categoria" | "ranking" | "editorial"
  launchEnabled: boolean
  requiresConsent: boolean
  adsterraFormat: "display" | "banner" | "sidebar" | "native"
  minHeightClass: string
  descricao: string
}

export const ADSTERRA_BLOCKED_FORMATS = [
  "popunder",
  "direct-link-redirect",
  "social-bar-popup",
  "interstitial-intrusive",
  "push-notifications",
] as const

const HEX_32_REGEX = /^[a-f0-9]{32}$/i
const CONTAINER_ID_REGEX = /^container-[a-zA-Z0-9_-]{8,80}$/
const ALLOWED_ADSTERRA_HOST_SUFFIXES = [
  "bauval.org",
  "effectivegatecpm.com",
  "highperformanceformat.com",
  "profitabledisplaynetwork.com",
  "pl2.highperformanceformat.com",
  "www.highperformanceformat.com",
  "www.topcreativeformat.com",
] as const

function isAllowedAdsterraScriptUrl(raw?: string): string | null {
  if (!raw?.trim()) return null
  try {
    const parsed = new URL(raw.trim())
    if (parsed.protocol !== "https:") return null
    if (parsed.username || parsed.password) return null
    const host = parsed.hostname.toLowerCase()
    const allowed = ALLOWED_ADSTERRA_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`)
    )
    return allowed ? parsed.toString() : null
  } catch {
    return null
  }
}

export function getAdsterraConfig(
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): AdsterraConfig {
  const enabled = env.NEXT_PUBLIC_ADSTERRA_ENABLED === "true"

  const displayKeyRaw = env.NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY?.trim()
  const displayScriptUrl = isAllowedAdsterraScriptUrl(
    env.NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL
  )
  const displayWidth = Number(env.NEXT_PUBLIC_ADSTERRA_DISPLAY_WIDTH || "728")
  const displayHeight = Number(env.NEXT_PUBLIC_ADSTERRA_DISPLAY_HEIGHT || "90")
  const validDisplaySize =
    Number.isInteger(displayWidth) &&
    displayWidth >= 120 &&
    displayWidth <= 970 &&
    Number.isInteger(displayHeight) &&
    displayHeight >= 50 &&
    displayHeight <= 600

  const display: AdsterraDisplayConfig | null =
    enabled &&
    displayKeyRaw &&
    HEX_32_REGEX.test(displayKeyRaw) &&
    displayScriptUrl &&
    validDisplaySize
      ? {
          format: "display",
          key: displayKeyRaw,
          scriptUrl: displayScriptUrl,
          width: displayWidth,
          height: displayHeight,
        }
      : null

  const bannerKeyRaw = env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY?.trim()
  const bannerScriptUrl = isAllowedAdsterraScriptUrl(
    env.NEXT_PUBLIC_ADSTERRA_BANNER_SCRIPT_URL
  )
  const bannerWidth = Number(env.NEXT_PUBLIC_ADSTERRA_BANNER_WIDTH || "468")
  const bannerHeight = Number(env.NEXT_PUBLIC_ADSTERRA_BANNER_HEIGHT || "60")
  const validBannerSize =
    Number.isInteger(bannerWidth) &&
    bannerWidth >= 120 &&
    bannerWidth <= 970 &&
    Number.isInteger(bannerHeight) &&
    bannerHeight >= 50 &&
    bannerHeight <= 600

  const banner: AdsterraDisplayConfig | null =
    enabled &&
    bannerKeyRaw &&
    HEX_32_REGEX.test(bannerKeyRaw) &&
    bannerScriptUrl &&
    validBannerSize
      ? {
          format: "display",
          key: bannerKeyRaw,
          scriptUrl: bannerScriptUrl,
          width: bannerWidth,
          height: bannerHeight,
        }
      : null

  const sidebarKeyRaw = env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_KEY?.trim()
  const sidebarScriptUrl = isAllowedAdsterraScriptUrl(
    env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_SCRIPT_URL
  )
  const sidebarWidth = Number(env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_WIDTH || "160")
  const sidebarHeight = Number(env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_HEIGHT || "600")
  const validSidebarSize =
    Number.isInteger(sidebarWidth) &&
    sidebarWidth >= 120 &&
    sidebarWidth <= 200 &&
    Number.isInteger(sidebarHeight) &&
    sidebarHeight >= 50 &&
    sidebarHeight <= 700

  const sidebar: AdsterraDisplayConfig | null =
    enabled &&
    sidebarKeyRaw &&
    HEX_32_REGEX.test(sidebarKeyRaw) &&
    sidebarScriptUrl &&
    validSidebarSize
      ? {
          format: "display",
          key: sidebarKeyRaw,
          scriptUrl: sidebarScriptUrl,
          width: sidebarWidth,
          height: sidebarHeight,
        }
      : null

  const nativeContainerRaw = env.NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID?.trim()
  const nativeScriptUrl = isAllowedAdsterraScriptUrl(
    env.NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL
  )

  const native: AdsterraNativeConfig | null =
    enabled &&
    nativeContainerRaw &&
    CONTAINER_ID_REGEX.test(nativeContainerRaw) &&
    nativeScriptUrl
      ? {
          format: "native",
          containerId: nativeContainerRaw,
          scriptUrl: nativeScriptUrl,
        }
      : null

  return {
    enabled,
    isConfigured: Boolean(display || banner || sidebar || native),
    display,
    banner,
    sidebar,
    native,
    blockedFormats: ADSTERRA_BLOCKED_FORMATS,
  }
}

/**
 * Política conservadora de posicionamento inicial (Dia 1):
 * - Home: 1 posição discreta (`home_mid`)
 * - Categorias: 1 posição (`category_mid`)
 * - Rankings: 1 posição após comparativo (`ranking_bottom`), sem interromper recomendações
 * - Guias / artigos: 1–2 posições (`article_inarticle` + `sidebar` desktop)
 * Para expandir posições após validar UX/métricas, defina NEXT_PUBLIC_AD_DENSITY=full.
 */
export const AD_SLOT_POLICY: Record<AdSlotKey, AdSlotPolicy> = {
  home_mid: {
    slotKey: "home_mid",
    pageType: "home",
    launchEnabled: true,
    requiresConsent: true,
    adsterraFormat: "display",
    minHeightClass: "min-h-[100px] sm:min-h-[120px]",
    descricao: "Home — 1 posição discreta entre blocos editoriais.",
  },
  home_feed: {
    slotKey: "home_feed",
    pageType: "home",
    launchEnabled: false,
    requiresConsent: true,
    adsterraFormat: "native",
    minHeightClass: "min-h-[120px]",
    descricao: "Home — desativado no lançamento para manter máximo 1 bloco.",
  },
  category_mid: {
    slotKey: "category_mid",
    pageType: "categoria",
    launchEnabled: true,
    requiresConsent: true,
    adsterraFormat: "banner",
    minHeightClass: "min-h-[100px] sm:min-h-[120px]",
    descricao: "Categoria — 1 posição intermediária.",
  },
  ranking_top: {
    slotKey: "ranking_top",
    pageType: "ranking",
    launchEnabled: false,
    requiresConsent: true,
    adsterraFormat: "banner",
    minHeightClass: "min-h-[100px]",
    descricao: "Ranking topo — desativado no lançamento para priorizar escolha.",
  },
  ranking_infeed: {
    slotKey: "ranking_infeed",
    pageType: "ranking",
    launchEnabled: false,
    requiresConsent: true,
    adsterraFormat: "native",
    minHeightClass: "min-h-[120px]",
    descricao:
      "Ranking in-feed — desativado no lançamento para não interromper recomendações.",
  },
  ranking_bottom: {
    slotKey: "ranking_bottom",
    pageType: "ranking",
    launchEnabled: true,
    requiresConsent: true,
    adsterraFormat: "native",
    minHeightClass: "min-h-[120px]",
    descricao: "Ranking — 1 posição após tabela comparativa e antes do FAQ.",
  },
  article_inarticle: {
    slotKey: "article_inarticle",
    pageType: "editorial",
    launchEnabled: true,
    requiresConsent: true,
    adsterraFormat: "native",
    minHeightClass: "min-h-[120px]",
    descricao: "Guias e formatos longos — posição in-article.",
  },
  sidebar: {
    slotKey: "sidebar",
    pageType: "editorial",
    launchEnabled: true,
    requiresConsent: true,
    adsterraFormat: "sidebar",
    minHeightClass: "min-h-[250px]",
    descricao: "Barra lateral desktop (lg+) em guias/artigos.",
  },
}

export function getAdDensityMode(
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): AdDensityMode {
  return env.NEXT_PUBLIC_AD_DENSITY === "full" ? "full" : "launch"
}

/**
 * Exclusividade mútua estrita: nunca ativa AdSense e Adsterra ao mesmo tempo.
 */
export function getActiveAdNetwork(
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): AdNetworkId {
  const override = env.NEXT_PUBLIC_AD_NETWORK?.trim().toLowerCase()
  const adsterra = getAdsterraConfig(env)
  const adsense = getAdSenseConfig(env)

  if (override === "none") return "none"
  if (override === "adsense") return adsense.isConfigured ? "adsense" : "none"
  if (override === "adsterra") return adsterra.isConfigured ? "adsterra" : "none"

  // Modo automático: prioriza AdSense se aprovado/configurado; senão Adsterra se configurado
  if (adsense.isConfigured) return "adsense"
  if (adsterra.isConfigured) return "adsterra"
  return "none"
}

export type ResolvedAdSlot =
  | {
      network: "none"
      reason: "no_network_configured" | "disabled_by_launch_policy" | "slot_not_configured"
      policy: AdSlotPolicy
    }
  | {
      network: "adsense"
      policy: AdSlotPolicy
      publisherId: string
      slotId: string
    }
  | {
      network: "adsterra"
      policy: AdSlotPolicy
      unit: AdsterraDisplayConfig | AdsterraNativeConfig
      mobileFallbackUnit?: AdsterraDisplayConfig
    }

export function resolveAdSlot(
  slotKey: AdSlotKey,
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): ResolvedAdSlot {
  const policy = AD_SLOT_POLICY[slotKey]
  const density = getAdDensityMode(env)

  if (density === "launch" && !policy.launchEnabled) {
    return {
      network: "none",
      reason: "disabled_by_launch_policy",
      policy,
    }
  }

  const active = getActiveAdNetwork(env)
  if (active === "none") {
    return {
      network: "none",
      reason: "no_network_configured",
      policy,
    }
  }

  if (active === "adsense") {
    const slot = getSlotConfig(slotKey, env)
    if (!slot) {
      return { network: "none", reason: "slot_not_configured", policy }
    }
    return {
      network: "adsense",
      policy,
      publisherId: slot.publisherId,
      slotId: slot.slotId,
    }
  }

  const adsterra = getAdsterraConfig(env)
  const unit =
    policy.adsterraFormat === "native"
      ? adsterra.native ?? adsterra.display ?? adsterra.banner
      : policy.adsterraFormat === "sidebar"
        ? adsterra.sidebar
        : policy.adsterraFormat === "banner"
          ? adsterra.banner ?? adsterra.display ?? adsterra.native
          : adsterra.display ?? adsterra.banner ?? adsterra.native

  if (!unit) {
    return { network: "none", reason: "slot_not_configured", policy }
  }

  const mobileFallbackUnit =
    unit.format === "display" &&
    unit.width > 340 &&
    adsterra.display &&
    adsterra.display.width <= 340
      ? adsterra.display
      : undefined

  return {
    network: "adsterra",
    policy,
    unit,
    ...(mobileFallbackUnit ? { mobileFallbackUnit } : {}),
  }
}
