import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Termos e condições gerais de uso do portal informativo ${SITE_NAME}, incluindo limitações sobre preços, disponibilidade e links para lojas terceiras.`,
  alternates: { canonical: "/termos-de-uso" },
}

export default function TermosUsoPage() {
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Termos de Uso", path: "/termos-de-uso" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#1F2937]">
          Termos de Uso
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Última atualização: 24/12/2026
        </p>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          Ao acessar e utilizar o <strong>{SITE_NAME}</strong>, você concorda
          com os termos descritos abaixo. Caso não concorde com algum item,
          interrompa a utilização do portal.
        </p>

        <h2>1. Caráter informativo</h2>
        <p>
          Todo o conteúdo publicado (rankings, comparativos e guias de compra)
          tem finalidade informativa e editorial, baseado em especificações
          oficiais divulgadas pelos fabricantes. O portal não vende produtos,
          não intermedia pagamentos e não oferece garantia comercial sobre itens
          anunciados por terceiros.
        </p>

        <h2>2. Preços, estoque e especificações</h2>
        <p>
          Preços, promoções, fretes, disponibilidade, voltagem e revisões de
          hardware (SKUs) podem ser alterados a qualquer momento pelos
          fabricantes ou lojistas. Confira sempre os dados finais na página da
          loja antes de concluir a compra.
        </p>

        <h2>3. Links externos</h2>
        <p>
          Links para lojas como Mercado Livre, Shopee e Amazon conduzem a
          domínios externos de terceiros. Não nos responsabilizamos por
          políticas, atendimento, prazos de entrega ou pós-venda dessas
          plataformas.
        </p>

        <h2>4. Propriedade intelectual</h2>
        <p>
          Textos editoriais, tabelas comparativas e organização do portal
          pertencem ao {SITE_NAME}. Nomes de marcas, modelos e marcas
          registradas citados pertencem aos seus respectivos fabricantes e são
          usados exclusivamente para identificação informativa.
        </p>

        <h2>5. Privacidade e divulgação comercial</h2>
        <p>
          Consulte também nossa{" "}
          <Link
            href="/politica-de-privacidade"
            className="font-semibold text-[#2563EB] underline underline-offset-2"
          >
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link
            href="/divulgacao-de-afiliados"
            className="font-semibold text-[#2563EB] underline underline-offset-2"
          >
            Divulgação de Afiliados
          </Link>
          .
        </p>
      </div>
      </div>
    </article>
  )
}
