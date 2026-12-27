import test from "node:test"
import assert from "node:assert/strict"
import {
  buildProductAnalysisJsonLd,
  buildProductsItemListJsonLd,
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

test("ItemList e análise JSON-LD evitam Product sem offers/review e não inventam preços ou notas", () => {
  const ranking = getRankingByCategoriaSlug(
    "casa-e-cozinha",
    "melhores-air-fryers"
  )!
  const itens = getProdutosDoRanking(ranking)
  const env = { NEXT_PUBLIC_SITE_URL: "https://exemplo.com.br" }

  const jsonLd = buildRankingItemListJsonLd(ranking, itens, env)
  const raw = JSON.stringify(jsonLd)
  assert.equal(raw.includes("aggregateRating"), false)
  assert.equal(raw.includes("ratingValue"), false)
  assert.equal(raw.includes('"offers"'), false)
  assert.equal(raw.includes('"@type":"Product"'), false)
  assert.equal(jsonLd.numberOfItems, 10)
  assert.equal(jsonLd.itemListElement[0]["@type"], "ListItem")
  assert.equal(jsonLd.itemListElement[0].name, itens[0].produto.nome)
  assert.equal(typeof jsonLd.itemListElement[0].description, "string")
  assert.ok(jsonLd.itemListElement[0].url.includes(`#produto-${itens[0].produto.id}`))

  const productsList = buildProductsItemListJsonLd(
    {
      name: "Seleção teste",
      path: "/selecoes/teste",
      produtos: [itens[0].produto],
    },
    env
  )
  const productsRaw = JSON.stringify(productsList)
  assert.equal(productsRaw.includes('"@type":"Product"'), false)
  assert.equal(productsRaw.includes('"offers"'), false)
  assert.equal(productsList.itemListElement[0].name, itens[0].produto.nome)

  const analysis = buildProductAnalysisJsonLd(
    itens[0].produto,
    "/analises/teste",
    env
  )
  const analysisRaw = JSON.stringify(analysis)
  assert.equal(analysis["@type"], "WebPage")
  assert.equal(analysisRaw.includes('"@type":"Product"'), false)
  assert.equal(analysisRaw.includes('"offers"'), false)
  assert.equal(analysisRaw.includes("aggregateRating"), false)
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
