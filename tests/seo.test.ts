import test from "node:test"
import assert from "node:assert/strict"
import {
  buildRankingItemListJsonLd,
  serializeJsonLd,
} from "../lib/seo/jsonld"
import { absoluteUrl, getSiteUrl } from "../lib/seo/site"
import { getProdutosDoRanking, getRankingByCategoriaSlug } from "../lib/catalogo"

test("serializeJsonLd escapa < para evitar injeção XSS", () => {
  const out = serializeJsonLd({ texto: "</script><script>alert(1)</script>" })
  assert.equal(out.includes("<"), false)
  assert.equal(out.includes("\\u003c/script>"), true)
})

test("ItemList JSON-LD não contém preços, reviews ou aggregateRating inventados", () => {
  const ranking = getRankingByCategoriaSlug(
    "casa-e-cozinha",
    "melhores-air-fryers"
  )!
  const itens = getProdutosDoRanking(ranking)
  const jsonLd = buildRankingItemListJsonLd(ranking, itens, {
    NEXT_PUBLIC_SITE_URL: "https://exemplo.com.br",
  })
  const raw = JSON.stringify(jsonLd)
  assert.equal(raw.includes("aggregateRating"), false)
  assert.equal(raw.includes("ratingValue"), false)
  assert.equal(raw.includes('"offers"'), false)
  assert.equal(jsonLd.numberOfItems, 10)
})

test("getSiteUrl e absoluteUrl normalizam barras corretamente", () => {
  assert.equal(
    getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://afiliadosml.com.br///" }),
    "https://afiliadosml.com.br"
  )
  assert.equal(
    absoluteUrl("/rankings", {
      NEXT_PUBLIC_SITE_URL: "https://afiliadosml.com.br/",
    }),
    "https://afiliadosml.com.br/rankings"
  )
})
