export type IntegrationPriority =
  | "ESSENCIAL"
  | "RECOMENDADA"
  | "OPCIONAL"
  | "DESNECESSARIA"

export type IntegrationCategory =
  | "afiliados"
  | "analytics_seo"
  | "midia_editorial"
  | "monetizacao"

export type IntegrationState =
  | "ativo"
  | "ativo_parcial"
  | "manual_only"
  | "pending_credentials"
  | "desativado"

export type IntegrationStatusItem = {
  id: string
  nome: string
  categoria: IntegrationCategory
  prioridade: IntegrationPriority
  status: IntegrationState
  custo: string
  autenticacao: string
  resumo: string
  variaveisEnv: string[]
  observacao?: string
}

export async function fetchJsonWithTimeout<T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = 4500
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })

    if (!response.ok) {
      return {
        ok: false,
        error: `HTTP ${response.status} ao consultar serviço externo.`,
      }
    }

    const data = (await response.json()) as T
    return { ok: true, data }
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return { ok: false, error: `Timeout após ${timeoutMs}ms.` }
    }
    return { ok: false, error: "Falha de rede ao consultar serviço externo." }
  } finally {
    clearTimeout(timer)
  }
}
