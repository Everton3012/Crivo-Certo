import { getAdSenseConfig } from "@/lib/ads/config"
import { getProvidersStatusReport } from "@/lib/affiliates/providers/registry"
import { getGoogleApisStatusReport } from "@/lib/integrations/analytics/google-apis"
import { getEditorialMediaStatusReport } from "@/lib/integrations/media/editorial-images"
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

  return [
    ...affiliateProviders,
    adsenseItem,
    ...getGoogleApisStatusReport(env),
    ...getEditorialMediaStatusReport(env),
  ]
}
