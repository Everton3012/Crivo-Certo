import { createHash } from "node:crypto"
import { z } from "zod"
import { getLoja } from "@/data/lojas"
import {
  validateHttpsAllowlist,
  type AffiliateProvider,
  type EnvMap,
} from "./types"

const SHOPEE_GRAPHQL_ENDPOINT = "https://open-api.affiliate.shopee.com.br/graphql"
const REQUEST_TIMEOUT_MS = 8000

const ShopeeProductOfferResponseSchema = z.object({
  data: z
    .object({
      productOfferV2: z
        .object({
          nodes: z.array(
            z.object({
              itemId: z.union([z.string(), z.number()]),
              productName: z.string(),
              productLink: z.string().url(),
              offerLink: z.string().url().optional(),
              imageUrl: z.string().url().optional(),
            })
          ),
        })
        .optional(),
    })
    .optional(),
  errors: z.array(z.object({ message: z.string() })).optional(),
})

const ShopeeShortLinkResponseSchema = z.object({
  data: z
    .object({
      generateShortLink: z
        .object({
          shortLink: z.string().url(),
        })
        .optional(),
    })
    .optional(),
  errors: z.array(z.object({ message: z.string() })).optional(),
})

export function buildShopeeAuthHeader(
  appId: string,
  secret: string,
  payloadString: string,
  timestamp = Math.floor(Date.now() / 1000)
): string {
  const base = `${appId}${timestamp}${payloadString}${secret}`
  const signature = createHash("sha256").update(base, "utf8").digest("hex")
  return `SHA256 Credential=${appId}, Timestamp=${timestamp}, Signature=${signature}`
}

async function postShopeeGraphql(
  query: string,
  variables: Record<string, unknown>,
  env: EnvMap
): Promise<unknown> {
  const appId = env.SHOPEE_APP_ID?.trim() ?? ""
  const secret = env.SHOPEE_APP_SECRET?.trim() ?? ""
  const payloadString = JSON.stringify({ query, variables })
  const authHeader = buildShopeeAuthHeader(appId, secret, payloadString)

  const res = await fetch(SHOPEE_GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: authHeader,
    },
    body: payloadString,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  const text = await res.text()
  if (!res.ok) {
    throw new Error(`Shopee Open API erro HTTP ${res.status}: ${text.slice(0, 200)}`)
  }

  return JSON.parse(text) as unknown
}

export const ShopeeProvider: AffiliateProvider = {
  id: "shopee",
  nome: "Shopee",
  capabilities: {
    officialAffiliateApi: true,
    officialCommercialApi: false,
    canSearchProducts: true,
    canGenerateAffiliateLink: true,
    supportsCsvImport: true,
    requiresManualPortalForLinks: false,
  },

  getConfigStatus(env: EnvMap = process.env) {
    const required = ["SHOPEE_APP_ID", "SHOPEE_APP_SECRET"]
    const present = required.filter((k) => Boolean(env[k]?.trim()))
    const missing = required.filter((k) => !env[k]?.trim())
    const configured = missing.length === 0

    return {
      lojaId: "shopee",
      nome: "Shopee",
      configured,
      status: configured ? "ativo_api" : "pending_credentials",
      envVarsRequired: required,
      envVarsPresent: present,
      envVarsMissing: missing,
      documentationNote:
        "Integração oficial via Shopee Affiliate Open API (GraphQL em open-api.affiliate.shopee.com.br/graphql) com assinatura SHA-256. Suporta productOfferV2 e generateShortLink após aprovação das credenciais no painel de afiliados Shopee.",
      capabilities: this.capabilities,
    }
  },

  validateAffiliateUrl(url: string) {
    const loja = getLoja("shopee")
    return validateHttpsAllowlist(url, loja.dominiosPermitidos, loja.nome)
  },

  buildOfficialSearchUrl(termoBusca: string) {
    const termo = termoBusca.trim().slice(0, 120)
    return `https://shopee.com.br/search?keyword=${encodeURIComponent(termo)}`
  },

  async searchProducts(query: string, limit = 8, env: EnvMap = process.env) {
    const config = this.getConfigStatus(env)
    if (!config.configured) {
      return {
        lojaId: "shopee",
        status: "pending_credentials",
        items: [],
        message:
          "Configure SHOPEE_APP_ID e SHOPEE_APP_SECRET para consultar ofertas via Shopee Affiliate Open API.",
      }
    }

    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 20)
    const gql = `
      query SearchOffers($keyword: String!, $limit: Int!) {
        productOfferV2(keyword: $keyword, page: 1, limit: $limit) {
          nodes {
            itemId
            productName
            productLink
            offerLink
            imageUrl
          }
        }
      }
    `

    try {
      const json = await postShopeeGraphql(
        gql,
        { keyword: query.trim().slice(0, 120), limit: safeLimit },
        env
      )
      const parsed = ShopeeProductOfferResponseSchema.safeParse(json)
      if (!parsed.success) {
        return {
          lojaId: "shopee",
          status: "error",
          items: [],
          message: "Resposta da Shopee Open API fora do schema esperado.",
        }
      }
      if (parsed.data.errors?.length) {
        return {
          lojaId: "shopee",
          status: "error",
          items: [],
          message: parsed.data.errors[0].message,
        }
      }

      const hoje = new Date().toISOString().slice(0, 10)
      const nodes = parsed.data.data?.productOfferV2?.nodes ?? []
      return {
        lojaId: "shopee",
        status: "ok",
        items: nodes.map((n) => ({
          externalId: String(n.itemId),
          nome: n.productName,
          urlOriginal: n.productLink,
          urlAfiliado: n.offerLink,
          imagem: n.imageUrl,
          lojaId: "shopee",
          origem: "shopee_open_api",
          atualizadoEm: hoje,
        })),
      }
    } catch (error) {
      return {
        lojaId: "shopee",
        status: "error",
        items: [],
        message:
          error instanceof Error
            ? error.message
            : "Erro desconhecido na Shopee Open API.",
      }
    }
  },

  async generateAffiliateLink(
    originUrl: string,
    options?: { subIds?: string[]; env?: EnvMap }
  ) {
    const check = this.validateAffiliateUrl(originUrl)
    if (!check.valido) {
      return {
        lojaId: "shopee",
        status: "invalid_url",
        originUrl,
        message: check.motivo ?? "URL inválida para a Shopee.",
      }
    }

    const env = options?.env ?? process.env
    const config = this.getConfigStatus(env)
    if (!config.configured) {
      return {
        lojaId: "shopee",
        status: "pending_credentials",
        originUrl,
        message:
          "Configure SHOPEE_APP_ID e SHOPEE_APP_SECRET para gerar links curtos automaticamente via Shopee Affiliate Open API.",
      }
    }

    const cleanSubIds = (options?.subIds ?? [])
      .map((s) => s.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32))
      .filter(Boolean)
      .slice(0, 5)

    const gql = `
      mutation GenerateShortLink($originUrl: String!, $subIds: [String!]) {
        generateShortLink(input: { originUrl: $originUrl, subIds: $subIds }) {
          shortLink
        }
      }
    `

    try {
      const json = await postShopeeGraphql(
        gql,
        { originUrl, subIds: cleanSubIds },
        env
      )
      const parsed = ShopeeShortLinkResponseSchema.safeParse(json)
      if (!parsed.success) {
        return {
          lojaId: "shopee",
          status: "error",
          originUrl,
          message: "Resposta de generateShortLink fora do schema esperado.",
        }
      }
      if (parsed.data.errors?.length) {
        return {
          lojaId: "shopee",
          status: "error",
          originUrl,
          message: parsed.data.errors[0].message,
        }
      }
      const shortLink = parsed.data.data?.generateShortLink?.shortLink
      if (!shortLink) {
        return {
          lojaId: "shopee",
          status: "error",
          originUrl,
          message: "A API da Shopee não retornou shortLink.",
        }
      }

      return {
        lojaId: "shopee",
        status: "ok",
        originUrl,
        affiliateUrl: shortLink,
        message: "Link curto oficial gerado pela Shopee Affiliate Open API.",
      }
    } catch (error) {
      return {
        lojaId: "shopee",
        status: "error",
        originUrl,
        message:
          error instanceof Error
            ? error.message
            : "Erro desconhecido ao gerar link na Shopee Open API.",
      }
    }
  },
}
