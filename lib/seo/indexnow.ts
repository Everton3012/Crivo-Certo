import { getSiteUrl } from "@/lib/seo/site"

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
export const INDEXNOW_KEY_FILE_PATH = "/indexnow-key.txt"
export const INDEXNOW_MAX_URLS_PER_BATCH = 10_000
const INDEXNOW_KEY_REGEX = /^[a-zA-Z0-9-]{8,128}$/
const DISALLOWED_PATH_PREFIXES = ["/admin", "/api", "/buscar"]

export type IndexNowConfig = {
  configured: boolean
  key: string | null
  host: string
  siteUrl: string
  keyLocation: string
}

export type IndexNowSubmitResult = {
  ok: boolean
  status: "submitted" | "dry_run" | "not_configured" | "no_valid_urls" | "error"
  httpStatus?: number
  submittedCount: number
  rejectedUrls: Array<{ url: string; reason: string }>
  payload?: {
    host: string
    key: string
    keyLocation: string
    urlList: string[]
  }
  message: string
}

export function isValidIndexNowKey(raw?: string): boolean {
  if (!raw?.trim()) return false
  return INDEXNOW_KEY_REGEX.test(raw.trim())
}

export function getIndexNowConfig(
  env: Record<string, string | undefined> = process.env
): IndexNowConfig {
  const siteUrl = getSiteUrl(env)
  const rawKey = env.INDEXNOW_KEY?.trim()
  const key = isValidIndexNowKey(rawKey) ? rawKey! : null
  const host = new URL(siteUrl).hostname

  return {
    configured: Boolean(key),
    key,
    host,
    siteUrl,
    keyLocation: `${siteUrl}${INDEXNOW_KEY_FILE_PATH}`,
  }
}

export function filterEligibleIndexNowUrls(
  urls: string[],
  env: Record<string, string | undefined> = process.env
): {
  valid: string[]
  rejected: Array<{ url: string; reason: string }>
} {
  const { host } = getIndexNowConfig(env)
  const valid: string[] = []
  const rejected: Array<{ url: string; reason: string }> = []
  const seen = new Set<string>()

  for (const raw of urls) {
    const trimmed = raw.trim()
    if (!trimmed) continue

    let parsed: URL
    try {
      parsed = new URL(trimmed)
    } catch {
      rejected.push({ url: trimmed, reason: "URL inválida" })
      continue
    }

    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      rejected.push({ url: trimmed, reason: "Protocolo não suportado" })
      continue
    }

    if (parsed.hostname.toLowerCase() !== host.toLowerCase()) {
      rejected.push({
        url: trimmed,
        reason: `Host divergente (esperado: ${host})`,
      })
      continue
    }

    if (parsed.search) {
      rejected.push({
        url: trimmed,
        reason: "URLs parametrizadas/filtros não são enviadas ao IndexNow",
      })
      continue
    }

    if (
      DISALLOWED_PATH_PREFIXES.some(
        (prefix) =>
          parsed.pathname === prefix || parsed.pathname.startsWith(`${prefix}/`)
      )
    ) {
      rejected.push({
        url: trimmed,
        reason: "Rota privada ou noindex não elegível",
      })
      continue
    }

    parsed.hash = ""
    const canonical = parsed.toString()
    if (seen.has(canonical)) continue
    seen.add(canonical)
    valid.push(canonical)
  }

  return { valid: valid.slice(0, INDEXNOW_MAX_URLS_PER_BATCH), rejected }
}

export async function submitIndexNowUrls(
  urls: string[],
  options: {
    dryRun?: boolean
    env?: Record<string, string | undefined>
    fetchImpl?: typeof fetch
  } = {}
): Promise<IndexNowSubmitResult> {
  const env = options.env ?? process.env
  const config = getIndexNowConfig(env)
  const { valid, rejected } = filterEligibleIndexNowUrls(urls, env)

  if (valid.length === 0) {
    return {
      ok: false,
      status: "no_valid_urls",
      submittedCount: 0,
      rejectedUrls: rejected,
      message: "Nenhuma URL elegível encontrada para envio ao IndexNow.",
    }
  }

  if (!config.configured || !config.key) {
    return {
      ok: false,
      status: "not_configured",
      submittedCount: 0,
      rejectedUrls: rejected,
      message:
        "INDEXNOW_KEY ausente ou inválida (8–128 caracteres alfanuméricos ou hífen).",
    }
  }

  const payload = {
    host: config.host,
    key: config.key,
    keyLocation: config.keyLocation,
    urlList: valid,
  }

  if (options.dryRun) {
    return {
      ok: true,
      status: "dry_run",
      submittedCount: valid.length,
      rejectedUrls: rejected,
      payload,
      message: `Dry-run validado com ${valid.length} URL(s) elegível(is). Nenhum POST enviado.`,
    }
  }

  const fetchFn = options.fetchImpl ?? fetch
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4500)

  try {
    const response = await fetchFn(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const ok = response.status === 200 || response.status === 202
    return {
      ok,
      status: ok ? "submitted" : "error",
      httpStatus: response.status,
      submittedCount: ok ? valid.length : 0,
      rejectedUrls: rejected,
      message: ok
        ? `IndexNow recebeu ${valid.length} URL(s) (HTTP ${response.status}). Recebimento não garante indexação imediata.`
        : `IndexNow retornou HTTP ${response.status}. Verifique domínio, chave e /indexnow-key.txt.`,
    }
  } catch (err) {
    return {
      ok: false,
      status: "error",
      submittedCount: 0,
      rejectedUrls: rejected,
      message:
        err instanceof Error
          ? `Falha ao enviar para IndexNow: ${err.message}`
          : "Falha de rede ao enviar para IndexNow.",
    }
  } finally {
    clearTimeout(timer)
  }
}
