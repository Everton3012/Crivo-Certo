import { createHash, createHmac, timingSafeEqual } from "node:crypto"

export const ADMIN_SESSION_COOKIE = "afiliados_ml_admin_session"
const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 horas
const MIN_SECRET_LENGTH = 16

type EnvMap = Record<string, string | undefined>

type SessionPayload = {
  role: "admin"
  iat: number
  exp: number
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest()
}

function hmacSign(data: string, secret: string): string {
  return createHmac("sha256", secret).update(data, "utf8").digest("base64url")
}

export function isAdminConfigured(env: EnvMap = process.env): boolean {
  const password = env.ADMIN_PASSWORD?.trim() ?? ""
  const secret = env.ADMIN_SESSION_SECRET?.trim() ?? ""
  return password.length >= 6 && secret.length >= MIN_SECRET_LENGTH
}

export function verifyAdminPassword(
  inputPassword: string,
  env: EnvMap = process.env
): boolean {
  if (!isAdminConfigured(env)) return false
  const expected = env.ADMIN_PASSWORD!.trim()
  return timingSafeEqual(sha256(inputPassword), sha256(expected))
}

export function createSessionToken(
  env: EnvMap = process.env,
  nowSeconds = Math.floor(Date.now() / 1000)
): string {
  if (!isAdminConfigured(env)) {
    throw new Error("Admin não configurado")
  }
  const secret = env.ADMIN_SESSION_SECRET!.trim()
  const payload: SessionPayload = {
    role: "admin",
    iat: nowSeconds,
    exp: nowSeconds + SESSION_TTL_SECONDS,
  }
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  )
  const signature = hmacSign(encoded, secret)
  return `${encoded}.${signature}`
}

export function verifySessionToken(
  token: string | undefined,
  env: EnvMap = process.env,
  nowSeconds = Math.floor(Date.now() / 1000)
): boolean {
  if (!token || !isAdminConfigured(env)) return false

  const parts = token.split(".")
  if (parts.length !== 2) return false
  const [encoded, providedSig] = parts
  if (!encoded || !providedSig) return false

  const secret = env.ADMIN_SESSION_SECRET!.trim()
  const expectedSig = hmacSign(encoded, secret)

  const providedBuf = Buffer.from(providedSig, "utf8")
  const expectedBuf = Buffer.from(expectedSig, "utf8")
  if (providedBuf.length !== expectedBuf.length) return false
  if (!timingSafeEqual(providedBuf, expectedBuf)) return false

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8")
    const payload = JSON.parse(raw) as Partial<SessionPayload>
    if (payload.role !== "admin") return false
    if (typeof payload.exp !== "number" || payload.exp <= nowSeconds) {
      return false
    }
    return true
  } catch {
    return false
  }
}
