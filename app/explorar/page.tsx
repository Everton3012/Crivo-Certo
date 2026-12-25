import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, SlidersHorizontal } from "lucide-react"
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
  IntensidadeUso,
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
  intensidade?: string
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
    title: "Explorar Catálogo com Filtros Inteligentes",
    description: `Pesquise, filtre por atributos reais e compare modelos do mesmo tipo no ${SITE_NAME} por departamento, faixa, intensidade de uso, finalidade, marca e loja.`,
    alternates: { canonical: "/explorar" },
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
    intensidadeUso: sp.intensidade as IntensidadeUso | undefined,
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
            <SlidersHorizontal className="size-3.5" aria-hidden="true" />
            Filtros inteligentes
          </span>
          <h1 className="font-heading mt-2.5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
            Explorar e Comparar Produtos
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            Filtre por necessidade, tipo de produto, faixa de investimento,
            intensidade de uso e especificações oficiais. Ao escolher um tipo de
            produto, aparecem apenas os filtros que realmente fazem sentido.
          </p>
        </div>

        <Link
          href="/departamentos"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm font-semibold text-[#1F2937] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
        >
          Ver departamentos
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </header>

      <div className="mt-5">
        <AffiliateDisclosureBanner />
      </div>

      <div className="mt-6">
        <CatalogExplorer
          produtosEnriquecidos={produtosEnriquecidos}
          jornadasAtivas={jornadasAtivas}
          initialFilter={initialFilter}
        />
      </div>
    </div>
  )
}
