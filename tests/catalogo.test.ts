import test from "node:test"
import assert from "node:assert/strict"
import {
  buscarNoPortal,
  getCategoriasAtivas,
  getComparativosPublicados,
  getGuiasPublicados,
  getRankingByCategoriaSlug,
  getRankingsPublicados,
  getTodasCategorias,
  getTodosRankings,
  validarIntegridadeCatalogo,
} from "../lib/catalogo"

test("catálogo inteiro passa na validação Zod e integridade referencial", () => {
  const resultado = validarIntegridadeCatalogo()
  assert.deepEqual(resultado.erros, [])
  assert.equal(resultado.valido, true)
})

test("não existem categorias ativas vazias", () => {
  const todas = getTodasCategorias()
  const ativas = getCategoriasAtivas()
  assert.equal(ativas.length, todas.length)
  assert.ok(ativas.length >= 8)
})

test("rotas legadas obrigatórias permanecem publicadas", () => {
  assert.ok(getRankingByCategoriaSlug("teclados", "melhor-teclado-ate-200"))
  assert.ok(getRankingByCategoriaSlug("mouses", "melhor-mouse-para-fps"))
  assert.ok(
    getRankingByCategoriaSlug("headsets", "melhor-headset-custo-beneficio")
  )
})

test("ranking em rascunho não é exposto nos helpers públicos", () => {
  const todos = getTodosRankings()
  const publicados = getRankingsPublicados()
  assert.ok(todos.length > publicados.length)
  assert.equal(
    getRankingByCategoriaSlug(
      "tecnologia",
      "melhores-smartwatches-custo-beneficio"
    ),
    undefined
  )
})

test("ranking de air fryers possui exatamente 10 modelos reais", () => {
  const airFryers = getRankingByCategoriaSlug(
    "casa-e-cozinha",
    "melhores-air-fryers"
  )
  assert.ok(airFryers)
  assert.equal(airFryers.itens.length, 10)
})

test("guias e comparativos publicados existem", () => {
  assert.ok(getGuiasPublicados().length >= 5)
  assert.ok(getComparativosPublicados().length >= 3)
})

test("busca no portal é insensível a acentos e retorna resultados", () => {
  const res = buscarNoPortal("robo aspirador")
  assert.ok(res.total > 0)
  assert.ok(
    res.rankings.some((r) => r.slug === "melhores-aspiradores-robo")
  )
})
