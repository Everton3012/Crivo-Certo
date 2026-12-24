import test from "node:test"
import assert from "node:assert/strict"
import {
  construirUrlBuscaOficial,
  resolverLinkOferta,
  validarUrlLoja,
} from "../lib/affiliates"

test("aceita URLs HTTPS dentro da allowlist de cada loja", () => {
  assert.equal(
    validarUrlLoja(
      "https://produto.mercadolivre.com.br/MLB-123456-teste",
      "mercadolivre"
    ).valido,
    true
  )
  assert.equal(
    validarUrlLoja("https://meli.la/abc123", "mercadolivre").valido,
    true
  )
  assert.equal(
    validarUrlLoja("https://shopee.com.br/product/1/2", "shopee").valido,
    true
  )
  assert.equal(
    validarUrlLoja("https://www.amazon.com.br/dp/B000000000", "amazon").valido,
    true
  )
})

test("rejeita HTTP, javascript: e domínios fora da allowlist", () => {
  assert.equal(
    validarUrlLoja(
      "http://produto.mercadolivre.com.br/MLB-123",
      "mercadolivre"
    ).valido,
    false
  )
  assert.equal(
    validarUrlLoja("javascript:alert(1)", "mercadolivre").valido,
    false
  )
  assert.equal(
    validarUrlLoja("https://site-malicioso.com/amazon.com.br", "amazon").valido,
    false
  )
  assert.equal(
    validarUrlLoja("https://user:pass@shopee.com.br/item", "shopee").valido,
    false
  )
})

test("fallback gera busca oficial transparente e inclui rel patrocinado", () => {
  const resolvido = resolverLinkOferta(
    {
      lojaId: "mercadolivre",
      termoBusca: "Air Fryer Mondial 4L",
      statusLink: "busca_oficial_pendente",
    },
    { nome: "Air Fryer Mondial 4L" }
  )
  assert.equal(resolvido.tipoLink, "busca_oficial")
  assert.equal(resolvido.rel, "noopener noreferrer nofollow sponsored")
  assert.equal(
    resolvido.url,
    "https://lista.mercadolivre.com.br/air-fryer-mondial-4l"
  )
})

test("construirUrlBuscaOficial inclui tag Amazon somente se válida", () => {
  const anterior = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG
  try {
    delete process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG
    const semTag = construirUrlBuscaOficial("amazon", "Galaxy A55")
    assert.equal(semTag, "https://www.amazon.com.br/s?k=Galaxy+A55")

    process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG = "meutag-20"
    const comTag = construirUrlBuscaOficial("amazon", "Galaxy A55")
    assert.equal(
      comTag,
      "https://www.amazon.com.br/s?k=Galaxy+A55&tag=meutag-20"
    )

    process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG = "tag invalida!"
    const invalida = construirUrlBuscaOficial("amazon", "Galaxy A55")
    assert.equal(invalida.includes("tag="), false)
  } finally {
    if (anterior === undefined) {
      delete process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG
    } else {
      process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG = anterior
    }
  }
})
