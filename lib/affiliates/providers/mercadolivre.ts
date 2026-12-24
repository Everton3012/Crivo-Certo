import { getLoja } from "@/data/lojas"
import { buscarProdutosMlSeguro } from "@/lib/services/mercadolivre"
import {
  slugifyStoreQuery,
  validateHttpsAllowlist,
  type AffiliateProvider,
  type EnvMap,
} from "./types"

const PORTAL_AFILIADOS_ML = "https://www.mercadolivre.com.br/afiliados"

export const MercadoLivreProvider: AffiliateProvider = {
  id: "mercadolivre",
  nome: "Mercado Livre",
  capabilities: {
    officialAffiliateApi: false,
    officialCommercialApi: true,
    canSearchProducts: true,
    canGenerateAffiliateLink: false,
    supportsCsvImport: true,
    requiresManualPortalForLinks: true,
  },

  getConfigStatus(env: EnvMap = process.env) {
    const required = ["MERCADOLIVRE_ACCESS_TOKEN"]
    const present = required.filter((k) => Boolean(env[k]?.trim()))
    const missing = required.filter((k) => !env[k]?.trim())
    const hasToken = present.length === required.length

    return {
      lojaId: "mercadolivre",
      nome: "Mercado Livre",
      configured: hasToken,
      status: hasToken ? "ativo_api" : "manual_only",
      envVarsRequired: required,
      envVarsPresent: present,
      envVarsMissing: missing,
      documentationNote:
        "O Mercado Livre não possui API pública oficial de afiliados para gerar links comissionados. Gere links oficiais (meli.la / mercadolivre.com/sec) no portal de afiliados e importe via CSV ou cadastro manual. O token OAuth opcional é usado somente para a API comercial de catálogo (sujeita a restrições PolicyAgent).",
      capabilities: this.capabilities,
    }
  },

  validateAffiliateUrl(url: string) {
    const loja = getLoja("mercadolivre")
    return validateHttpsAllowlist(url, loja.dominiosPermitidos, loja.nome)
  },

  buildOfficialSearchUrl(termoBusca: string) {
    const slug = slugifyStoreQuery(termoBusca.trim().slice(0, 120)) || "produto"
    return `https://lista.mercadolivre.com.br/${slug}`
  },

  async searchProducts(query: string, limit = 8, env: EnvMap = process.env) {
    const token = env.MERCADOLIVRE_ACCESS_TOKEN?.trim()
    if (!token) {
      return {
        lojaId: "mercadolivre",
        status: "pending_credentials",
        items: [],
        message:
          "MERCADOLIVRE_ACCESS_TOKEN não configurado. A API pública do ML exige OAuth e restringe buscas abertas.",
      }
    }

    const res = await buscarProdutosMlSeguro(query, limit)
    if (res.status !== "ok") {
      return {
        lojaId: "mercadolivre",
        status: res.status === "unconfigured" ? "pending_credentials" : "error",
        items: [],
        message: res.message,
      }
    }

    const hoje = new Date().toISOString().slice(0, 10)
    return {
      lojaId: "mercadolivre",
      status: "ok",
      items: res.items.map((item) => ({
        externalId: item.id,
        nome: item.titulo,
        urlOriginal: item.link,
        imagem: item.imagem,
        lojaId: "mercadolivre",
        origem: "mercadolivre_commercial_api",
        atualizadoEm: hoje,
      })),
    }
  },

  async generateAffiliateLink(originUrl: string) {
    const check = this.validateAffiliateUrl(originUrl)
    if (!check.valido) {
      return {
        lojaId: "mercadolivre",
        status: "invalid_url",
        originUrl,
        message: check.motivo ?? "URL inválida para o Mercado Livre.",
      }
    }

    return {
      lojaId: "mercadolivre",
      status: "manual_required",
      originUrl,
      portalUrl: PORTAL_AFILIADOS_ML,
      message:
        "O Mercado Livre não disponibiliza API oficial para converter links em links de afiliado. Abra o portal oficial de Afiliados do Mercado Livre, converta esta URL e cadastre o link oficial (sem parâmetros inventados).",
    }
  },
}
