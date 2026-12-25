import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Divulgação de Afiliados",
  description: `Entenda como funcionam os links de afiliados (Mercado Livre, Shopee, Amazon) e a publicidade no ${SITE_NAME} com total transparência.`,
  alternates: { canonical: "/divulgacao-de-afiliados" },
}

export default function DivulgacaoAfiliadosPage() {
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Divulgação de Afiliados", path: "/divulgacao-de-afiliados" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Divulgação de Afiliados
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Última atualização: 24/12/2026
        </p>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          O <strong>{SITE_NAME}</strong> participa — ou poderá participar — de
          programas oficiais de afiliados de lojas confiáveis no Brasil, como:
        </p>
        <ul>
          <li>Mercado Livre</li>
          <li>Shopee</li>
          <li>Amazon Brasil</li>
          <li>Outros programas autorizados futuramente (como Magazine Luiza)</li>
        </ul>

        <h2>Como funciona uma comissão de afiliado</h2>
        <p>
          Quando você clica em um link de afiliado configurado em nosso portal e
          realiza uma compra elegível na loja parceira, podemos receber uma
          pequena comissão paga pela própria plataforma —{" "}
          <strong>sem nenhum custo adicional para você</strong>. Como associado
          da Amazon, eu recebo por compras qualificadas.
        </p>

        <h2>Identificação clara e links diretos</h2>
        <ul>
          <li>
            Todos os botões de compra identificam claramente a loja de destino
            (&ldquo;Ver no Mercado Livre&rdquo;, &ldquo;Ver na Shopee&rdquo;,
            &ldquo;Ver na Amazon&rdquo;).
          </li>
          <li>
            Os links utilizam os atributos técnicos recomendados{" "}
            <code>rel=&quot;noopener noreferrer nofollow sponsored&quot;</code>.
          </li>
          <li>
            Enquanto um link específico de afiliado ainda não estiver
            cadastrado para um produto, o botão direciona de forma transparente
            para a busca oficial do modelo dentro da própria loja.
          </li>
        </ul>

        <h2>Independência editorial</h2>
        <p>
          A escolha dos produtos em rankings e comparativos considera
          especificações oficiais, adequação ao perfil de uso e presença de
          marca no Brasil. Anúncios de publicidade (como Google AdSense, quando
          ativos) são sempre separados visualmente e identificados com o rótulo{" "}
          <strong>Publicidade</strong>. Leia mais em nossa{" "}
          <Link
            href="/politica-editorial"
            className="font-semibold text-primary underline underline-offset-2"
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
