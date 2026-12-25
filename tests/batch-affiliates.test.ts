import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  aplicarAtualizacoesNoArquivoLinks,
  gerarLotePendentesLoja,
  processarRetornoLoteLinks,
} from "../lib/affiliates/batch-workflow"
import {
  getMagaluStoreSlug,
  MagaluProvider,
} from "../lib/affiliates/providers/magalu"

test("MagaluProvider gera busca e links oficiais na vitrine Magazine Você quando slug está configurada", async () => {
  assert.equal(getMagaluStoreSlug({}), null)
  assert.equal(
    getMagaluStoreSlug({ NEXT_PUBLIC_MAGALU_STORE_SLUG: "slug invalida!" }),
    null
  )
  assert.equal(
    getMagaluStoreSlug({ NEXT_PUBLIC_MAGALU_STORE_SLUG: "magazinecrivo" }),
    "magazinecrivo"
  )

  const urlBusca = MagaluProvider.buildOfficialSearchUrl("Air Fryer 5L", {
    NEXT_PUBLIC_MAGALU_STORE_SLUG: "magazinecrivo",
  })
  assert.equal(
    urlBusca,
    "https://www.magazinevoce.com.br/magazinecrivo/busca/Air%20Fryer%205L/"
  )

  const gen = await MagaluProvider.generateAffiliateLink(
    "https://www.magazineluiza.com.br/air-fryer-mondial/p/123456/",
    { env: { NEXT_PUBLIC_MAGALU_STORE_SLUG: "magazinecrivo" } }
  )
  assert.equal(gen.status, "ok")
  assert.equal(
    gen.affiliateUrl,
    "https://www.magazinevoce.com.br/magazinecrivo/air-fryer-mondial/p/123456/"
  )
})

test("gerarLotePendentesLoja divide os 47 produtos do Mercado Livre em blocos de 25", () => {
  const lote = gerarLotePendentesLoja("mercadolivre", 25)
  assert.equal(lote.totalPendentes, 47)
  assert.equal(lote.blocos.length, 2)
  assert.equal(lote.blocos[0].itens.length, 25)
  assert.equal(lote.blocos[1].itens.length, 22)
  assert.ok(
    lote.blocos[0].itens[0].urlOficial.startsWith(
      "https://lista.mercadolivre.com.br/"
    )
  )
})

test("processarRetornoLoteLinks valida modo posicional, modo explícito e rejeita domínio de outra loja", () => {
  const ordem = ["mondial-afn-40-bi", "mondial-afn-50-bi"]

  const posicional = processarRetornoLoteLinks(
    "mercadolivre",
    ordem,
    "https://meli.la/abc111\nhttps://mercadolivre.com/sec/xyz222"
  )
  assert.equal(posicional.valido, true)
  assert.equal(posicional.modoDetectado, "posicional")
  assert.equal(posicional.validas, 2)
  assert.equal(posicional.atualizacoes[0].produtoId, "mondial-afn-40-bi")
  assert.equal(posicional.atualizacoes[1].produtoId, "mondial-afn-50-bi")

  const explicito = processarRetornoLoteLinks(
    "mercadolivre",
    ordem,
    "samsung-galaxy-a55-5g;https://meli.la/a55real"
  )
  assert.equal(explicito.valido, true)
  assert.equal(explicito.modoDetectado, "explicito")
  assert.equal(explicito.atualizacoes[0].produtoId, "samsung-galaxy-a55-5g")

  const errado = processarRetornoLoteLinks(
    "mercadolivre",
    ordem,
    "https://s.shopee.com.br/link-da-shopee-no-ml"
  )
  assert.equal(errado.valido, false)
  assert.equal(errado.invalidas, 1)
})

test("aplicarAtualizacoesNoArquivoLinks atualiza data/links-afiliados.ts sem quebrar estrutura ou outras lojas", () => {
  const realContent = readFileSync(
    resolve(process.cwd(), "data/links-afiliados.ts"),
    "utf8"
  )
  const { conteudo, aplicados, naoEncontrados } =
    aplicarAtualizacoesNoArquivoLinks(realContent, [
      {
        produtoId: "mondial-afn-40-bi",
        lojaId: "mercadolivre",
        urlAfiliado: "https://meli.la/teste40bi",
      },
      {
        produtoId: "mondial-afn-40-bi",
        lojaId: "magalu",
        urlAfiliado: "https://www.magazinevoce.com.br/magazinecrivo/p/123/",
      },
    ])

  assert.equal(aplicados, 2)
  assert.deepEqual(naoEncontrados, [])
  assert.ok(conteudo.includes('mercadolivre: "https://meli.la/teste40bi"'))
  assert.ok(
    conteudo.includes(
      'magalu: "https://www.magazinevoce.com.br/magazinecrivo/p/123/"'
    )
  )
  assert.ok(conteudo.includes('"mondial-afn-50-bi": {'))
})
