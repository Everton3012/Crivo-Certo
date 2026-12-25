import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"

/**
 * Carrega variáveis de `.env.local` para scripts CLI locais sem depender
 * de pacotes externos (nunca sobrescreve variáveis já definidas no shell).
 */
export function loadEnvLocal(cwd = process.cwd()): void {
  const envPath = resolve(cwd, ".env.local")
  if (!existsSync(envPath)) return

  const raw = readFileSync(envPath, "utf8")
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eqIdx = trimmed.indexOf("=")
    if (eqIdx <= 0) continue

    const key = trimmed.slice(0, eqIdx).trim()
    let val = trimmed.slice(eqIdx + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    if (key && process.env[key] === undefined) {
      process.env[key] = val
    }
  }
}
