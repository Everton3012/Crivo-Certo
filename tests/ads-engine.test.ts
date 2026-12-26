import test from "node:test"
import assert from "node:assert/strict"
import {
  gerarConteudoAdsTxt,
  parseExtraAdsTxtLines,
} from "../lib/ads/config"
import {
  ADSTERRA_BLOCKED_FORMATS,
  getActiveAdNetwork,
  getAdsterraConfig,
  resolveAdSlot,
} from "../lib/ads/engine"

const VALID_HEX = "0123456789abcdef0123456789abcdef"
const VALID_SIDEBAR_HEX = "abcdef0123456789abcdef0123456789"
const VALID_BANNER_HEX = "ff1c02d3b8610bb716a7d58b7e0440fb"
const VALID_DISPLAY_URL = "https://bauval.org/22/0123456789abcdef0123456789abcdef"
const VALID_BANNER_URL = "https://bauval.org/22/ff1c02d3b8610bb716a7d58b7e0440fb"
const VALID_SIDEBAR_URL = "https://bauval.org/22/abcdef0123456789abcdef0123456789"
const VALID_NATIVE_URL =
  "https://bauval.org/21/0123456789abcdef0123456789abcdef"

test("Adsterra rejeita hosts fora da allowlist, HTTP e formatos intrusivos permanecem bloqueados", () => {
  const empty = getAdsterraConfig({ NODE_ENV: "production" })
  assert.equal(empty.isConfigured, false)
  assert.ok(ADSTERRA_BLOCKED_FORMATS.includes("popunder"))
  assert.ok(ADSTERRA_BLOCKED_FORMATS.includes("push-notifications"))

  const badHost = getAdsterraConfig({
    NEXT_PUBLIC_ADSTERRA_ENABLED: "true",
    NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY: VALID_HEX,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL: "https://evil.example/invoke.js",
  })
  assert.equal(badHost.display, null)
  assert.equal(badHost.isConfigured, false)

  const httpUrl = getAdsterraConfig({
    NEXT_PUBLIC_ADSTERRA_ENABLED: "true",
    NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID: "container-12345678",
    NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL:
      "http://www.highperformanceformat.com/invoke.js",
  })
  assert.equal(httpUrl.native, null)
})

test("exclusividade mútua impede AdSense e Adsterra ativos simultaneamente", () => {
  const bothEnv = {
    NEXT_PUBLIC_ADSENSE_ENABLED: "true",
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: "ca-pub-1234567890123456",
    NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID: "1234567890",
    NEXT_PUBLIC_ADSTERRA_ENABLED: "true",
    NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY: VALID_HEX,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL: VALID_DISPLAY_URL,
  }

  assert.equal(getActiveAdNetwork(bothEnv), "adsense")
  assert.equal(
    getActiveAdNetwork({ ...bothEnv, NEXT_PUBLIC_AD_NETWORK: "adsterra" }),
    "adsterra"
  )
  assert.equal(
    getActiveAdNetwork({ ...bothEnv, NEXT_PUBLIC_AD_NETWORK: "none" }),
    "none"
  )
})

test("política inicial de lançamento (launch) limita posições conservadoramente", () => {
  const env = {
    NEXT_PUBLIC_AD_NETWORK: "adsterra",
    NEXT_PUBLIC_ADSTERRA_ENABLED: "true",
    NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY: VALID_HEX,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL: VALID_DISPLAY_URL,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_KEY: VALID_SIDEBAR_HEX,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_SCRIPT_URL: VALID_SIDEBAR_URL,
    NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID: "container-abcdef1234",
    NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL: VALID_NATIVE_URL,
  }

  assert.equal(resolveAdSlot("home_mid", env).network, "adsterra")
  assert.equal(resolveAdSlot("category_mid", env).network, "adsterra")
  assert.equal(resolveAdSlot("ranking_bottom", env).network, "adsterra")
  assert.equal(resolveAdSlot("article_inarticle", env).network, "adsterra")
  const sidebarSlot = resolveAdSlot("sidebar", env)
  assert.equal(sidebarSlot.network, "adsterra")
  if (sidebarSlot.network === "adsterra") {
    assert.equal(sidebarSlot.unit.format, "display")
    if (sidebarSlot.unit.format === "display") {
      assert.equal(sidebarSlot.unit.key, VALID_SIDEBAR_HEX)
    }
  }

  const blockedHomeFeed = resolveAdSlot("home_feed", env)
  assert.equal(blockedHomeFeed.network, "none")
  if (blockedHomeFeed.network === "none") {
    assert.equal(blockedHomeFeed.reason, "disabled_by_launch_policy")
  }
  assert.equal(resolveAdSlot("ranking_top", env).network, "none")
  assert.equal(resolveAdSlot("ranking_infeed", env).network, "none")

  assert.equal(
    resolveAdSlot("ranking_top", { ...env, NEXT_PUBLIC_AD_DENSITY: "full" })
      .network,
    "adsterra"
  )
})

test("ads.txt valida e deduplica linhas extras IAB sem publicar linhas inválidas", () => {
  const parsed = parseExtraAdsTxtLines(
    "example.com, 12345, DIRECT|invalid line|example.com, 12345, DIRECT|partner.net, abcd, RESELLER, f08c47fec0942fa0"
  )
  assert.equal(parsed.validas.length, 2)
  assert.equal(parsed.invalidas.length, 1)

  const txt = gerarConteudoAdsTxt({
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: "ca-pub-1234567890123456",
    ADS_TXT_EXTRA_LINES:
      "example.com, 12345, DIRECT\ngoogle.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\nbad-entry",
  })
  assert.equal(
    txt,
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\nexample.com, 12345, DIRECT\n"
  )
})

test("banner horizontal 468x60 usa fallback mobile 300x250 e sidebar ignora unidades largas", () => {
  const env = {
    NEXT_PUBLIC_AD_NETWORK: "adsterra",
    NEXT_PUBLIC_AD_DENSITY: "full",
    NEXT_PUBLIC_ADSTERRA_ENABLED: "true",
    NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY: VALID_HEX,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL: VALID_DISPLAY_URL,
    NEXT_PUBLIC_ADSTERRA_DISPLAY_WIDTH: "300",
    NEXT_PUBLIC_ADSTERRA_DISPLAY_HEIGHT: "250",
    NEXT_PUBLIC_ADSTERRA_BANNER_KEY: VALID_BANNER_HEX,
    NEXT_PUBLIC_ADSTERRA_BANNER_SCRIPT_URL: VALID_BANNER_URL,
    NEXT_PUBLIC_ADSTERRA_BANNER_WIDTH: "468",
    NEXT_PUBLIC_ADSTERRA_BANNER_HEIGHT: "60",
    NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID: "container-abcdef1234",
    NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL: VALID_NATIVE_URL,
  }

  const categorySlot = resolveAdSlot("category_mid", env)
  assert.equal(categorySlot.network, "adsterra")
  if (categorySlot.network === "adsterra") {
    assert.equal(categorySlot.unit.format, "display")
    if (categorySlot.unit.format === "display") {
      assert.equal(categorySlot.unit.key, VALID_BANNER_HEX)
      assert.equal(categorySlot.unit.width, 468)
      assert.equal(categorySlot.unit.height, 60)
    }
    assert.equal(categorySlot.mobileFallbackUnit?.key, VALID_HEX)
    assert.equal(categorySlot.mobileFallbackUnit?.width, 300)
  }

  const rankingTopSlot = resolveAdSlot("ranking_top", env)
  assert.equal(rankingTopSlot.network, "adsterra")
  if (rankingTopSlot.network === "adsterra" && rankingTopSlot.unit.format === "display") {
    assert.equal(rankingTopSlot.unit.key, VALID_BANNER_HEX)
    assert.equal(rankingTopSlot.mobileFallbackUnit?.key, VALID_HEX)
  }

  const sidebarMissing = resolveAdSlot("sidebar", env)
  assert.equal(sidebarMissing.network, "none")
  if (sidebarMissing.network === "none") {
    assert.equal(sidebarMissing.reason, "slot_not_configured")
  }

  const sidebarTooWide = resolveAdSlot("sidebar", {
    ...env,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_KEY: VALID_BANNER_HEX,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_SCRIPT_URL: VALID_BANNER_URL,
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_WIDTH: "468",
    NEXT_PUBLIC_ADSTERRA_SIDEBAR_HEIGHT: "60",
  })
  assert.equal(sidebarTooWide.network, "none")
  if (sidebarTooWide.network === "none") {
    assert.equal(sidebarTooWide.reason, "slot_not_configured")
  }
})
