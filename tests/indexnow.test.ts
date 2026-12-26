import test from "node:test"
import assert from "node:assert/strict"
import {
  filterEligibleIndexNowUrls,
  getIndexNowConfig,
  isValidIndexNowKey,
  submitIndexNowUrls,
} from "../lib/seo/indexnow"

const TEST_ENV = {
  NEXT_PUBLIC_SITE_URL: "https://crivocerto.exemplo.br",
  INDEXNOW_KEY: "abcd1234efgh5678ijkl9012",
}

test("IndexNow permanece fail-closed sem chave válida", () => {
  assert.equal(isValidIndexNowKey(undefined), false)
  assert.equal(isValidIndexNowKey("curta"), false)
  assert.equal(isValidIndexNowKey("chave invalida!"), false)
  assert.equal(isValidIndexNowKey("abcd1234efgh5678"), true)

  const cfg = getIndexNowConfig({
    NEXT_PUBLIC_SITE_URL: "https://crivocerto.exemplo.br",
  })
  assert.equal(cfg.configured, false)
  assert.equal(cfg.key, null)
  assert.equal(
    cfg.keyLocation,
    "https://crivocerto.exemplo.br/indexnow-key.txt"
  )
})

test("IndexNow filtra host divergente, rotas privadas/noindex e query strings e deduplica", () => {
  const { valid, rejected } = filterEligibleIndexNowUrls(
    [
      "https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers",
      "https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers",
      "https://crivocerto.exemplo.br/guias/como-escolher-air-fryer#secao",
      "https://crivocerto.exemplo.br/admin",
      "https://crivocerto.exemplo.br/api/health",
      "https://crivocerto.exemplo.br/buscar?q=tv",
      "https://crivocerto.exemplo.br/explorar?tipo=air-fryer",
      "https://outrosite.com/pagina",
    ],
    TEST_ENV
  )

  assert.deepEqual(valid, [
    "https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers",
    "https://crivocerto.exemplo.br/guias/como-escolher-air-fryer",
  ])
  assert.equal(rejected.length, 5)
})

test("IndexNow dry-run gera payload oficial sem disparar POST externo", async () => {
  const res = await submitIndexNowUrls(
    ["https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers"],
    { dryRun: true, env: TEST_ENV }
  )

  assert.equal(res.ok, true)
  assert.equal(res.status, "dry_run")
  assert.equal(res.submittedCount, 1)
  assert.deepEqual(res.payload, {
    host: "crivocerto.exemplo.br",
    key: TEST_ENV.INDEXNOW_KEY,
    keyLocation: "https://crivocerto.exemplo.br/indexnow-key.txt",
    urlList: [
      "https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers",
    ],
  })

  const noKey = await submitIndexNowUrls(
    ["https://crivocerto.exemplo.br/casa-e-cozinha/melhores-air-fryers"],
    { dryRun: false, env: { NEXT_PUBLIC_SITE_URL: TEST_ENV.NEXT_PUBLIC_SITE_URL } }
  )
  assert.equal(noKey.ok, false)
  assert.equal(noKey.status, "not_configured")
})
