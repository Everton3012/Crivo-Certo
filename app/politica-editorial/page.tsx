import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"

export const metadata: Metadata = {
  title: "Política Editorial",
  description: `Conheça os critérios de pesquisa, transparência metodológica e política de correções aplicados aos rankings e guias do ${SITE_NAME}.`,
  alternates: { canonical: "/politica-editorial" },
}

export default function PoliticaEditorialPage() {
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Política Editorial", path: "/politica-editorial" },
  ]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-8">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Política Editorial
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Última atualização: 24/12/2026
        </p>

        <div className="guide-prose mt-6 space-y-4">
        <p>
          O objetivo da equipe do <strong>{SITE_NAME}</strong> é oferecer
          conteúdo útil, verificável e honesto para quem pesquisa produtos antes
          de comprar no Brasil.
        </p>

        <h2>1. Metodologia de curadoria</h2>
        <p>
          Nossos rankings, guias de compra e comparativos são produzidos a
          partir de pesquisa documental em fichas técnicas oficiais dos
          fabricantes, manuais, compatibilidade elétrica/técnica e critérios
          práticos de escolha (capacidade, ergonomia, autonomia, garantia e
          manutenção).
        </p>
        <p>
          <strong>Compromisso de honestidade:</strong> não apresentamos produtos
          como &ldquo;testados em laboratório&rdquo; quando não houve avaliação
          física presencial.
        </p>

        <h2>2. O que não publicamos</h2>
        <ul>
          <li>Preços fixos ou descontos inventados ou desatualizados.</li>
          <li>Notas em estrelas ou depoimentos falsos de compradores.</li>
          <li>
            Promessas enganosas ou links que ocultam o verdadeiro destino do
            clique.
          </li>
        </ul>

        <h2>3. Estados e revisão de conteúdo</h2>
        <p>
          Cada ranking ou guia passa por estágios de controle (rascunho, em
          revisão, publicado e arquivado). Somente materiais revisados e com
          especificações conferidas ficam visíveis ao público e no sitemap.
        </p>

        <h2>4. Atualizações e correções</h2>
        <p>
          Como fabricantes atualizam revisões (SKUs) e linhas ao longo do tempo,
          mantemos a data de atualização visível nos rankings e guias. Se você
          identificar qualquer divergência técnica, avise-nos pela página de{" "}
          <Link
            href="/contato"
            className="font-semibold text-primary underline underline-offset-2"
          >
            Contato
          </Link>
          .
        </p>
      </div>
      </div>
    </article>
  )
}
