import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: `Conheça a proposta editorial do ${SITE_NAME}: recomendações transparentes baseadas em especificações oficiais para consumidores brasileiros.`,
  alternates: { canonical: "/sobre" },
}

export default function SobrePage() {
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Sobre nós", path: "/sobre" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#1F2937]">
          Sobre o {SITE_NAME}
        </h1>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          O <strong>{SITE_NAME}</strong> é um portal editorial brasileiro
          dedicado a ajudar consumidores a comparar produtos e tomar decisões de
          compra mais informadas, reunindo rankings organizados, comparativos
          diretos e guias práticos em português.
        </p>

        <h2>Nossa missão</h2>
        <p>
          Transformar fichas técnicas cheias de siglas em explicações claras,
          objetivas e úteis para o dia a dia — sem prometer milagres, sem
          preços congelados que desatualizam em horas e sem avaliações
          inventadas.
        </p>

        <h2>Como nosso trabalho funciona</h2>
        <ul>
          <li>
            Analisamos especificações oficiais publicadas pelos fabricantes,
            manuais, compatibilidade e características práticas de cada modelo.
          </li>
          <li>
            Não afirmamos realizar testes físicos em laboratório quando um
            produto não foi avaliado presencialmente.
          </li>
          <li>
            Direcionamos o leitor para conferir valores, fretes e condições
            atualizadas diretamente em lojas parceiras (como Mercado Livre,
            Shopee e Amazon).
          </li>
        </ul>

        <h2>Como o portal é mantido</h2>
        <p>
          O {SITE_NAME} é financiado de forma transparente por comissões de
          programas de afiliados (sem custo adicional para quem compra) e por
          publicidade exibida via Google AdSense (quando habilitada e aprovada).
          Saiba mais na página de{" "}
          <Link
            href="/divulgacao-de-afiliados"
            className="font-semibold text-[#2563EB] underline underline-offset-2"
          >
            Divulgação de Afiliados
          </Link>{" "}
          e na{" "}
          <Link
            href="/politica-editorial"
            className="font-semibold text-[#2563EB] underline underline-offset-2"
          >
            Política Editorial
          </Link>
          .
        </p>
      </div>
      </div>
    </article>
  )
}
