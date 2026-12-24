import test from "node:test"
import assert from "node:assert/strict"
import {
  DEFAULT_BRAND_NAME,
  getBrandMonogram,
  getBrandName,
} from "../lib/brand"
import { SITE_NAME } from "../lib/seo/site"

test("getBrandName retorna marca padrão e respeita override de NEXT_PUBLIC_SITE_NAME", () => {
  assert.equal(getBrandName({}), DEFAULT_BRAND_NAME)
  assert.equal(getBrandName({ NEXT_PUBLIC_SITE_NAME: "   " }), DEFAULT_BRAND_NAME)
  assert.equal(
    getBrandName({ NEXT_PUBLIC_SITE_NAME: "Garimpo Certo" }),
    "Garimpo Certo"
  )
  assert.equal(SITE_NAME, getBrandName())
})

test("getBrandMonogram deriva iniciais em maiúsculas", () => {
  assert.equal(getBrandMonogram("Crivo Certo"), "CC")
  assert.equal(getBrandMonogram("Garimpo Certo"), "GC")
  assert.equal(getBrandMonogram("Crivo"), "CR")
  assert.equal(getBrandMonogram(""), "CC")
})
