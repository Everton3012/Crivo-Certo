import type { IntegrationStatusItem } from "@/lib/integrations/types"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const GA4_PROPERTY_REGEX = /^\d{6,15}$/

function hasServiceAccount(
  env: Record<string, string | undefined>
): boolean {
  const email = env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim()
  const privateKey = env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim()
  if (!email || !privateKey) return false
  return (
    EMAIL_REGEX.test(email) && privateKey.includes("BEGIN PRIVATE KEY")
  )
}

export function getSearchConsoleApiStatus(
  env: Record<string, string | undefined> = process.env
): IntegrationStatusItem {
  const siteUrl = env.GSC_SITE_URL?.trim()
  const validSite = Boolean(
    siteUrl &&
      (siteUrl.startsWith("https://") || siteUrl.startsWith("sc-domain:"))
  )
  const serviceAccountReady = hasServiceAccount(env)
  const configured = validSite && serviceAccountReady

  return {
    id: "google-search-console-api",
    nome: "Google Search Console API",
    categoria: "analytics_seo",
    prioridade: "RECOMENDADA",
    status: configured ? "ativo" : "pending_credentials",
    custo: "Gratuita (cota padrão 1.200 req/min)",
    autenticacao: "OAuth2 / Service Account (server-side)",
    resumo: configured
      ? "Credenciais de serviço e propriedade GSC configuradas para consultas futuras de desempenho orgânico."
      : "Pendente de credenciais Google Cloud / Service Account para consulta automática de cliques e impressões orgânicas.",
    variaveisEnv: [
      "GSC_SITE_URL",
      "GOOGLE_SERVICE_ACCOUNT_EMAIL",
      "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY",
    ],
    observacao:
      "A verificação HTML do Search Console já funciona via NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION sem exigir esta API.",
  }
}

export function getGa4DataApiStatus(
  env: Record<string, string | undefined> = process.env
): IntegrationStatusItem {
  const propertyId = env.GA4_PROPERTY_ID?.trim()
  const validProperty = Boolean(
    propertyId && GA4_PROPERTY_REGEX.test(propertyId)
  )
  const serviceAccountReady = hasServiceAccount(env)
  const configured = validProperty && serviceAccountReady

  return {
    id: "ga4-data-api",
    nome: "Google Analytics Data API (v1)",
    categoria: "analytics_seo",
    prioridade: "RECOMENDADA",
    status: configured ? "ativo" : "pending_credentials",
    custo: "Gratuita (até ~50 mil req/dia conforme tokens)",
    autenticacao: "Service Account (server-side)",
    resumo: configured
      ? "Propriedade GA4 e Service Account detectadas para relatórios agregados de tráfego e cliques de afiliados."
      : "Pendente de GA4_PROPERTY_ID e Service Account para relatórios server-side. Nenhuma métrica é inventada.",
    variaveisEnv: [
      "GA4_PROPERTY_ID",
      "GOOGLE_SERVICE_ACCOUNT_EMAIL",
      "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY",
    ],
    observacao:
      "A coleta client-side com Consent Mode v2 já funciona via NEXT_PUBLIC_GA4_MEASUREMENT_ID.",
  }
}

export function getGoogleApisStatusReport(
  env: Record<string, string | undefined> = process.env
): IntegrationStatusItem[] {
  return [getSearchConsoleApiStatus(env), getGa4DataApiStatus(env)]
}
