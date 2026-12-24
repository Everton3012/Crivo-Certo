import type { LojaId } from "@/lib/validators/catalogo"

export type EnvMap = Record<string, string | undefined>

export type ProviderCapabilities = {
  officialAffiliateApi: boolean
  officialCommercialApi: boolean
  canSearchProducts: boolean
  canGenerateAffiliateLink: boolean
  supportsCsvImport: boolean
  requiresManualPortalForLinks: boolean
}

export type ProviderConfigStatus = {
  lojaId: LojaId
  nome: string
  configured: boolean
  status:
    | "ativo_api"
    | "ativo_tag_manual"
    | "manual_only"
    | "pending_credentials"
  envVarsRequired: string[]
  envVarsPresent: string[]
  envVarsMissing: string[]
  documentationNote: string
  capabilities: ProviderCapabilities
}

export type ProviderProductCandidate = {
  externalId: string
  nome: string
  urlOriginal: string
  urlAfiliado?: string
  imagem?: string
  lojaId: LojaId
  origem: string
  atualizadoEm: string
}

export type ProviderSearchResult = {
  lojaId: LojaId
  status: "ok" | "pending_credentials" | "unsupported" | "error"
  items: ProviderProductCandidate[]
  message?: string
}

export type ProviderLinkGenerationResult = {
  lojaId: LojaId
  status:
    | "ok"
    | "manual_required"
    | "pending_credentials"
    | "invalid_url"
    | "error"
  originUrl: string
  affiliateUrl?: string
  portalUrl?: string
  message: string
}

export type UrlValidationResult = {
  valido: boolean
  motivo?: string
}

export interface AffiliateProvider {
  readonly id: LojaId
  readonly nome: string
  readonly capabilities: ProviderCapabilities
  getConfigStatus(env?: EnvMap): ProviderConfigStatus
  validateAffiliateUrl(url: string): UrlValidationResult
  buildOfficialSearchUrl(termoBusca: string, env?: EnvMap): string
  searchProducts(
    query: string,
    limit?: number,
    env?: EnvMap
  ): Promise<ProviderSearchResult>
  generateAffiliateLink(
    originUrl: string,
    options?: { subIds?: string[]; env?: EnvMap }
  ): Promise<ProviderLinkGenerationResult>
}

export function slugifyStoreQuery(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
}

export function validateHttpsAllowlist(
  urlBruta: string,
  allowlist: string[],
  nomeLoja: string
): UrlValidationResult {
  const trimmed = urlBruta.trim()
  if (!trimmed) {
    return { valido: false, motivo: "URL vazia." }
  }

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return { valido: false, motivo: "Formato de URL inválido." }
  }

  if (parsed.protocol !== "https:") {
    return {
      valido: false,
      motivo: "Apenas links HTTPS são permitidos por segurança.",
    }
  }

  if (parsed.username || parsed.password) {
    return {
      valido: false,
      motivo: "Credenciais embutidas na URL não são permitidas.",
    }
  }

  const host = parsed.hostname.toLowerCase()
  const allowed = allowlist.some((item) => {
    const p = item.toLowerCase()
    return host === p || host.endsWith(`.${p}`)
  })

  if (!allowed) {
    return {
      valido: false,
      motivo: `Domínio "${parsed.hostname}" não pertence à allowlist da loja ${nomeLoja}.`,
    }
  }

  return { valido: true }
}
