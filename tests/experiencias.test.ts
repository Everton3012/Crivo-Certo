import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  buscarNoPortal,
  getAlternativasPublicadas,
  getAnalisesPublicadas,
  getComparacoesMultiplasPublicadas,
  getProdutoById,
  getSelecoesEditoriaisPublicadas,
  getSelecoesNecessidadePublicadas,
  getSelecoesOrcamentoPublicadas,
  getTodasCategorias,
} from "../lib/catalogo"
import {
  buildProductAnalysisJsonLd,
  buildProductsItemListJsonLd,
} from "../lib/seo/jsonld"
import { importarCsvAfiliados } from "../lib/affiliates/csv-importer"
import { RESERVED_FORMAT_PREFIXES } from "../data/experiencias"
import { linksAfiliados } from "../data/links-afiliados"
import { produtos } from "../data/produtos"

test("todos os 6 novos formatos editoriais possuem conteúdo publicado", () => {
  assert.ok(getComparacoesMultiplasPublicadas().length >= 2)
  assert.ok(getSelecoesNecessidadePublicadas().length >= 2)
  assert.ok(getSelecoesOrcamentoPublicadas().length >= 2)
  assert.ok(getAlternativasPublicadas().length >= 2)
  assert.ok(getAnalisesPublicadas().length >= 2)
  assert.ok(getSelecoesEditoriaisPublicadas().length >= 2)
})

test("prefixos dos novos formatos não colidem com nenhuma categoria", () => {
  const catSlugs = new Set(getTodasCategorias().map((c) => c.slug))
  for (const prefixo of RESERVED_FORMAT_PREFIXES) {
    assert.equal(
      catSlugs.has(prefixo),
      false,
      `Colisão detectada com categoria: ${prefixo}`
    )
  }
})

test("JSON-LD de novos formatos nunca inclui preços, reviews ou aggregateRating inventados", () => {
  const analise = getAnalisesPublicadas()[0]
  const produto = getProdutoById(analise.produtoId)!

  const prodLd = buildProductAnalysisJsonLd(
    produto,
    `/analises/${analise.slug}`,
    { NEXT_PUBLIC_SITE_URL: "https://crivocerto.com.br" }
  )
  const prodRaw = JSON.stringify(prodLd)
  assert.equal(prodRaw.includes("aggregateRating"), false)
  assert.equal(prodRaw.includes("ratingValue"), false)
  assert.equal(prodRaw.includes('"offers"'), false)
  assert.equal(prodRaw.includes('"@type":"Product"'), false)
  assert.equal(prodLd["@type"], "WebPage")

  const compMult = getComparacoesMultiplasPublicadas()[0]
  const prodsComp = compMult.produtoIds
    .map((id) => getProdutoById(id))
    .filter((p) => p !== undefined)
  const listLd = buildProductsItemListJsonLd(
    {
      name: compMult.titulo,
      path: `/comparar/${compMult.slug}`,
      produtos: prodsComp,
    },
    { NEXT_PUBLIC_SITE_URL: "https://crivocerto.com.br" }
  )
  const listRaw = JSON.stringify(listLd)
  assert.equal(listRaw.includes("aggregateRating"), false)
  assert.equal(listRaw.includes('"offers"'), false)
  assert.equal(listRaw.includes('"@type":"Product"'), false)
  assert.equal(listLd.numberOfItems, prodsComp.length)
})

test("buscarNoPortal encontra conteúdos dos novos formatos editoriais", () => {
  const res = buscarNoPortal("apartamento pequeno")
  assert.ok(res.experiencias.length >= 1)
  assert.ok(
    res.experiencias.some(
      (e) => e.href === "/para/apartamento-pequeno-cozinha-e-limpeza"
    )
  )
})

test("data/links-afiliados.ts cobre todos os produtos do catálogo", () => {
  for (const prod of produtos) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(linksAfiliados, prod.id),
      `Produto ausente em data/links-afiliados.ts: ${prod.id}`
    )
  }
})

test("data/affiliate-links-template.csv é válido no importador oficial para todas as lojas base", () => {
  const csvPath = resolve(process.cwd(), "data/affiliate-links-template.csv")
  const csvContent = readFileSync(csvPath, "utf8")
  const result = importarCsvAfiliados(csvContent)
  assert.equal(result.delimitadorDetectado, ";")
  assert.equal(result.totalLinhas, produtos.length * 3)
  assert.equal(result.invalidas, 0)
  assert.equal(result.duplicadas, 0)
  assert.equal(result.validas, produtos.length * 3)
})
