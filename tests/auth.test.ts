import test from "node:test"
import assert from "node:assert/strict"
import {
  createSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
  verifySessionToken,
} from "../lib/auth/session"

const VALID_ENV = {
  ADMIN_PASSWORD: "senha-forte-teste-123",
  ADMIN_SESSION_SECRET: "segredo-super-seguro-com-mais-de-32-chars!!",
}

test("auth permanece fail-closed sem credenciais adequadas", () => {
  assert.equal(isAdminConfigured({}), false)
  assert.equal(
    isAdminConfigured({ ADMIN_PASSWORD: "123", ADMIN_SESSION_SECRET: "curto" }),
    false
  )
  assert.equal(verifyAdminPassword("qualquer", {}), false)
  assert.equal(isAdminConfigured(VALID_ENV), true)
})

test("valida senha corretamente em tempo constante", () => {
  assert.equal(verifyAdminPassword(VALID_ENV.ADMIN_PASSWORD, VALID_ENV), true)
  assert.equal(verifyAdminPassword("senha-errada", VALID_ENV), false)
})

test("emite, valida, rejeita adulteração e expiração de token HMAC", () => {
  const now = 1_700_000_000
  const token = createSessionToken(VALID_ENV, now)

  assert.equal(verifySessionToken(token, VALID_ENV, now + 60), true)
  assert.equal(
    verifySessionToken(token + "x", VALID_ENV, now + 60),
    false
  )
  assert.equal(
    verifySessionToken(token, VALID_ENV, now + 60 * 60 * 9),
    false
  )
  assert.equal(
    verifySessionToken(
      token,
      {
        ...VALID_ENV,
        ADMIN_SESSION_SECRET: "outro-segredo-diferente-1234567890",
      },
      now + 60
    ),
    false
  )
})
