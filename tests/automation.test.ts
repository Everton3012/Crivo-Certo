import test from "node:test"
import assert from "node:assert/strict"
import {
  CSV_SAMPLE_TEMPLATE,
  importarCsvAfiliados,
} from "../lib/affiliates/csv-importer"
import { auditarLinksAfiliados } from "../lib/affiliates/link-manager"
import { gerarRascunhoRanking } from "../lib/rankings/draft-builder"
import { FaixaPrecoReferenciaSchema } from "../lib/validators/catalogo"

test("auditarLinksAfiliados contabiliza corretamente cobertura e zero links inválidos", () => {
  const audit = auditarLinksAfiliados()
  assert.ok(audit.totalOfertas > 0)
  assert.equal(audit.totalInvalidos, 0)
  assert.equal(
    audit.totalConfigurados + audit.totalPendentes,
    audit.totalOfertas
  )
})

test("importarCsvAfiliados valida template com ponto-e-vírgula e nunca publica automaticamente", () => {
  const res = importarCsvAfiliados(CSV_SAMPLE_TEMPLATE)
  assert.equal(res.delimitadorDetectado, ";")
  assert.equal(res.totalLinhas, 2)
  assert.equal(res.validas, 2)
  assert.equal(res.invalidas, 0)
  assert.equal(res.itens[0]?.payload?.statusPublicacao, "rascunho")
})

test("importarCsvAfiliados detecta duplicações, vírgula e domínio inválido", () => {
  const csv = [
    "produtoId,lojaId,urlAfiliado",
    "mondial-afn-40-bi,amazon,https://www.amazon.com.br/dp/B0ABCDEF12",
    "mondial-afn-40-bi,amazon,https://www.amazon.com.br/dp/B0ABCDEF12",
    'mondial-afn-50-bi,shopee,"https://site-invalido.com/item"',
  ].join("\n")

  const res = importarCsvAfiliados(csv)
  assert.equal(res.delimitadorDetectado, ",")
  assert.equal(res.duplicadas, 1)
  assert.equal(res.validas, 1)
  assert.equal(res.invalidas, 2)
})

test("gerarRascunhoRanking produz ranking Zod válido em status rascunho e detecta slug duplicado", () => {
  const ok = gerarRascunhoRanking({
    titulo: "Melhores Air Fryers para Casal",
    slug: "melhores-air-fryers-para-casal",
    categoriaSlug: "casa-e-cozinha",
    palavraChavePrincipal: "air fryer para casal",
    produtoIds: ["mondial-afn-40-bi", "philips-walita-ri9252", "oster-ofrt520"],
    criteriosSelecao: [
      "Capacidade compacta ideal para até 2 ou 3 pessoas",
      "Potência compatível com preparo rápido diário",
      "Facilidade de limpeza e tamanho na bancada",
    ],
  })
  assert.equal(ok.valido, true)
  assert.equal(ok.ranking?.status, "rascunho")
  assert.ok(ok.seoScore > 0)

  const duplicado = gerarRascunhoRanking({
    titulo: "Air Fryers Duplicadas",
    slug: "melhores-air-fryers",
    categoriaSlug: "casa-e-cozinha",
    palavraChavePrincipal: "air fryer",
    produtoIds: ["mondial-afn-40-bi"],
    criteriosSelecao: [
      "Critério um de teste suficiente",
      "Critério dois de teste suficiente",
      "Critério três de teste suficiente",
    ],
  })
  assert.equal(duplicado.valido, false)
})

test("FaixaPrecoReferenciaSchema e CSV validam intervalo médio de referência opcional", () => {
  const ok = FaixaPrecoReferenciaSchema.safeParse({
    minBrl: 320,
    maxBrl: 450,
    verificadoEm: "2026-12-27",
    fonte: "Pesquisa manual nas lojas parceiras",
  })
  assert.equal(ok.success, true)

  const invertido = FaixaPrecoReferenciaSchema.safeParse({
    minBrl: 500,
    maxBrl: 300,
    verificadoEm: "2026-12-27",
    fonte: "Pesquisa manual",
  })
  assert.equal(invertido.success, false)

  const negativo = FaixaPrecoReferenciaSchema.safeParse({
    minBrl: -10,
    maxBrl: 200,
    verificadoEm: "2026-12-27",
    fonte: "Pesquisa manual",
  })
  assert.equal(negativo.success, false)

  const csv = [
    "produtoId;lojaId;urlAfiliado;precoRefMin;precoRefMax;precoRefFonte",
    "mondial-afn-40-bi;amazon;https://www.amazon.com.br/dp/B0ABCDEF12;R$ 320,00;450;Pesquisa ML e Amazon",
    "mondial-afn-50-bi;amazon;https://www.amazon.com.br/dp/B0ABCDEF34;600;400;Pesquisa inválida",
  ].join("\n")

  const res = importarCsvAfiliados(csv)
  assert.equal(res.validas, 1)
  assert.equal(res.invalidas, 1)
  assert.equal(res.itens[0]?.payload?.faixaPrecoReferencia?.minBrl, 320)
  assert.equal(res.itens[0]?.payload?.faixaPrecoReferencia?.maxBrl, 450)
  assert.equal(
    res.itens[0]?.payload?.faixaPrecoReferencia?.fonte,
    "Pesquisa ML e Amazon"
  )
})
