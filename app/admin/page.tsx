import type { Metadata } from "next"
import { ShieldAlert } from "lucide-react"
import { AdminDashboard } from "@/components/admin/AdminDashboard"
import { AdminLoginForm } from "@/components/admin/AdminLoginForm"
import { lojas } from "@/data/lojas"
import { getAdSenseConfig } from "@/lib/ads/config"
import { CSV_SAMPLE_TEMPLATE } from "@/lib/affiliates/csv-importer"
import { gerarLotePendentesLoja } from "@/lib/affiliates/batch-workflow"
import {
  auditarLinksAfiliados,
  listarLinksAfiliados,
} from "@/lib/affiliates/link-manager"
import { getProvidersStatusReport } from "@/lib/affiliates/providers/registry"
import { getAllIntegrationsStatus } from "@/lib/integrations/registry"
import {
  getGa4MeasurementId,
  getGoogleSiteVerification,
} from "@/lib/analytics/config"
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/auth/admin"
import {
  getCategoriasAtivas,
  getEstatisticasCatalogo,
  getTodosComparativos,
  getTodosGuias,
  getTodosProdutos,
  getTodosRankings,
} from "@/lib/catalogo"
import {
  getTodasJornadasNecessidade,
  getTodosDepartamentos,
  getTodosTiposProduto,
} from "@/lib/discovery"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Painel Administrativo",
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminPage() {
  const configured = isAdminConfigured()

  if (!configured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-warning-border bg-warning-soft p-6 sm:p-8">
          <div className="flex items-center gap-2 text-warning">
            <ShieldAlert className="size-5" aria-hidden="true" />
            <h1 className="text-xl font-bold">
              Painel administrativo desativado por segurança
            </h1>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-amber-950">
            O acesso a <code>/admin</code> opera em modo fail-closed. Para
            habilitar o login, configure as variáveis abaixo no ambiente local
            (<code>.env.local</code>) ou na Vercel:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 font-mono text-xs text-amber-950">
            <li>ADMIN_PASSWORD (mínimo 6 caracteres)</li>
            <li>ADMIN_SESSION_SECRET (segredo aleatório, mín. 16–32 caracteres)</li>
          </ul>
          <p className="mt-4 text-xs text-warning">
            Nenhuma função administrativa fica exposta sem autenticação.
          </p>
        </div>
      </div>
    )
  }

  const authenticated = await isAdminAuthenticated()
  if (!authenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <AdminLoginForm />
      </div>
    )
  }

  const adConfig = getAdSenseConfig()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <AdminDashboard
        stats={getEstatisticasCatalogo()}
        providersStatus={getProvidersStatusReport()}
        integrationsStatus={getAllIntegrationsStatus()}
        auditoriaLinks={auditarLinksAfiliados()}
        registrosLinks={listarLinksAfiliados()}
        mlLotePendentes={gerarLotePendentesLoja("mercadolivre", 25)}
        csvTemplate={CSV_SAMPLE_TEMPLATE}
        rankings={getTodosRankings()}
        produtos={getTodosProdutos()}
        lojas={lojas}
        categorias={getCategoriasAtivas()}
        departamentos={getTodosDepartamentos()}
        tiposProduto={getTodosTiposProduto()}
        jornadasNecessidade={getTodasJornadasNecessidade()}
        guias={getTodosGuias()}
        comparativos={getTodosComparativos()}
        envStatus={{
          siteUrlConfigured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
          contactEmailConfigured: Boolean(
            process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim()
          ),
          adsenseEnabled: adConfig.enabled,
          adsensePublisherValid: Boolean(adConfig.publisherId),
          adsenseSlotsConfigured: {
            home_mid: Boolean(adConfig.slots.home_mid),
            home_feed: Boolean(adConfig.slots.home_feed),
            category_mid: Boolean(adConfig.slots.category_mid),
            ranking_top: Boolean(adConfig.slots.ranking_top),
            ranking_infeed: Boolean(adConfig.slots.ranking_infeed),
            ranking_bottom: Boolean(adConfig.slots.ranking_bottom),
            article_inarticle: Boolean(adConfig.slots.article_inarticle),
            sidebar: Boolean(adConfig.slots.sidebar),
          },
          ga4Configured: Boolean(getGa4MeasurementId()),
          searchConsoleConfigured: Boolean(getGoogleSiteVerification()),
          amazonTagConfigured: Boolean(
            process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG?.trim()
          ),
          mlTokenConfigured: Boolean(
            process.env.MERCADOLIVRE_ACCESS_TOKEN?.trim()
          ),
          cronSecretConfigured: Boolean(
            process.env.CRON_SECRET?.trim() &&
              process.env.CRON_SECRET.trim().length >= 16
          ),
        }}
      />
    </div>
  )
}
