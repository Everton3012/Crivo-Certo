import type { Metadata } from "next"
import Link from "next/link"
import { AffiliateDisclosureBanner } from "@/components/affiliates/AffiliateDisclosureBanner"
import { CatalogExplorer } from "@/components/discovery/CatalogExplorer"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import {
  getJornadasNecessidadeAtivas,
  getProdutosEnriquecidos,
  type FiltroCatalogo,
} from "@/lib/discovery"
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld"
import { SITE_NAME } from "@/lib/seo/site"
import type { LojaId } from "@/lib/validators/catalogo"
import type {
  FaixaMercado,
  NivelTecnico,
  PosicionamentoProduto,
} from "@/lib/validators/taxonomia"

type SearchParams = {
  q?: string
  departamento?: string
  categoria?: string
  tipo?: string
  nivel?: string
  faixa?: string
  tecnico?: string
  posicionamento?: string
  finalidade?: string
  marca?: string
  loja?: string
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}): Promise<Metadata> {
  const sp = await searchParams
  const hasFilters = Object.values(sp).some(
    (v) => typeof v === "string" && v.trim().length > 0
  )

  return {
    title: "Explorar Catálogo com Filtros Contextuais",
    description: `Pesquise, filtre por atributos reais e compare modelos do mesmo tipo no ${SITE_NAME} por departamento, nível contextual, finalidade, marca e loja.`,
    alternates: { canonical: "/explorar" },
    // Proteção SEO: combinações arbitrárias de filtros nunca são indexadas como páginas duplicadas
    robots: hasFilters
      ? { index: false, follow: true }
      : { index: true, follow: true },
  }
}

export default async function ExplorarPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const sp = await searchParams
  const initialFilter: FiltroCatalogo = {
    busca: sp.q?.trim() || undefined,
    departamento: sp.departamento?.trim() || undefined,
    categoria: sp.categoria?.trim() || undefined,
    tipoProduto: sp.tipo?.trim() || undefined,
    nivelContextual: sp.nivel?.trim() || undefined,
    faixaMercado: sp.faixa as FaixaMercado | undefined,
    nivelTecnico: sp.tecnico as NivelTecnico | undefined,
    posicionamento: sp.posicionamento as PosicionamentoProduto | undefined,
    finalidade: sp.finalidade?.trim() || undefined,
    marca: sp.marca?.trim() || undefined,
    loja: sp.loja as LojaId | undefined,
  }

  const produtosEnriquecidos = getProdutosEnriquecidos()
  const jornadasAtivas = getJornadasNecessidadeAtivas()

  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Explorar Catálogo", path: "/explorar" },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-6 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="rubric text-[#A63429]">
            Plataforma de descoberta · Filtros dinâmicos
          </span>
          <h1 className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
            Explorar & Comparar Produtos
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#52504B]">
            Filtre por necessidade real, tipo de produto, nível contextual e
            especificações oficiais. Ao selecionar um tipo de produto, apenas os
            atributos relevantes daquela categoria são exibidos — sem filtros
            vazios e sem preços inventados.
          </p>
        </div>

        <Link
          href="/departamentos"
          className="font-mono-tech inline-flex min-h-[44px] shrink-0 items-center border border-[#111111] bg-white px-4 text-xs uppercase tracking-[0.08em] text-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]"
        >
          Ver departamentos →
        </Link>
      </header>

      <div className="mt-6">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-8">
        <CatalogExplorer
          produtosEnriquecidos={produtosEnriquecidos}
          jornadasAtivas={jornadasAtivas}
          initialFilter={initialFilter}
        />
      </div>
    </div>
  )
}
