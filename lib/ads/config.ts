import { SITE_NAME } from "@/lib/seo/site"

const PUBLISHER_ID_REGEX = /^ca-pub-\d{16}$/
const SLOT_ID_REGEX = /^\d{6,20}$/

export type AdSlotKey =
  | "home_mid"
  | "home_feed"
  | "category_mid"
  | "ranking_top"
  | "ranking_infeed"
  | "ranking_bottom"
  | "article_inarticle"
  | "sidebar"

export type AdSenseConfig = {
  enabled: boolean
  publisherId: string | null
  adsTxtPublisherId: string | null
  isConfigured: boolean
  devPreview: boolean
  slots: Record<AdSlotKey, string | null>
}

function sanitizePublisherId(raw?: string): string | null {
  if (!raw) return null
  const value = raw.trim()
  return PUBLISHER_ID_REGEX.test(value) ? value : null
}

function sanitizeSlotId(raw?: string): string | null {
  if (!raw) return null
  const value = raw.trim()
  return SLOT_ID_REGEX.test(value) ? value : null
}

export function getDefaultPublicAdEnv(): Record<string, string | undefined> {
  return {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_AD_NETWORK: process.env.NEXT_PUBLIC_AD_NETWORK,
    NEXT_PUBLIC_AD_DENSITY: process.env.NEXT_PUBLIC_AD_DENSITY,
    NEXT_PUBLIC_ADSTERRA_ENABLED: process.env.NEXT_PUBLIC_ADSTERRA_ENABLED,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY: process.env.NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL:
      process.env.NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_WIDTH:
      process.env.NEXT_PUBLIC_ADSTERRA_DISPLAY_WIDTH,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_HEIGHT:
      process.env.NEXT_PUBLIC_ADSTERRA_DISPLAY_HEIGHT,
    NEXT_PUBLIC_ADSTERRA_BANNER_KEY: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY,
    NEXT_PUBLIC_ADSTERRA_BANNER_SCRIPT_URL:
      process.env.NEXT_PUBLIC_ADSTERRA_BANNER_SCRIPT_URL,
    NEXT_PUBLIC_ADSTERRA_BANNER_WIDTH:
      process.env.NEXT_PUBLIC_ADSTERRA_BANNER_WIDTH,
    NEXT_PUBLIC_ADSTERRA_BANNER_HEIGHT:
      process.env.NEXT_PUBLIC_ADSTERRA_BANNER_HEIGHT,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_KEY: process.env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_KEY,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_SCRIPT_URL:
      process.env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_SCRIPT_URL,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_WIDTH:
      process.env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_WIDTH,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_HEIGHT:
      process.env.NEXT_PUBLIC_ADSTERRA_SIDEBAR_HEIGHT,
    NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID:
      process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID,
    NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL:
      process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL,
    NEXT_PUBLIC_ADSENSE_ENABLED: process.env.NEXT_PUBLIC_ADSENSE_ENABLED,
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID,
    NEXT_PUBLIC_ADSENSE_DEV_PREVIEW: process.env.NEXT_PUBLIC_ADSENSE_DEV_PREVIEW,
    NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID,
    NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED,
    NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID:
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID,
    NEXT_PUBLIC_ADSENSE_SLOT_RANKING_TOP:
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_TOP,
    NEXT_PUBLIC_ADSENSE_SLOT_RANKING_INFEED:
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_INFEED,
    NEXT_PUBLIC_ADSENSE_SLOT_RANKING_BOTTOM:
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_BOTTOM,
    NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INARTICLE:
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INARTICLE,
    NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
  }
}

export function getAdSenseConfig(
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): AdSenseConfig {
  const enabled = env.NEXT_PUBLIC_ADSENSE_ENABLED === "true"
  const publisherId = sanitizePublisherId(env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID)
  const isConfigured = Boolean(enabled && publisherId)
  const adsTxtPublisherId = publisherId
    ? publisherId.replace(/^ca-/, "")
    : null
  const devPreview =
    env.NODE_ENV !== "production" &&
    env.NEXT_PUBLIC_ADSENSE_DEV_PREVIEW === "true"

  return {
    enabled,
    publisherId,
    adsTxtPublisherId,
    isConfigured,
    devPreview,
    slots: {
      home_mid: sanitizeSlotId(env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID),
      home_feed: sanitizeSlotId(env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED),
      category_mid: sanitizeSlotId(env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID),
      ranking_top: sanitizeSlotId(env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_TOP),
      ranking_infeed: sanitizeSlotId(
        env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_INFEED
      ),
      ranking_bottom: sanitizeSlotId(
        env.NEXT_PUBLIC_ADSENSE_SLOT_RANKING_BOTTOM
      ),
      article_inarticle: sanitizeSlotId(
        env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INARTICLE
      ),
      sidebar: sanitizeSlotId(env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR),
    },
  }
}

export function getSlotConfig(
  slotKey: AdSlotKey,
  env: Record<string, string | undefined> = getDefaultPublicAdEnv()
): { publisherId: string; slotId: string } | null {
  const config = getAdSenseConfig(env)
  if (!config.isConfigured || !config.publisherId) return null
  const slotId = config.slots[slotKey]
  if (!slotId) return null
  return { publisherId: config.publisherId, slotId }
}

const ADS_TXT_RECORD_REGEX =
  /^[a-z0-9.-]+,\s*[a-zA-Z0-9_-]+,\s*(DIRECT|RESELLER)(,\s*[a-zA-Z0-9]+)?$/

export function parseExtraAdsTxtLines(
  raw?: string
): { validas: string[]; invalidas: string[] } {
  if (!raw?.trim()) return { validas: [], invalidas: [] }

  const validas: string[] = []
  const invalidas: string[] = []
  const seen = new Set<string>()

  const entries = raw
    .split(/\r?\n|\|/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("#"))

  for (const line of entries) {
    if (!ADS_TXT_RECORD_REGEX.test(line)) {
      invalidas.push(line)
      continue
    }
    const normalized = line
      .split(",")
      .map((part) => part.trim())
      .join(", ")
    if (!seen.has(normalized)) {
      seen.add(normalized)
      validas.push(normalized)
    }
  }

  return { validas, invalidas }
}

export function gerarConteudoAdsTxt(
  env: Record<string, string | undefined> = process.env
): string {
  const config = getAdSenseConfig(env)
  const lines: string[] = []
  const seen = new Set<string>()

  if (config.adsTxtPublisherId) {
    const googleLine = `google.com, ${config.adsTxtPublisherId}, DIRECT, f08c47fec0942fa0`
    lines.push(googleLine)
    seen.add(googleLine)
  }

  const extras = parseExtraAdsTxtLines(env.ADS_TXT_EXTRA_LINES)
  for (const line of extras.validas) {
    if (!seen.has(line)) {
      lines.push(line)
      seen.add(line)
    }
  }

  if (lines.length > 0) {
    return `${lines.join("\n")}\n`
  }

  return [
    `# ${SITE_NAME} — ads.txt ainda não configurado.`,
    "# Defina NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-XXXXXXXXXXXXXXXX e/ou ADS_TXT_EXTRA_LINES nas variáveis de ambiente.",
    "# Somente registros oficiais de redes aprovadas devem ser publicados aqui.",
    "",
  ].join("\n")
}

export const AD_SLOT_LABELS: Record<
  AdSlotKey,
  { nome: string; onde: string; formato: string }
> = {
  home_mid: {
    nome: "Home — Banner Intermediário",
    onde: "Entre rankings em destaque e categorias",
    formato: "Display responsivo horizontal",
  },
  home_feed: {
    nome: "Home — Feed Editorial",
    onde: "Entre guias/comparativos e transparência",
    formato: "Display responsivo horizontal",
  },
  category_mid: {
    nome: "Categoria — Intermediário",
    onde: "Entre rankings da categoria e guias/comparativos",
    formato: "Display responsivo horizontal",
  },
  ranking_top: {
    nome: "Ranking — Topo (após introdução)",
    onde: "Abaixo do resumo e critérios, antes da lista #1",
    formato: "Display responsivo horizontal",
  },
  ranking_infeed: {
    nome: "Ranking — Entre Grupos de Produtos",
    onde: "Após #3 (e #7 em rankings com 8+ itens)",
    formato: "In-feed / responsivo",
  },
  ranking_bottom: {
    nome: "Ranking — Pós-Comparativo",
    onde: "Após a tabela comparativa e antes do FAQ",
    formato: "Display responsivo horizontal",
  },
  article_inarticle: {
    nome: "Artigos e Comparativos — In-Article",
    onde: "Entre seções naturais de leitura",
    formato: "Fluid in-article",
  },
  sidebar: {
    nome: "Barra Lateral Desktop",
    onde: "Guias e comparativos em telas lg+ (sticky)",
    formato: "Display vertical / retângulo",
  },
}
