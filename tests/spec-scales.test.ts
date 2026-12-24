import test from "node:test"
import assert from "node:assert/strict"
import {
  columnHasDifferences,
  computeColumnScales,
  parseNumericSpec,
} from "../lib/rankings/spec-scales"

test("parseNumericSpec extrai números reais e unidades físicas em pt-BR", () => {
  assert.deepEqual(parseNumericSpec("4,1 L total (2,6 L úteis)"), {
    value: 4.1,
    unit: "L",
  })
  assert.deepEqual(parseNumericSpec("1900 W"), { value: 1900, unit: "W" })
  assert.deepEqual(parseNumericSpec("5000 mAh"), { value: 5000, unit: "mAh" })
  assert.deepEqual(parseNumericSpec("63 g"), { value: 63, unit: "g" })
  assert.equal(parseNumericSpec("Mecânico (botões giratórios)"), null)
})

test("computeColumnScales gera barras proporcionais apenas com unidade compartilhada e variação real", () => {
  const scales = computeColumnScales([
    "4 L (cesto quadrado)",
    "5 L",
    "12 L",
    "4,1 L",
  ])
  assert.equal(scales[0]?.percent, 33)
  assert.equal(scales[1]?.percent, 42)
  assert.equal(scales[2]?.percent, 100)
  assert.equal(scales[3]?.unit, "L")

  // Valores idênticos não geram barra artificial
  const tied = computeColumnScales(["5000 mAh", "5000 mAh", "5000 mAh"])
  assert.deepEqual(tied, [null, null, null])

  // Textos qualitativos não geram barra
  const qualitative = computeColumnScales(["Mecânico", "Digital", "Touch"])
  assert.deepEqual(qualitative, [null, null, null])
})

test("columnHasDifferences detecta colunas idênticas vs divergentes", () => {
  assert.equal(columnHasDifferences(["5000 mAh", "5000 mAh"]), false)
  assert.equal(columnHasDifferences(["4 L", "5 L"]), true)
})
