import { getAdSenseConfig } from "@/lib/ads/config"
import { getActiveAdNetwork, getAdsterraConfig } from "@/lib/ads/engine"
import { getProvidersStatusReport } from "@/lib/affiliates/providers/registry"
import { getBingSiteVerification } from "@/lib/analytics/config"
import { getGoogleApisStatusReport } from "@/lib/integrations/analytics/google-apis"
import { getEditorialMediaStatusReport } from "@/lib/integrations/media/editorial-images"
import { getIndexNowConfig } from "@/lib/seo/indexnow"
import type {
  IntegrationState,
  IntegrationStatusItem,
} from "@/lib/integrations/types"

function mapAffiliateState(
  status: "ativo_api" | "ativo_tag_manual" | "manual_only" | "pending_credentials"
): IntegrationState {
  if (status === "ativo_api") return "ativo"
  if (status === "ativo_tag_manual") return "ativo_parcial"
  if (status === "manual_only") return "manual_only"
  return "pending_credentials"
}

export function getAllIntegrationsStatus(
  env: Record<string, string | undefined> = process.env
): IntegrationStatusItem[] {
  const affiliateProviders = getProvidersStatusReport(env).map(
    (provider): IntegrationStatusItem => ({
      id: `affiliate-${provider.lojaId}`,
      nome: provider.nome,
      categoria: "afiliados",
      prioridade: provider.lojaId === "magalu" ? "OPCIONAL" : "ESSENCIAL",
      status: mapAffiliateState(provider.status),
      custo:
        provider.lojaId === "amazon"
          ? "Gratuito (Creators API exige 10 vendas/30 dias)"
          : "Gratuito para afiliados aprovados",
      autenticacao:
        provider.lojaId === "shopee"
          ? "App ID + Secret (SHA-256 GraphQL)"
          : provider.lojaId === "mercadolivre"
            ? "OAuth opcional (sem API de link afiliado)"
            : provider.lojaId === "amazon"
              ? "Associate Tag + Creators API (opcional)"
              : "Partner ID (stand-by)",
      resumo: provider.documentationNote,
      variaveisEnv: provider.envVarsRequired,
    })
  )

  const adConfig = getAdSenseConfig(env)
  const slotsCount = Object.values(adConfig.slots).filter(Boolean).length
  const totalSlots = Object.keys(adConfig.slots).length

  const adsenseItem: IntegrationStatusItem = {
    id: "google-adsense",
    nome: "Google AdSense (Monetização por Exibição)",
    categoria: "monetizacao",
    prioridade: "ESSENCIAL",
    status: adConfig.isConfigured
      ? slotsCount > 0
        ? "ativo"
        : "ativo_parcial"
      : adConfig.enabled
        ? "pending_credentials"
        : "desativado",
    custo: "Gratuito (receita compartilhada)",
    autenticacao: "Publisher ID público + ads.txt + aprovação Google",
    resumo: adConfig.isConfigured
      ? `AdSense ativo com ${slotsCount}/${totalSlots} blocos manuais configurados.`
      : "Desativado por padrão até aprovação oficial do Google e configuração de ca-pub + slots.",
    variaveisEnv: [
      "NEXT_PUBLIC_ADSENSE_ENABLED",
      "NEXT_PUBLIC_ADSENSE_PUBLISHER_ID",
    ],
    observacao: "NÃO envolve campanhas pagas do Google Ads.",
  }

  const activeNetwork = getActiveAdNetwork(env)
  const adsterraConfig = getAdsterraConfig(env)
  const indexNow = getIndexNowConfig(env)
  const bingVerified = Boolean(getBingSiteVerification(env))

  const adsterraItem: IntegrationStatusItem = {
    id: "adsterra-display",
    nome: "Adsterra (Display & Native — Alternativa Imediata)",
    categoria: "monetizacao",
    prioridade: "ESSENCIAL",
    status: adsterraConfig.isConfigured
      ? activeNetwork === "adsterra"
        ? "ativo"
        : "ativo_parcial"
      : adsterraConfig.enabled
        ? "pending_credentials"
        : "desativado",
    custo: "Gratuito (CPM / CPC compartilhado, sem mínimo de tráfego)",
    autenticacao: "Aprovação de domínio + códigos oficiais Display/Native",
    resumo: adsterraConfig.isConfigured
      ? `Configurado (Display: ${adsterraConfig.display ? "sim" : "não"}, Native: ${adsterraConfig.native ? "sim" : "não"}). Rede ativa: ${activeNetwork}.`
      : "Desativado até cadastro/aprovação de domínio na Adsterra. Popunders, redirects e push ads são bloqueados.",
    variaveisEnv: [
      "NEXT_PUBLIC_ADSTERRA_ENABLED",
      "NEXT_PUBLIC_ADSTERRA_DISPLAY_KEY",
      "NEXT_PUBLIC_ADSTERRA_DISPLAY_SCRIPT_URL",
      "NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID",
      "NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL",
    ],
  }

  const bingItem: IntegrationStatusItem = {
    id: "bing-webmaster",
    nome: "Bing Webmaster Tools",
    categoria: "analytics_seo",
    prioridade: "RECOMENDADA",
    status: bingVerified ? "ativo" : "pending_credentials",
    custo: "Gratuito",
    autenticacao: "Meta tag msvalidate.01 ou importação do Search Console",
    resumo: bingVerified
      ? "Meta tag de verificação Bing configurada."
      : "Aguarda código real em NEXT_PUBLIC_BING_SITE_VERIFICATION.",
    variaveisEnv: ["NEXT_PUBLIC_BING_SITE_VERIFICATION"],
  }

  const indexNowItem: IntegrationStatusItem = {
    id: "indexnow-protocol",
    nome: "IndexNow (Bing, Yandex, Naver, Seznam)",
    categoria: "analytics_seo",
    prioridade: "RECOMENDADA",
    status: indexNow.configured ? "ativo" : "pending_credentials",
    custo: "Gratuito (protocolo aberto)",
    autenticacao: "INDEXNOW_KEY servida em /indexnow-key.txt",
    resumo: indexNow.configured
      ? `Pronto para submissão em ${indexNow.keyLocation}.`
      : "Aguarda definição de INDEXNOW_KEY (8–128 chars).",
    variaveisEnv: ["INDEXNOW_KEY"],
  }

  return [
    ...affiliateProviders,
    adsterraItem,
    adsenseItem,
    bingItem,
    indexNowItem,
    ...getGoogleApisStatusReport(env),
    ...getEditorialMediaStatusReport(env),
  ]
}
