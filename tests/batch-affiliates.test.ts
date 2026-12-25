import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  aplicarAtualizacoesNoArquivoLinks,
  gerarLotePendentesLoja,
  processarRetornoLoteLinks,
} from "../lib/affiliates/batch-workflow"
import { validarUrlLoja } from "../lib/affiliates"
import {
  getMagaluStoreSlug,
  MagaluProvider,
} from "../lib/affiliates/providers/magalu"
import { getLoja } from "../data/lojas"
import { produtos } from "../data/produtos"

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

test("gerarLotePendentesLoja lista apenas pendentes e divide corretamente em blocos", () => {
  const ofertasMl = produtos
    .flatMap((p) => p.ofertas)
    .filter((o) => o.lojaId === "mercadolivre")
  const configuradosMl = ofertasMl.filter(
    (o) => o.statusLink === "afiliado_configurado" && o.urlAfiliado
  )
  const pendentesMl = ofertasMl.filter(
    (o) => o.statusLink !== "afiliado_configurado" || !o.urlAfiliado
  )

  for (const oferta of configuradosMl) {
    assert.equal(
      validarUrlLoja(oferta.urlAfiliado!, "mercadolivre").valido,
      true,
      `Link ML inválido: ${oferta.urlAfiliado}`
    )
  }

  const loteMl = gerarLotePendentesLoja("mercadolivre", 25)
  assert.equal(loteMl.totalPendentes, pendentesMl.length)
  assert.equal(loteMl.blocos.length, Math.ceil(pendentesMl.length / 25))
  if (loteMl.blocos[0]?.itens[0]) {
    assert.ok(
      loteMl.blocos[0].itens[0].urlOficial.startsWith(
        "https://lista.mercadolivre.com.br/"
      )
    )
  }

  // Testa divisão multi-bloco com tamanho 20 sobre os pendentes de Shopee (ou qualquer loja)
  const loteShopee = gerarLotePendentesLoja("shopee", 20)
  assert.equal(
    loteShopee.blocos.length,
    Math.ceil(loteShopee.totalPendentes / 20)
  )
  for (const bloco of loteShopee.blocos) {
    assert.ok(bloco.itens.length > 0 && bloco.itens.length <= 20)
  }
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

test("Shopee permanece inativa por padrão até aprovação (NEXT_PUBLIC_SHOPEE_ENABLED=true)", () => {
  assert.equal(getLoja("mercadolivre").ativo, true)
  assert.equal(getLoja("amazon").ativo, true)
  assert.equal(getLoja("shopee").ativo, false)
})
