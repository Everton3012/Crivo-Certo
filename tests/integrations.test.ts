import test from "node:test"
import assert from "node:assert/strict"
import { getGoogleApisStatusReport } from "../lib/integrations/analytics/google-apis"
import {
  getEditorialMediaStatusReport,
  searchEditorialImages,
} from "../lib/integrations/media/editorial-images"
import { getAllIntegrationsStatus } from "../lib/integrations/registry"

test("APIs Google ficam em pending_credentials sem credenciais completas (fail-closed)", () => {
  const emptyReport = getGoogleApisStatusReport({})
  assert.equal(emptyReport.length, 2)
  assert.equal(emptyReport[0].status, "pending_credentials")
  assert.equal(emptyReport[1].status, "pending_credentials")

  const configuredReport = getGoogleApisStatusReport({
    GSC_SITE_URL: "sc-domain:exemplo.com.br",
    GA4_PROPERTY_ID: "123456789",
    GOOGLE_SERVICE_ACCOUNT_EMAIL: "bot@projeto.iam.gserviceaccount.com",
    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY:
      "-----BEGIN PRIVATE KEY-----\nTESTE\n-----END PRIVATE KEY-----",
  })
  assert.equal(configuredReport[0].status, "ativo")
  assert.equal(configuredReport[1].status, "ativo")
})

test("APIs de mídia editorial são opcionais e fazem fallback seguro sem chave", async () => {
  const report = getEditorialMediaStatusReport({})
  assert.equal(report.length, 2)
  for (const item of report) {
    assert.equal(item.prioridade, "OPCIONAL")
    assert.equal(item.status, "pending_credentials")
  }

  const searchResult = await searchEditorialImages("cozinha moderna", {})
  assert.equal(searchResult.status, "pending_credentials")
  assert.equal(searchResult.items.length, 0)
})

test("Registry consolidado retorna afiliados, AdSense, SEO/Analytics e mídia editorial", () => {
  const list = getAllIntegrationsStatus({})
  const categories = new Set(list.map((i) => i.categoria))
  assert.equal(categories.has("afiliados"), true)
  assert.equal(categories.has("monetizacao"), true)
  assert.equal(categories.has("analytics_seo"), true)
  assert.equal(categories.has("midia_editorial"), true)
})
