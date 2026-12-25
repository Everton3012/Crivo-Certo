import { getLoja } from "@/data/lojas"
import {
  validateHttpsAllowlist,
  type AffiliateProvider,
  type EnvMap,
} from "./types"

const AMAZON_TAG_REGEX = /^[a-zA-Z0-9_-]{3,40}$/
const AMAZON_ASIN_REGEX = /\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/i

function getAmazonTag(env?: EnvMap): string | null {
  const raw = env
    ? env.AMAZON_ASSOCIATE_TAG?.trim() ||
      env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG?.trim()
    : process.env.AMAZON_ASSOCIATE_TAG?.trim() ||
      process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG?.trim()
  if (!raw || !AMAZON_TAG_REGEX.test(raw)) return null
  return raw
}

export function extrairAsinAmazon(urlBruta: string): string | null {
  try {
    const parsed = new URL(urlBruta)
    const match = parsed.pathname.match(AMAZON_ASIN_REGEX)
    return match ? match[1].toUpperCase() : null
  } catch {
    return null
  }
}

export const AmazonProvider: AffiliateProvider = {
  id: "amazon",
  nome: "Amazon Brasil",
  capabilities: {
    officialAffiliateApi: true,
    officialCommercialApi: false,
    canSearchProducts: false,
    canGenerateAffiliateLink: true,
    supportsCsvImport: true,
    requiresManualPortalForLinks: false,
  },

  getConfigStatus(env: EnvMap = process.env) {
    const tag = getAmazonTag(env)
    const hasCreatorsKeys = Boolean(
      env.AMAZON_ACCESS_KEY?.trim() && env.AMAZON_SECRET_KEY?.trim() && tag
    )
    const required = [
      "AMAZON_ASSOCIATE_TAG",
      "AMAZON_ACCESS_KEY",
      "AMAZON_SECRET_KEY",
    ]
    const present = required.filter((k) => Boolean(env[k]?.trim()))
    if (!present.includes("AMAZON_ASSOCIATE_TAG") && tag) {
      present.push("NEXT_PUBLIC_AMAZON_AFFILIATE_TAG")
    }
    const missing = required.filter((k) => {
      if (k === "AMAZON_ASSOCIATE_TAG") return !tag
      return !env[k]?.trim()
    })

    return {
      lojaId: "amazon",
      nome: "Amazon Brasil",
      configured: Boolean(tag),
      status: hasCreatorsKeys
        ? "ativo_api"
        : tag
          ? "ativo_tag_manual"
          : "pending_credentials",
      envVarsRequired: required,
      envVarsPresent: present,
      envVarsMissing: missing,
      documentationNote:
        "Com AMAZON_ASSOCIATE_TAG ativa, o adaptador gera links diretos oficiais (?tag=...) por ASIN sem cloaking. A Amazon migrou a PA-API 5.0 para a Creators API no Associates Central, exigindo ao menos 10 vendas qualificadas nos últimos 30 dias para liberar chaves.",
      capabilities: {
        ...this.capabilities,
        canSearchProducts: hasCreatorsKeys,
      },
    }
  },

  validateAffiliateUrl(url: string) {
    const loja = getLoja("amazon")
    return validateHttpsAllowlist(url, loja.dominiosPermitidos, loja.nome)
  },

  buildOfficialSearchUrl(termoBusca: string, env?: EnvMap) {
    const url = new URL("https://www.amazon.com.br/s")
    url.searchParams.set("k", termoBusca.trim().slice(0, 120))
    const tag = getAmazonTag(env)
    if (tag) {
      url.searchParams.set("tag", tag)
    }
    return url.toString()
  },

  async searchProducts(query: string, limit = 8, env: EnvMap = process.env) {
    void query
    void limit
    const hasKeys = Boolean(
      env.AMAZON_ACCESS_KEY?.trim() &&
        env.AMAZON_SECRET_KEY?.trim() &&
        getAmazonTag(env)
    )
    if (!hasKeys) {
      return {
        lojaId: "amazon",
        status: "pending_credentials",
        items: [],
        message:
          "Configure AMAZON_ASSOCIATE_TAG, AMAZON_ACCESS_KEY e AMAZON_SECRET_KEY após atingir elegibilidade da Creators API (10 vendas qualificadas em 30 dias).",
      }
    }

    return {
      lojaId: "amazon",
      status: "unsupported",
      items: [],
      message:
        "Consulta programática à Amazon Creators API aguarda SDK/endpoint oficial homologado com as chaves da conta. Utilize links diretos por ASIN ou SiteStripe até ativação.",
    }
  },

  async generateAffiliateLink(
    originUrl: string,
    options?: { subIds?: string[]; env?: EnvMap }
  ) {
    const check = this.validateAffiliateUrl(originUrl)
    if (!check.valido) {
      return {
        lojaId: "amazon",
        status: "invalid_url",
        originUrl,
        message: check.motivo ?? "URL inválida para a Amazon Brasil.",
      }
    }

    const env = options?.env ?? process.env
    const tag = getAmazonTag(env)
    if (!tag) {
      return {
        lojaId: "amazon",
        status: "pending_credentials",
        originUrl,
        portalUrl: "https://associados.amazon.com.br/",
        message:
          "Configure AMAZON_ASSOCIATE_TAG (ex.: seutag-20) para gerar links oficiais com tag da Amazon Brasil.",
      }
    }

    const parsed = new URL(originUrl)
    if (parsed.hostname.toLowerCase() === "amzn.to") {
      return {
        lojaId: "amazon",
        status: "ok",
        originUrl,
        affiliateUrl: originUrl,
        message: "Link curto oficial amzn.to preservado integralmente.",
      }
    }

    const asin = extrairAsinAmazon(originUrl)
    if (asin) {
      const cleanUrl = new URL(`https://www.amazon.com.br/dp/${asin}`)
      cleanUrl.searchParams.set("tag", tag)
      return {
        lojaId: "amazon",
        status: "ok",
        originUrl,
        affiliateUrl: cleanUrl.toString(),
        message: `Link oficial Amazon gerado para o ASIN ${asin} com tag configurada.`,
      }
    }

    parsed.searchParams.set("tag", tag)
    return {
      lojaId: "amazon",
      status: "ok",
      originUrl,
      affiliateUrl: parsed.toString(),
      message: "Tag oficial da Amazon Brasil aplicada à URL informada.",
    }
  },
}
