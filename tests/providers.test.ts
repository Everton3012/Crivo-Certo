import test from "node:test"
import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import {
  AmazonProvider,
  extrairAsinAmazon,
} from "../lib/affiliates/providers/amazon"
import { MagaluProvider } from "../lib/affiliates/providers/magalu"
import { MercadoLivreProvider } from "../lib/affiliates/providers/mercadolivre"
import { getProvidersStatusReport } from "../lib/affiliates/providers/registry"
import {
  buildShopeeAuthHeader,
  ShopeeProvider,
} from "../lib/affiliates/providers/shopee"

test("Shopee buildShopeeAuthHeader gera assinatura SHA-256 exata da documentação oficial", () => {
  const appId = "123456"
  const secret = "minha-chave-secreta"
  const payload = '{"query":"{ productOfferV2 { nodes { itemId } } }"}'
  const timestamp = 1704067200

  const expectedSig = createHash("sha256")
    .update(`${appId}${timestamp}${payload}${secret}`, "utf8")
    .digest("hex")

  assert.equal(
    buildShopeeAuthHeader(appId, secret, payload, timestamp),
    `SHA256 Credential=${appId}, Timestamp=${timestamp}, Signature=${expectedSig}`
  )
})

test("ShopeeProvider retorna pending_credentials sem chaves e rejeita domínio inválido", async () => {
  const semCred = await ShopeeProvider.generateAffiliateLink(
    "https://shopee.com.br/produto-i.1.2",
    { env: {} }
  )
  assert.equal(semCred.status, "pending_credentials")

  const invalido = await ShopeeProvider.generateAffiliateLink(
    "https://dominio-falso.com/produto",
    { env: { SHOPEE_APP_ID: "1", SHOPEE_APP_SECRET: "2" } }
  )
  assert.equal(invalido.status, "invalid_url")
})

test("MercadoLivreProvider informa honestamente portal manual sem inventar parâmetros", async () => {
  const res = await MercadoLivreProvider.generateAffiliateLink(
    "https://produto.mercadolivre.com.br/MLB-12345-air-fryer"
  )
  assert.equal(res.status, "manual_required")
  assert.equal(res.affiliateUrl, undefined)
  assert.equal(res.portalUrl, "https://www.mercadolivre.com.br/afiliados")

  const searchRes = await MercadoLivreProvider.searchProducts("air fryer", 5, {})
  assert.equal(searchRes.status, "pending_credentials")
})

test("AmazonProvider extrai ASIN e aplica tag oficial sem cloaking", async () => {
  assert.equal(
    extrairAsinAmazon("https://www.amazon.com.br/dp/B0ABCDEF12/ref=sr_1_1"),
    "B0ABCDEF12"
  )
  assert.equal(
    extrairAsinAmazon("https://www.amazon.com.br/gp/product/B012345678?th=1"),
    "B012345678"
  )

  const semTag = await AmazonProvider.generateAffiliateLink(
    "https://www.amazon.com.br/dp/B0ABCDEF12",
    { env: {} }
  )
  assert.equal(semTag.status, "pending_credentials")

  const comTag = await AmazonProvider.generateAffiliateLink(
    "https://www.amazon.com.br/dp/B0ABCDEF12/ref=sr_1_1",
    { env: { AMAZON_ASSOCIATE_TAG: "afiliadosml-20" } }
  )
  assert.equal(comTag.status, "ok")
  assert.equal(
    comTag.affiliateUrl,
    "https://www.amazon.com.br/dp/B0ABCDEF12?tag=afiliadosml-20"
  )
})

test("MagaluProvider e registry reportam os 4 provedores", async () => {
  const res = await MagaluProvider.generateAffiliateLink(
    "https://www.magazineluiza.com.br/produto/p/123/"
  )
  assert.equal(res.status, "manual_required")

  const report = getProvidersStatusReport({})
  assert.equal(report.length, 4)
})
