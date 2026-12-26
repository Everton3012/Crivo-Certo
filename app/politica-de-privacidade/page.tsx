import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Saiba como o ${SITE_NAME} trata dados de navegação, cookies, métricas de uso, links de afiliados e publicidade de terceiros em conformidade com a LGPD.`,
  alternates: { canonical: "/politica-de-privacidade" },
}

export default function PoliticaPrivacidadePage() {
  const emailContato = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Política de Privacidade", path: "/politica-de-privacidade" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Política de Privacidade
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Última atualização: 26/12/2026
        </p>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          Esta Política de Privacidade descreve como o{" "}
          <strong>{SITE_NAME}</strong> lida com informações relacionadas à
          sua navegação, em alinhamento com a Lei Geral de Proteção de Dados
          Pessoais (LGPD — Lei nº 13.709/2018).
        </p>

        <h2>1. Dados que podemos coletar</h2>
        <p>
          Não exigimos cadastro nem coletamos dados financeiros ou documentos
          pessoais dos visitantes. Durante a navegação podem ser tratados dados
          técnicos padrão (como tipo de navegador, páginas acessadas, origem da
          visita e endereço IP anonimizado) exclusivamente para segurança,
          desempenho e métricas agregadas.
        </p>

        <h2>2. Cookies, Analytics e Consent Mode</h2>
        <p>
          Utilizamos armazenamento local para registrar sua escolha de
          consentimento de cookies. Ferramentas de análise como Google Analytics
          4 (quando ativadas) operam com Google Consent Mode v2 em estado padrão
          negado até sua autorização. Saiba mais em{" "}
          <Link
            href="/politica-de-cookies"
            className="font-semibold text-primary underline underline-offset-2"
          >
            Política de Cookies
          </Link>
          .
        </p>

        <h2>3. Publicidade de terceiros (Adsterra / Google AdSense)</h2>
        <p>
          O portal pode exibir anúncios display ou nativos não intrusivos de
          apenas uma rede autorizada por vez — como <strong>Adsterra</strong>{" "}
          (formatos display/nativos, sem popunders nem redirecionamentos) ou{" "}
          <strong>Google AdSense</strong> (quando aprovado e habilitado). Os
          scripts publicitários só são carregados após o seu consentimento
          explícito na categoria &ldquo;Publicidade&rdquo;, e você pode revogar
          essa escolha a qualquer momento nas preferências de cookies.
        </p>

        <h2>4. Links externos e programas de afiliados</h2>
        <p>
          Ao clicar em botões de lojas parceiras (Mercado Livre, Shopee, Amazon
          e outras), você será redirecionado para sites externos com políticas
          de privacidade próprias. Recomenda-se consultar as políticas da
          respectiva loja antes de fornecer dados pessoais ou realizar compras.
        </p>

        <h2>5. Seus direitos (LGPD)</h2>
        <p>
          Nos termos da LGPD, você pode solicitar informações sobre eventual
          tratamento de dados, revogar consentimentos (incluindo preferências de
          cookies) e pedir esclarecimentos pelos canais informados em{" "}
          <Link
            href="/contato"
            className="font-semibold text-primary underline underline-offset-2"
          >
            Contato
          </Link>
          {emailContato ? ` (${emailContato})` : ""}.
        </p>

        <h2>6. Atualizações desta política</h2>
        <p>
          Esta política poderá ser atualizada para refletir melhorias técnicas,
          novas integrações ou exigências legais. A data da revisão mais recente
          permanecerá indicada no topo da página.
        </p>
      </div>
      </div>
    </article>
  )
}
