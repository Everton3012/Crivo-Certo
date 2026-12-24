import test from "node:test"
import assert from "node:assert/strict"
import {
  gerarConteudoAdsTxt,
  getAdSenseConfig,
  getSlotConfig,
} from "../lib/ads/config"

test("AdSense permanece desativado sem variáveis válidas", () => {
  const config = getAdSenseConfig({ NODE_ENV: "production" })
  assert.equal(config.isConfigured, false)
  assert.equal(config.publisherId, null)
  assert.equal(config.devPreview, false)
  assert.equal(getSlotConfig("home_mid", { NODE_ENV: "production" }), null)
})

test("valida estritamente publisher ID (ca-pub- + 16 dígitos) e slot ID", () => {
  const invalido = getAdSenseConfig({
    NODE_ENV: "production",
    NEXT_PUBLIC_ADSENSE_ENABLED: "true",
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: "ca-pub-12345",
    NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID: "abc",
  })
  assert.equal(invalido.isConfigured, false)
  assert.equal(invalido.slots.home_mid, null)

  const validoEnv = {
    NODE_ENV: "production",
    NEXT_PUBLIC_ADSENSE_ENABLED: "true",
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: "ca-pub-1234567890123456",
    NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID: "9876543210",
    NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_MID: "1122334455",
  }
  const slot = getSlotConfig("home_mid", validoEnv)
  assert.deepEqual(slot, {
    publisherId: "ca-pub-1234567890123456",
    slotId: "9876543210",
  })
  assert.deepEqual(getSlotConfig("category_mid", validoEnv), {
    publisherId: "ca-pub-1234567890123456",
    slotId: "1122334455",
  })
})

test("ads.txt nunca publica ID fictício e formata linha oficial quando configurado", () => {
  const pendente = gerarConteudoAdsTxt({})
  assert.equal(pendente.startsWith("#"), true)
  assert.equal(pendente.includes("f08c47fec0942fa0"), false)

  const configurado = gerarConteudoAdsTxt({
    NEXT_PUBLIC_ADSENSE_PUBLISHER_ID: "ca-pub-1234567890123456",
  })
  assert.equal(
    configurado,
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n"
  )
})
