import type { Metadata } from "next"
import { CookiePreferencesButton } from "@/components/privacy/CookiePreferencesButton"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: `Entenda quais tipos de cookies o ${SITE_NAME} utiliza (essenciais, métricas e publicidade) e gerencie suas preferências a qualquer momento.`,
  alternates: { canonical: "/politica-de-cookies" },
}

export default function PoliticaCookiesPage() {
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Política de Cookies", path: "/politica-de-cookies" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Política de Cookies
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Última atualização: 26/12/2026
        </p>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          Cookies são pequenos arquivos armazenados no navegador para manter
          preferências e apoiar métricas ou exibição de anúncios. No{" "}
          <strong>{SITE_NAME}</strong>, você tem controle sobre categorias
          opcionais.
        </p>

        <h2>Categorias utilizadas</h2>
        <ul>
          <li>
            <strong>Essenciais (sempre ativos):</strong> garantem o
            funcionamento básico da interface, segurança e o registro da sua
            própria escolha de consentimento (<code>afiliados_ml_consent_v1</code>).
          </li>
          <li>
            <strong>Métricas e desempenho (opcionais):</strong> quando o Google
            Analytics 4 estiver configurado e autorizado, mede visitas agregadas,
            páginas populares e cliques em links de lojas parceiras.
          </li>
          <li>
            <strong>Publicidade (opcionais):</strong> quando uma rede aprovada
            (Adsterra display/nativo ou Google AdSense) estiver habilitada e
            autorizada por você, permite veiculação e medição de anúncios de
            terceiros dentro do portal. Nunca utilizamos popunders ou
            notificações push publicitárias.
          </li>
        </ul>

        <h2>Gerenciar suas preferências</h2>
        <p>
          Você pode revisar ou revogar sua escolha a qualquer momento clicando
          no botão abaixo ou no link &ldquo;Preferências de cookies&rdquo; no
          rodapé do site.
        </p>

        <div className="not-prose pt-2">
          <CookiePreferencesButton
            variant="default"
            label="Abrir preferências de cookies"
          />
        </div>

        <h2>Controle pelo navegador</h2>
        <p>
          Também é possível bloquear ou apagar cookies diretamente nas
          configurações do seu navegador. Note que bloquear armazenamento local
          pode fazer com que o aviso de preferências volte a aparecer em novas
          visitas.
        </p>
      </div>
      </div>
    </article>
  )
}
