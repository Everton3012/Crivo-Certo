import { getLoja } from "@/data/lojas"
import {
  validateHttpsAllowlist,
  type AffiliateProvider,
  type EnvMap,
} from "./types"

const MAGALU_SLUG_REGEX = /^[a-zA-Z0-9_-]{3,50}$/

export function getMagaluStoreSlug(env?: EnvMap): string | null {
  const raw = env
    ? env.NEXT_PUBLIC_MAGALU_STORE_SLUG?.trim() ||
      env.MAGALU_STORE_SLUG?.trim() ||
      env.MAGALU_PARTNER_ID?.trim()
    : process.env.NEXT_PUBLIC_MAGALU_STORE_SLUG?.trim() ||
      process.env.MAGALU_STORE_SLUG?.trim() ||
      process.env.MAGALU_PARTNER_ID?.trim()
  if (!raw || !MAGALU_SLUG_REGEX.test(raw)) return null
  return raw
}

export const MagaluProvider: AffiliateProvider = {
  id: "magalu",
  nome: "Magazine Luiza",
  capabilities: {
    officialAffiliateApi: false,
    officialCommercialApi: false,
    canSearchProducts: false,
    canGenerateAffiliateLink: true,
    supportsCsvImport: true,
    requiresManualPortalForLinks: false,
  },

  getConfigStatus(env: EnvMap = process.env) {
    const storeSlug = getMagaluStoreSlug(env)
    const required = ["NEXT_PUBLIC_MAGALU_STORE_SLUG"]
    const present: string[] = []
    if (env.NEXT_PUBLIC_MAGALU_STORE_SLUG?.trim()) {
      present.push("NEXT_PUBLIC_MAGALU_STORE_SLUG")
    } else if (env.MAGALU_STORE_SLUG?.trim()) {
      present.push("MAGALU_STORE_SLUG")
    } else if (env.MAGALU_PARTNER_ID?.trim()) {
      present.push("MAGALU_PARTNER_ID")
    }
    const missing = storeSlug ? [] : required

    return {
      lojaId: "magalu",
      nome: "Magazine Luiza",
      configured: Boolean(storeSlug),
      status: storeSlug ? "ativo_tag_manual" : "manual_only",
      envVarsRequired: required,
      envVarsPresent: present,
      envVarsMissing: missing,
      documentationNote:
        "Ao configurar NEXT_PUBLIC_MAGALU_STORE_SLUG (o nome da sua loja no Parceiro Magalu, ex.: magazinecrivo), todas as buscas oficiais e links de produto apontam automaticamente para sua vitrine magazinevoce.com.br/<sualoja>/.",
      capabilities: this.capabilities,
    }
  },

  validateAffiliateUrl(url: string) {
    const loja = getLoja("magalu")
    return validateHttpsAllowlist(url, loja.dominiosPermitidos, loja.nome)
  },

  buildOfficialSearchUrl(termoBusca: string, env?: EnvMap) {
    const termo = encodeURIComponent(termoBusca.trim().slice(0, 120))
    const storeSlug = getMagaluStoreSlug(env)
    if (storeSlug) {
      return `https://www.magazinevoce.com.br/${storeSlug}/busca/${termo}/`
    }
    return `https://www.magazineluiza.com.br/busca/${termo}/`
  },

  async searchProducts() {
    return {
      lojaId: "magalu",
      status: "unsupported",
      items: [],
      message: "Busca programática Magalu não está habilitada; configure NEXT_PUBLIC_MAGALU_STORE_SLUG para direcionar automaticamente para sua vitrine Magazine Você.",
    }
  },

  async generateAffiliateLink(
    originUrl: string,
    options?: { subIds?: string[]; env?: EnvMap }
  ) {
    const check = this.validateAffiliateUrl(originUrl)
    if (!check.valido) {
      return {
        lojaId: "magalu",
        status: "invalid_url",
        originUrl,
        message: check.motivo ?? "URL inválida para Magazine Luiza.",
      }
    }

    const env = options?.env ?? process.env
    const storeSlug = getMagaluStoreSlug(env)
    if (!storeSlug) {
      return {
        lojaId: "magalu",
        status: "manual_required",
        originUrl,
        portalUrl: "https://www.parceiromagalu.com.br/",
        message:
          "Configure NEXT_PUBLIC_MAGALU_STORE_SLUG ou converta o produto no painel oficial Parceiro Magalu e cadastre a URL magazinevoce.com.br.",
      }
    }

    const parsed = new URL(originUrl)
    const host = parsed.hostname.toLowerCase()
    if (host === "maga.lu") {
      return {
        lojaId: "magalu",
        status: "ok",
        originUrl,
        affiliateUrl: originUrl,
        message: "Link curto oficial maga.lu preservado integralmente.",
      }
    }

    if (host === "magazinevoce.com.br" || host === "www.magazinevoce.com.br") {
      const segmentos = parsed.pathname.split("/").filter(Boolean)
      const resto = segmentos.length > 1 ? `/${segmentos.slice(1).join("/")}/` : "/"
      return {
        lojaId: "magalu",
        status: "ok",
        originUrl,
        affiliateUrl: `https://www.magazinevoce.com.br/${storeSlug}${resto}`,
        message: `Link direcionado automaticamente para sua vitrine ${storeSlug} no Magazine Você.`,
      }
    }

    const cleanPath = parsed.pathname.startsWith("/")
      ? parsed.pathname
      : `/${parsed.pathname}`
    return {
      lojaId: "magalu",
      status: "ok",
      originUrl,
      affiliateUrl: `https://www.magazinevoce.com.br/${storeSlug}${cleanPath}`,
      message: `Link convertido automaticamente para sua vitrine oficial ${storeSlug} no Magazine Você.`,
    }
  },
}
