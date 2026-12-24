import { getLoja } from "@/data/lojas"
import {
  validateHttpsAllowlist,
  type AffiliateProvider,
  type EnvMap,
} from "./types"

export const MagaluProvider: AffiliateProvider = {
  id: "magalu",
  nome: "Magazine Luiza",
  capabilities: {
    officialAffiliateApi: false,
    officialCommercialApi: false,
    canSearchProducts: false,
    canGenerateAffiliateLink: false,
    supportsCsvImport: true,
    requiresManualPortalForLinks: true,
  },

  getConfigStatus(env: EnvMap = process.env) {
    const required = ["MAGALU_PARTNER_ID"]
    const present = required.filter((k) => Boolean(env[k]?.trim()))
    const missing = required.filter((k) => !env[k]?.trim())
    const configured = present.length > 0

    return {
      lojaId: "magalu",
      nome: "Magazine Luiza",
      configured,
      status: configured ? "ativo_tag_manual" : "manual_only",
      envVarsRequired: required,
      envVarsPresent: present,
      envVarsMissing: missing,
      documentationNote:
        "Loja preparada em stand-by (ativo: false em data/lojas.ts). Quando ativada no Parceiro Magalu, cadastre links oficiais magazinevoce.com.br via CSV ou cadastro manual.",
      capabilities: this.capabilities,
    }
  },

  validateAffiliateUrl(url: string) {
    const loja = getLoja("magalu")
    return validateHttpsAllowlist(url, loja.dominiosPermitidos, loja.nome)
  },

  buildOfficialSearchUrl(termoBusca: string) {
    const termo = termoBusca.trim().slice(0, 120)
    return `https://www.magazineluiza.com.br/busca/${encodeURIComponent(termo)}/`
  },

  async searchProducts() {
    return {
      lojaId: "magalu",
      status: "unsupported",
      items: [],
      message: "Busca automatizada Magalu não está habilitada neste MVP.",
    }
  },

  async generateAffiliateLink(originUrl: string) {
    const check = this.validateAffiliateUrl(originUrl)
    if (!check.valido) {
      return {
        lojaId: "magalu",
        status: "invalid_url",
        originUrl,
        message: check.motivo ?? "URL inválida para Magazine Luiza.",
      }
    }

    return {
      lojaId: "magalu",
      status: "manual_required",
      originUrl,
      portalUrl: "https://www.parceiromagalu.com.br/",
      message:
        "Converta o produto no painel oficial Parceiro Magalu e cadastre a URL magazinevoce.com.br manualmente ou via CSV.",
    }
  },
}
