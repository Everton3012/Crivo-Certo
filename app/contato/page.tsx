import type { Metadata } from "next"
import Link from "next/link"
import { Mail } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Contato",
  description: `Canal de contato editorial do ${SITE_NAME} para dúvidas, correções técnicas em fichas de produtos e solicitações relacionadas a dados pessoais (LGPD).`,
  alternates: { canonical: "/contato" },
}

export default function ContatoPage() {
  const emailContato = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim()
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Contato", path: "/contato" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Contato
        </h1>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          Valorizamos correções técnicas, sugestões de produtos para novos
          rankings e solicitações de privacidade relacionadas à LGPD.
        </p>

        {emailContato ? (
          <div className="not-prose rounded-2xl border border-border bg-accent p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-primary">
              <Mail className="size-4" aria-hidden="true" />
              E-mail editorial
            </div>
            <p className="mt-2 text-base font-semibold text-foreground">
              <a
                href={`mailto:${emailContato}`}
                className="text-primary underline underline-offset-2"
              >
                {emailContato}
              </a>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Para correções em especificações, envie o link da página e, se
              possível, a ficha oficial do fabricante.
            </p>
          </div>
        ) : (
          <div className="not-prose rounded-2xl border border-warning-border bg-warning-soft p-6 text-sm text-foreground">
            <p className="font-semibold">
              Canal de e-mail pendente de configuração
            </p>
            <p className="mt-1.5 leading-relaxed">
              Para não exibir dados fictícios, o endereço oficial de contato
              será publicado nesta página antes da divulgação pública do portal
              (via variável de ambiente <code>NEXT_PUBLIC_CONTACT_EMAIL</code>).
            </p>
          </div>
        )}

        <h2>Importante sobre pedidos em lojas parceiras</h2>
        <p>
          O {SITE_NAME} <strong>não vende produtos diretamente</strong> e não
          tem acesso a pedidos, pagamentos, entregas ou garantias. Questões
          sobre compras realizadas devem ser tratadas diretamente com a loja
          onde o pedido foi finalizado (Mercado Livre, Shopee, Amazon ou outro
          varejista).
        </p>

        <h2>Privacidade e dados pessoais (LGPD)</h2>
        <p>
          Para detalhes sobre tratamento de dados, cookies e seus direitos
          previstos na Lei Geral de Proteção de Dados (Lei nº 13.709/2018),
          acesse nossa{" "}
          <Link
            href="/politica-de-privacidade"
            className="font-semibold text-primary underline underline-offset-2"
          >
            Política de Privacidade
          </Link>
          .
        </p>
      </div>
      </div>
    </article>
  )
}
