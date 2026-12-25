"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  CheckCircle2,
  Copy,
  Download,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { AD_SLOT_LABELS, type AdSlotKey } from "@/lib/ads/config"
import type {
  LotePendentesResult,
  ResultadoRetornoLote,
} from "@/lib/affiliates/batch-workflow"
import type {
  AuditoriaLinksResultado,
  RegistroLinkAfiliado,
} from "@/lib/affiliates/link-manager"
import type { ProviderConfigStatus } from "@/lib/affiliates/providers/types"
import type { IntegrationStatusItem } from "@/lib/integrations/types"
import type { CsvImportResult } from "@/lib/affiliates/csv-importer"
import type { BlueprintTipoProdutoResult } from "@/lib/discovery"
import type { DraftRankingResult } from "@/lib/rankings/draft-builder"
import type {
  Categoria,
  Comparativo,
  GuiaCompra,
  Loja,
  LojaId,
  ProdutoCatalogo,
  Ranking,
  StatusConteudo,
} from "@/lib/validators/catalogo"
import type {
  Departamento,
  JornadaNecessidade,
  TipoProduto,
} from "@/lib/validators/taxonomia"

type AdminTab =
  | "visao"
  | "taxonomia"
  | "links"
  | "csv"
  | "construtor"
  | "rankings"
  | "produtos"
  | "adsense"
  | "seo"

type AdminDashboardProps = {
  stats: {
    categoriasAtivas: number
    lojasCadastradas: number
    lojasAtivas: number
    produtosTotal: number
    rankingsTotal: number
    rankingsPublicados: number
    rankingsRascunho: number
    rankingsEmRevisao: number
    rankingsArquivados: number
    guiasPublicados: number
    comparativosPublicados: number
    ofertasTotal: number
    ofertasAfiliadasConfiguradas: number
    ofertasPendentes: number
  }
  providersStatus: ProviderConfigStatus[]
  integrationsStatus: IntegrationStatusItem[]
  auditoriaLinks: AuditoriaLinksResultado
  registrosLinks: RegistroLinkAfiliado[]
  mlLotePendentes: LotePendentesResult
  csvTemplate: string
  rankings: Ranking[]
  produtos: ProdutoCatalogo[]
  lojas: Loja[]
  categorias: Categoria[]
  departamentos: Departamento[]
  tiposProduto: TipoProduto[]
  jornadasNecessidade: JornadaNecessidade[]
  guias: GuiaCompra[]
  comparativos: Comparativo[]
  envStatus: {
    siteUrlConfigured: boolean
    contactEmailConfigured: boolean
    adsenseEnabled: boolean
    adsensePublisherValid: boolean
    adsenseSlotsConfigured: Record<AdSlotKey, boolean>
    ga4Configured: boolean
    searchConsoleConfigured: boolean
    amazonTagConfigured: boolean
    mlTokenConfigured: boolean
    cronSecretConfigured: boolean
  }
}

const STATUS_BADGE: Record<StatusConteudo, string> = {
  publicado: "bg-positive-soft text-positive",
  rascunho: "bg-warning-soft text-warning",
  em_revisao: "bg-sky-100 text-sky-900",
  arquivado: "bg-surface-elevated text-foreground/90",
}

const PROVIDER_STATUS_BADGE: Record<ProviderConfigStatus["status"], string> = {
  ativo_api: "bg-positive-soft text-positive",
  ativo_tag_manual: "bg-sky-100 text-sky-900",
  manual_only: "bg-surface-elevated text-foreground",
  pending_credentials: "bg-warning-soft text-warning",
}

const PROVIDER_STATUS_LABEL: Record<ProviderConfigStatus["status"], string> = {
  ativo_api: "API ativa",
  ativo_tag_manual: "Tag oficial ativa",
  manual_only: "Portal manual oficial",
  pending_credentials: "Pendente de credenciais",
}

const INTEGRATION_STATE_BADGE: Record<IntegrationStatusItem["status"], string> = {
  ativo: "bg-positive-soft text-positive",
  ativo_parcial: "bg-sky-100 text-sky-900",
  manual_only: "bg-surface-elevated text-foreground",
  pending_credentials: "bg-warning-soft text-warning",
  desativado: "bg-surface-elevated text-foreground/90",
}

const INTEGRATION_STATE_LABEL: Record<IntegrationStatusItem["status"], string> = {
  ativo: "Ativa",
  ativo_parcial: "Parcial",
  manual_only: "Portal manual",
  pending_credentials: "Pendente de credenciais",
  desativado: "Desativada",
}

export function AdminDashboard({
  stats,
  providersStatus,
  integrationsStatus,
  auditoriaLinks,
  registrosLinks,
  mlLotePendentes,
  csvTemplate,
  rankings,
  produtos,
  lojas,
  categorias,
  departamentos,
  tiposProduto,
  jornadasNecessidade,
  guias,
  comparativos,
  envStatus,
}: AdminDashboardProps) {
  const router = useRouter()
  const [tab, setTab] = useState<AdminTab>("visao")
  const [filtroStatus, setFiltroStatus] = useState<StatusConteudo | "todos">(
    "todos"
  )
  const [filtroLojaLink, setFiltroLojaLink] = useState<LojaId | "todas">(
    "todas"
  )
  const [filtroBuscaLink, setFiltroBuscaLink] = useState("")

  // Gerador/Validador de link
  const [genLoja, setGenLoja] = useState<LojaId>("mercadolivre")
  const [genUrl, setGenUrl] = useState("")
  const [genMsg, setGenMsg] = useState<{
    status: string
    message: string
    affiliateUrl?: string
    portalUrl?: string
  } | null>(null)
  const [genLoading, setGenLoading] = useState(false)

  // Revalidação on-demand
  const [revalidateMsg, setRevalidateMsg] = useState<string | null>(null)
  const [revalidating, setRevalidating] = useState(false)

  // Conversão em lote (Mercado Livre Link Builder)
  const [mlBlocoIdx, setMlBlocoIdx] = useState(0)
  const [mlCopied, setMlCopied] = useState(false)
  const [mlBatchText, setMlBatchText] = useState("")
  const [mlBatchResult, setMlBatchResult] =
    useState<ResultadoRetornoLote | null>(null)
  const [mlBatchLoading, setMlBatchLoading] = useState(false)

  const handleCopyMlBloco = async () => {
    const bloco = mlLotePendentes.blocos[mlBlocoIdx]
    if (!bloco) return
    try {
      await navigator.clipboard.writeText(bloco.urlsTexto)
      setMlCopied(true)
      window.setTimeout(() => setMlCopied(false), 2000)
    } catch {
      setMlCopied(false)
    }
  }

  const handleValidateMlBatch = async (e: React.FormEvent) => {
    e.preventDefault()
    const bloco = mlLotePendentes.blocos[mlBlocoIdx]
    setMlBatchLoading(true)
    setMlBatchResult(null)
    try {
      const res = await fetch("/api/admin/providers/batch-ml", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lojaId: "mercadolivre",
          produtoIdsNaOrdem: bloco?.itens.map((i) => i.produtoId),
          textoLinks: mlBatchText,
        }),
      })
      const data = (await res.json()) as ResultadoRetornoLote & {
        error?: string
      }
      if (data.error) {
        setMlBatchResult({
          valido: false,
          modoDetectado: "vazio",
          totalLidos: 0,
          validas: 0,
          invalidas: 1,
          atualizacoes: [],
          erros: [data.error],
          snippetTs: "",
          snippetCsv: "",
        })
      } else {
        setMlBatchResult(data)
      }
    } catch {
      setMlBatchResult({
        valido: false,
        modoDetectado: "vazio",
        totalLidos: 0,
        validas: 0,
        invalidas: 1,
        atualizacoes: [],
        erros: ["Falha de comunicação ao validar lote do Mercado Livre."],
        snippetTs: "",
        snippetCsv: "",
      })
    } finally {
      setMlBatchLoading(false)
    }
  }

  // Importação CSV
  const [csvText, setCsvText] = useState(csvTemplate)
  const [csvResult, setCsvResult] = useState<CsvImportResult | null>(null)
  const [csvError, setCsvError] = useState<string | null>(null)
  const [csvLoading, setCsvLoading] = useState(false)

  // Construtor de Ranking
  const [draftTitulo, setDraftTitulo] = useState("")
  const [draftSlug, setDraftSlug] = useState("")
  const [draftCategoria, setDraftCategoria] = useState(
    categorias[0]?.slug ?? "casa-e-cozinha"
  )
  const [draftKeyword, setDraftKeyword] = useState("")
  const [draftProdutos, setDraftProdutos] = useState<string[]>([])
  const [draftCriterios, setDraftCriterios] = useState(
    "Capacidade e adequação ao perfil de uso\nEspecificações técnicas oficiais do fabricante\nFacilidade de manutenção e disponibilidade no Brasil"
  )
  const [draftResult, setDraftResult] = useState<DraftRankingResult | null>(null)
  const [draftLoading, setDraftLoading] = useState(false)

  // Blueprint de Expansão de Taxonomia (novo TipoProduto)
  const [bpSlug, setBpSlug] = useState("")
  const [bpNome, setBpNome] = useState("")
  const [bpNomePlural, setBpNomePlural] = useState("")
  const [bpDepartamento, setBpDepartamento] = useState(
    departamentos[0]?.slug ?? "tecnologia-e-eletronicos"
  )
  const [bpDescricao, setBpDescricao] = useState("")
  const [bpNiveis, setBpNiveis] = useState(
    "Entrada\nIntermediário\nAvançado\nProfissional"
  )
  const [bpAtributos, setBpAtributos] = useState(
    "potencia_w|Potência (W)|numero|W\nmaterial|Material principal|enum\nuso_profissional|Indicado para uso intenso|booleano"
  )
  const [bpResult, setBpResult] = useState<BlueprintTipoProdutoResult | null>(
    null
  )
  const [bpLoading, setBpLoading] = useState(false)

  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault()
    setBpLoading(true)
    setBpResult(null)
    try {
      const res = await fetch("/api/admin/taxonomy-blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: bpSlug,
          nome: bpNome,
          nomePlural: bpNomePlural,
          departamentoSlug: bpDepartamento,
          descricao: bpDescricao,
          niveisTexto: bpNiveis,
          atributosTexto: bpAtributos,
        }),
      })
      const data = (await res.json()) as BlueprintTipoProdutoResult & {
        error?: string
      }
      if (data.error) {
        setBpResult({
          valido: false,
          erros: [data.error],
          checklistExpansao: [],
        })
      } else {
        setBpResult(data)
      }
    } catch {
      setBpResult({
        valido: false,
        erros: ["Falha de comunicação ao gerar blueprint de expansão."],
        checklistExpansao: [],
      })
    } finally {
      setBpLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.refresh()
  }

  const handleRevalidate = async () => {
    setRevalidating(true)
    setRevalidateMsg(null)
    try {
      const res = await fetch("/api/admin/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paths: ["/", "/rankings", "/categorias", "/guias", "/comparativos", "/sitemap.xml"],
        }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        revalidated?: string[]
        error?: string
      }
      if (!res.ok) {
        setRevalidateMsg(data.error ?? "Erro ao revalidar cache.")
      } else {
        setRevalidateMsg(
          `Revalidadas ${data.revalidated?.length ?? 0} rotas com sucesso.`
        )
      }
    } catch {
      setRevalidateMsg("Falha de rede ao revalidar.")
    } finally {
      setRevalidating(false)
    }
  }

  const handleGenerateLink = async (e: React.FormEvent) => {
    e.preventDefault()
    setGenLoading(true)
    setGenMsg(null)
    try {
      const res = await fetch("/api/admin/providers/generate-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lojaId: genLoja, originUrl: genUrl }),
      })
      const data = (await res.json()) as {
        status?: string
        message?: string
        affiliateUrl?: string
        portalUrl?: string
        error?: string
      }
      setGenMsg({
        status: data.status ?? (res.ok ? "ok" : "error"),
        message: data.message ?? data.error ?? "Sem resposta.",
        affiliateUrl: data.affiliateUrl,
        portalUrl: data.portalUrl,
      })
    } catch {
      setGenMsg({ status: "error", message: "Erro ao consultar provedor." })
    } finally {
      setGenLoading(false)
    }
  }

  const handleImportCsv = async (e: React.FormEvent) => {
    e.preventDefault()
    setCsvLoading(true)
    setCsvError(null)
    setCsvResult(null)
    try {
      const res = await fetch("/api/admin/import-csv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csv: csvText }),
      })
      const data = (await res.json()) as CsvImportResult & { error?: string }
      if (!res.ok) {
        setCsvError(data.error ?? "Erro ao validar CSV.")
      } else {
        setCsvResult(data)
      }
    } catch {
      setCsvError("Falha de comunicação ao validar CSV.")
    } finally {
      setCsvLoading(false)
    }
  }

  const handleDownloadTemplate = () => {
    const blob = new Blob([csvTemplate], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "modelo-afiliados-ml.csv"
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleBuildDraft = async (e: React.FormEvent) => {
    e.preventDefault()
    setDraftLoading(true)
    setDraftResult(null)
    try {
      const criterios = draftCriterios
        .split(/\r?\n/)
        .map((c) => c.trim())
        .filter(Boolean)
      const res = await fetch("/api/admin/ranking-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: draftTitulo,
          slug: draftSlug,
          categoriaSlug: draftCategoria,
          palavraChavePrincipal: draftKeyword,
          produtoIds: draftProdutos,
          criteriosSelecao: criterios,
        }),
      })
      const data = (await res.json()) as DraftRankingResult
      setDraftResult(data)
    } catch {
      setDraftResult({
        valido: false,
        erros: ["Falha de rede ao gerar rascunho."],
        seoScore: 0,
        seoChecklist: [],
      })
    } finally {
      setDraftLoading(false)
    }
  }

  const toggleProdutoDraft = (id: string) => {
    setDraftProdutos((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const linksFiltrados = registrosLinks.filter((r) => {
    if (filtroLojaLink !== "todas" && r.lojaId !== filtroLojaLink) return false
    if (filtroBuscaLink.trim()) {
      const q = filtroBuscaLink.toLowerCase()
      return `${r.produtoNome} ${r.produtoId} ${r.termoBusca}`
        .toLowerCase()
        .includes(q)
    }
    return true
  })

  const rankingsFiltrados =
    filtroStatus === "todos"
      ? rankings
      : rankings.filter((r) => r.status === filtroStatus)

  const TABS: Array<{ id: AdminTab; label: string }> = [
    { id: "visao", label: "Visão Geral & Provedores" },
    { id: "taxonomia", label: "Taxonomia & Expansão" },
    { id: "links", label: "Gerenciador de Links" },
    { id: "csv", label: "Importação CSV" },
    { id: "construtor", label: "Construtor de Ranking" },
    { id: "rankings", label: "Rankings" },
    { id: "produtos", label: "Produtos" },
    { id: "adsense", label: "AdSense" },
    { id: "seo", label: "SEO & Env" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Área autenticada · noindex
          </div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground">
            Painel Administrativo
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Na Vercel (filesystem serverless efêmero), o catálogo oficial é
            versionado via Git em <code>data/</code>. Use as ferramentas abaixo
            para auditar provedores, validar/gerar links, importar CSVs e criar
            rascunhos de rankings com checklist SEO.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRevalidate}
            disabled={revalidating}
          >
            <RefreshCw
              className={`size-4 ${revalidating ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Revalidar páginas
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sair
          </Button>
        </div>
      </div>

      {revalidateMsg && (
        <div
          role="status"
          className="rounded-xl border border-border bg-accent px-4 py-2.5 text-xs font-semibold text-foreground"
        >
          {revalidateMsg}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs font-semibold text-muted-foreground">
            Rankings publicados
          </div>
          <div className="tabular-nums mt-1 text-2xl font-extrabold text-foreground">
            {stats.rankingsPublicados}
            <span className="ml-1.5 text-xs font-medium text-warning">
              +{stats.rankingsRascunho} rascunho
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs font-semibold text-muted-foreground">
            Produtos catalogados
          </div>
          <div className="tabular-nums mt-1 text-2xl font-extrabold text-foreground">
            {stats.produtosTotal}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs font-semibold text-muted-foreground">
            Cobertura de afiliados
          </div>
          <div className="tabular-nums mt-1 text-2xl font-extrabold text-foreground">
            {auditoriaLinks.percentualGeral}%
            <span className="ml-1.5 text-xs font-medium text-muted-foreground">
              ({auditoriaLinks.totalConfigurados}/{auditoriaLinks.totalOfertas})
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs font-semibold text-muted-foreground">
            Google AdSense
          </div>
          <div className="mt-1 text-2xl font-extrabold text-foreground">
            {envStatus.adsenseEnabled && envStatus.adsensePublisherValid
              ? "Ativo"
              : "Inativo"}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <nav
        aria-label="Seções do painel administrativo"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-border pb-3"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              tab === t.id
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-foreground/90 hover:bg-surface-elevated"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* VISÃO GERAL & PROVEDORES */}
      {tab === "visao" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {providersStatus.map((p) => (
              <div
                key={p.lojaId}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-foreground">
                    {p.nome}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${PROVIDER_STATUS_BADGE[p.status]}`}
                  >
                    {PROVIDER_STATUS_LABEL[p.status]}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {p.documentationNote}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded bg-surface-elevated px-2 py-0.5 font-medium text-foreground/90">
                    API afiliados: {p.capabilities.officialAffiliateApi ? "Sim" : "Não"}
                  </span>
                  <span className="rounded bg-surface-elevated px-2 py-0.5 font-medium text-foreground/90">
                    CSV: {p.capabilities.supportsCsvImport ? "Sim" : "Não"}
                  </span>
                  <span className="rounded bg-surface-elevated px-2 py-0.5 font-medium text-foreground/90">
                    Gerar link: {p.capabilities.canGenerateAffiliateLink ? "Auto/Tag" : "Portal oficial"}
                  </span>
                </div>
                {p.envVarsMissing.length > 0 && (
                  <p className="mt-2 font-mono text-[11px] text-warning">
                    Pendentes: {p.envVarsMissing.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-base font-bold text-foreground">
              Cobertura de links por loja
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {auditoriaLinks.porLoja.map((l) => (
                <div
                  key={l.lojaId}
                  className="rounded-xl border border-border/70 bg-surface-subtle p-3.5"
                >
                  <div className="text-xs font-bold text-foreground">
                    {l.lojaNome}
                  </div>
                  <div className="tabular-nums mt-1 text-xl font-extrabold text-foreground">
                    {l.percentualCobertura}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {l.configurados} configurados · {l.pendentes} pendentes
                    {l.invalidos > 0 ? ` · ${l.invalidos} inválidos` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-base font-bold text-foreground">
              Integrações e APIs oficiais
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Matriz consolidada de afiliados, Google AdSense, SEO/Analytics e
              mídia editorial opcional (sem serviços pagos contratados).
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle font-bold uppercase tracking-wide text-muted-foreground">
                    <th className="px-3 py-2.5">Integração</th>
                    <th className="px-3 py-2.5">Prioridade</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Custo / Cota</th>
                    <th className="px-3 py-2.5">Autenticação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {integrationsStatus.map((item) => (
                    <tr key={item.id}>
                      <td className="px-3 py-2.5 font-semibold text-foreground">
                        {item.nome}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-foreground/90">
                        {item.prioridade}
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${INTEGRATION_STATE_BADGE[item.status]}`}
                        >
                          {INTEGRATION_STATE_LABEL[item.status]}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {item.custo}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {item.autenticacao}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* GERENCIADOR DE LINKS */}
      {tab === "links" && (
        <div className="space-y-6">
          <form
            onSubmit={handleGenerateLink}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <h2 className="text-base font-bold text-foreground">
              Testar / Gerar Link via Adaptador Oficial
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Shopee usa Open API GraphQL (se credenciais existirem), Amazon
              aplica tag oficial por ASIN (se configurada) e Mercado Livre
              indica o portal oficial.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[180px_1fr_auto]">
              <select
                value={genLoja}
                onChange={(e) => setGenLoja(e.target.value as LojaId)}
                className="h-9 rounded-lg border border-input bg-card px-3 text-sm"
              >
                {lojas.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.nome}
                  </option>
                ))}
              </select>
              <input
                type="url"
                required
                value={genUrl}
                onChange={(e) => setGenUrl(e.target.value)}
                placeholder="https://www.amazon.com.br/dp/B000000000 ou URL da loja"
                className="h-9 rounded-lg border border-input px-3 text-sm"
              />
              <Button type="submit" disabled={genLoading}>
                {genLoading ? "Processando..." : "Processar"}
              </Button>
            </div>

            {genMsg && (
              <div
                className={`mt-4 rounded-xl border p-3.5 text-xs ${
                  genMsg.status === "ok"
                    ? "border-positive-border bg-positive-soft text-emerald-950"
                    : "border-warning-border bg-warning-soft text-amber-950"
                }`}
              >
                <p className="font-semibold">{genMsg.message}</p>
                {genMsg.affiliateUrl && (
                  <p className="mt-1 break-all font-mono">
                    {genMsg.affiliateUrl}
                  </p>
                )}
                {genMsg.portalUrl && (
                  <a
                    href={genMsg.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block font-semibold underline"
                  >
                    Abrir portal oficial →
                  </a>
                )}
              </div>
            )}
          </form>

          {/* Conversor Rápido em Lote — Mercado Livre Link Builder */}
          {mlLotePendentes.totalPendentes > 0 && (
            <div className="rounded-2xl border border-border bg-accent p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-foreground">
                    Conversão Rápida em Lote — Mercado Livre (
                    {mlLotePendentes.totalPendentes} pendentes)
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    1) Copie as URLs de um bloco abaixo e cole no{" "}
                    <a
                      href="https://www.mercadolivre.com.br/afiliados"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline"
                    >
                      Link Builder oficial do Mercado Livre
                    </a>
                    . 2) Cole os links curtos gerados (<code>meli.la</code> ou{" "}
                    <code>/sec/</code>) na mesma ordem abaixo — ou use{" "}
                    <code>npm run affiliates:ml-export</code> e{" "}
                    <code>npm run affiliates:ml-import</code> localmente para
                    gravar direto em <code>data/links-afiliados.ts</code>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {mlLotePendentes.blocos.map((bloco, idx) => (
                    <Button
                      key={bloco.numero}
                      type="button"
                      size="sm"
                      variant={mlBlocoIdx === idx ? "default" : "outline"}
                      onClick={() => {
                        setMlBlocoIdx(idx)
                        setMlBatchResult(null)
                      }}
                    >
                      Bloco {bloco.numero} ({bloco.inicio}–{bloco.fim})
                    </Button>
                  ))}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyMlBloco}
                  >
                    <Copy className="size-3.5" aria-hidden="true" />
                    {mlCopied ? "Copiado!" : "Copiar URLs do bloco"}
                  </Button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div>
                  <div className="mb-1 text-xs font-semibold text-foreground/90">
                    URLs oficiais deste bloco (copiar → Link Builder ML)
                  </div>
                  <textarea
                    readOnly
                    rows={7}
                    value={mlLotePendentes.blocos[mlBlocoIdx]?.urlsTexto ?? ""}
                    className="w-full rounded-xl border border-input bg-card p-3 font-mono text-[11px] text-foreground/90"
                  />
                </div>

                <form onSubmit={handleValidateMlBatch}>
                  <div className="mb-1 text-xs font-semibold text-foreground/90">
                    Cole aqui os links curtos gerados pelo ML (1 por linha)
                  </div>
                  <textarea
                    rows={7}
                    value={mlBatchText}
                    onChange={(e) => setMlBatchText(e.target.value)}
                    placeholder={"https://meli.la/...\nhttps://mercadolivre.com/sec/..."}
                    className="w-full rounded-xl border border-input bg-card p-3 font-mono text-[11px] text-foreground focus:border-blue-600 focus:outline-none"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={mlBatchLoading || !mlBatchText.trim()}
                    className="mt-2"
                  >
                    {mlBatchLoading
                      ? "Validando lote..."
                      : "Validar links e gerar código"}
                  </Button>
                </form>
              </div>

              {mlBatchResult && (
                <div className="mt-4 space-y-2 rounded-xl border border-border bg-card p-4 text-xs">
                  <div className="flex flex-wrap gap-3 font-semibold">
                    <span>Modo: {mlBatchResult.modoDetectado}</span>
                    <span className="text-positive">
                      Válidos: {mlBatchResult.validas}
                    </span>
                    <span className="text-destructive">
                      Inválidos: {mlBatchResult.invalidas}
                    </span>
                  </div>
                  {mlBatchResult.erros.map((err) => (
                    <div key={err} className="text-destructive">
                      • {err}
                    </div>
                  ))}
                  {mlBatchResult.snippetTs && (
                    <pre className="max-h-56 overflow-auto rounded-lg border border-border bg-surface-subtle p-3 font-mono text-[11px] text-foreground">
                      {mlBatchResult.snippetTs}
                    </pre>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <select
              value={filtroLojaLink}
              onChange={(e) =>
                setFiltroLojaLink(e.target.value as LojaId | "todas")
              }
              className="h-9 rounded-lg border border-input bg-card px-3 text-xs"
            >
              <option value="todas">Todas as lojas</option>
              {lojas.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nome}
                </option>
              ))}
            </select>
            <input
              type="search"
              value={filtroBuscaLink}
              onChange={(e) => setFiltroBuscaLink(e.target.value)}
              placeholder="Filtrar por produto ou marca..."
              className="h-9 w-full max-w-xs rounded-lg border border-input px-3 text-xs"
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="border-b border-border bg-surface-subtle uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Produto</th>
                  <th className="px-4 py-3">Loja</th>
                  <th className="px-4 py-3">Tipo atual</th>
                  <th className="px-4 py-3">URL ativa</th>
                  <th className="px-4 py-3">Verificado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {linksFiltrados.slice(0, 60).map((reg) => (
                  <tr key={`${reg.produtoId}-${reg.lojaId}`}>
                    <td className="px-4 py-2.5 font-semibold text-foreground">
                      {reg.rankingUrl ? (
                        <Link
                          href={reg.rankingUrl}
                          className="text-primary hover:underline"
                        >
                          {reg.produtoNome}
                        </Link>
                      ) : (
                        reg.produtoNome
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-foreground/90">
                      {reg.lojaNome}
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          reg.tipoLinkResolvido === "afiliado_direto"
                            ? "bg-positive-soft text-positive"
                            : "bg-warning-soft text-warning"
                        }`}
                      >
                        {reg.tipoLinkResolvido}
                      </span>
                    </td>
                    <td className="max-w-[260px] truncate px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                      {reg.urlResolvida}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-muted-foreground">
                      {reg.verificadoEm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* IMPORTAÇÃO CSV */}
      {tab === "csv" && (
        <div className="space-y-4">
          <form
            onSubmit={handleImportCsv}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-foreground">
                  Importador e Validador CSV de Afiliados
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Aceita separador <code>;</code> ou <code>,</code>, detecta
                  duplicações e valida cada URL na allowlist oficial. Nenhum
                  item é publicado automaticamente.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDownloadTemplate}
              >
                <Download className="size-4" aria-hidden="true" />
                Baixar modelo CSV
              </Button>
            </div>

            <textarea
              rows={7}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="mt-4 w-full rounded-xl border border-input bg-surface-subtle p-3 font-mono text-xs focus:border-teal-600 focus:outline-none"
            />

            <Button type="submit" disabled={csvLoading} className="mt-3">
              <Upload className="size-4" aria-hidden="true" />
              {csvLoading ? "Validando..." : "Validar CSV e gerar JSON"}
            </Button>

            {csvError && (
              <p className="mt-3 text-sm font-medium text-destructive">
                {csvError}
              </p>
            )}
          </form>

          {csvResult && (
            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <span>Delimitador: {csvResult.delimitadorDetectado}</span>
                <span className="text-positive">
                  Válidas: {csvResult.validas}
                </span>
                <span className="text-destructive">
                  Inválidas: {csvResult.invalidas}
                </span>
                <span className="text-warning">
                  Duplicadas: {csvResult.duplicadas}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {csvResult.itens.map((item) => (
                  <div
                    key={`${item.linha}-${item.produtoId}`}
                    className={`rounded-lg border p-3 ${
                      item.valido
                        ? "border-positive-border bg-positive-soft/50"
                        : "border-destructive/35 bg-destructive/10/50"
                    }`}
                  >
                    <strong>
                      Linha {item.linha} ({item.produtoId} · {item.lojaId}) —{" "}
                      {item.acao}
                    </strong>
                    {item.erros.map((err) => (
                      <div key={err} className="text-destructive">
                        • {err}
                      </div>
                    ))}
                    {item.avisos.map((av) => (
                      <div key={av} className="text-warning">
                        ! {av}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {csvResult.validas > 0 && (
                <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs text-foreground">
                  {csvResult.snippetJson}
                </pre>
              )}
            </div>
          )}
        </div>
      )}

      {/* CONSTRUTOR DE RANKING */}
      {tab === "construtor" && (
        <div className="space-y-4">
          <form
            onSubmit={handleBuildDraft}
            className="space-y-4 rounded-2xl border border-border bg-card p-6"
          >
            <div>
              <h2 className="inline-flex items-center gap-1.5 text-base font-bold text-foreground">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                Construtor Semiautomático de Ranking (Rascunho + SEO)
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Gera uma estrutura Zod válida em <code>status: rascunho</code>{" "}
                com nota metodológica honesta — zero preços, testes ou
                avaliações inventadas.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                required
                value={draftTitulo}
                onChange={(e) => setDraftTitulo(e.target.value)}
                placeholder="Título (ex.: Top 5 Melhores Air Fryers para Casal)"
                className="h-9 rounded-lg border border-input px-3 text-sm"
              />
              <input
                required
                value={draftSlug}
                onChange={(e) => setDraftSlug(e.target.value)}
                placeholder="Slug (ex.: melhores-air-fryers-casal)"
                className="h-9 rounded-lg border border-input px-3 text-sm font-mono"
              />
              <select
                value={draftCategoria}
                onChange={(e) => setDraftCategoria(e.target.value)}
                className="h-9 rounded-lg border border-input bg-card px-3 text-sm"
              >
                {categorias.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.nome}
                  </option>
                ))}
              </select>
              <input
                required
                value={draftKeyword}
                onChange={(e) => setDraftKeyword(e.target.value)}
                placeholder="Palavra-chave principal (ex.: air fryer casal)"
                className="h-9 rounded-lg border border-input px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/90">
                Critérios de seleção (um por linha, mín. 3)
              </label>
              <textarea
                rows={3}
                value={draftCriterios}
                onChange={(e) => setDraftCriterios(e.target.value)}
                className="mt-1 w-full rounded-lg border border-input p-2.5 text-xs"
              />
            </div>

            <div>
              <div className="text-xs font-semibold text-foreground/90">
                Selecione produtos do catálogo ({draftProdutos.length}{" "}
                selecionados):
              </div>
              <div className="mt-2 grid max-h-48 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-border p-3 sm:grid-cols-2 lg:grid-cols-3">
                {produtos.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-center gap-2 text-xs text-foreground/90"
                  >
                    <input
                      type="checkbox"
                      checked={draftProdutos.includes(p.id)}
                      onChange={() => toggleProdutoDraft(p.id)}
                      className="accent-teal-700"
                    />
                    <span className="truncate">{p.nome}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" disabled={draftLoading || draftProdutos.length === 0}>
              {draftLoading ? "Gerando..." : "Gerar rascunho e checar SEO"}
            </Button>
          </form>

          {draftResult && (
            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              {!draftResult.valido ? (
                <div className="text-sm text-destructive">
                  {draftResult.erros.map((e) => (
                    <p key={e}>• {e}</p>
                  ))}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-positive">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Rascunho válido para revisão editorial
                    </span>
                    <span className="tabular-nums rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-foreground">
                      Checklist SEO: {draftResult.seoScore}%
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    {draftResult.seoChecklist.map((c) => (
                      <li
                        key={c.item}
                        className={`rounded-lg border px-3 py-2 ${
                          c.ok
                            ? "border-positive-border bg-positive-soft text-positive"
                            : "border-warning-border bg-warning-soft text-warning"
                        }`}
                      >
                        <strong>{c.ok ? "✓" : "!"} {c.item}</strong> — {c.detalhe}
                      </li>
                    ))}
                  </ul>
                  <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs text-foreground">
                    {draftResult.snippetJson}
                  </pre>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* RANKINGS */}
      {tab === "rankings" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 text-xs">
            {(
              ["todos", "publicado", "rascunho", "em_revisao", "arquivado"] as const
            ).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFiltroStatus(status)}
                className={`rounded-full border px-3 py-1 font-medium ${
                  filtroStatus === status
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground/90"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-surface-subtle text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Título</th>
                  <th className="px-4 py-3">Categoria</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Itens</th>
                  <th className="px-4 py-3">Atualizado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {rankingsFiltrados.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {r.status === "publicado" ? (
                        <Link
                          href={`/${r.categoriaSlug}/${r.slug}`}
                          className="text-primary hover:underline"
                        >
                          {r.titulo}
                        </Link>
                      ) : (
                        r.titulo
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {r.categoriaSlug}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[r.status]}`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">
                      {r.itens.length}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">
                      {r.atualizadoEm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4 text-sm">
              <h3 className="font-bold text-foreground">
                Guias ({guias.length})
              </h3>
              <ul className="mt-2 space-y-1 text-xs">
                {guias.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guias/${g.slug}`}
                      className="text-primary hover:underline"
                    >
                      {g.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-sm">
              <h3 className="font-bold text-foreground">
                Comparativos ({comparativos.length})
              </h3>
              <ul className="mt-2 space-y-1 text-xs">
                {comparativos.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/comparativos/${c.slug}`}
                      className="text-primary hover:underline"
                    >
                      {c.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* PRODUTOS */}
      {tab === "produtos" && (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border bg-surface-subtle text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Produto</th>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Links afiliados</th>
                <th className="px-4 py-3">Fonte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {produtos.map((p) => {
                const configurados = p.ofertas.filter(
                  (o) =>
                    o.statusLink === "afiliado_configurado" &&
                    Boolean(o.urlAfiliado)
                ).length
                return (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {p.nome}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.marca}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {p.categoriaSlug}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums text-foreground/90">
                      {configurados}/{p.ofertas.length} ativos
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {p.fonteEspecificacoes}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ADSENSE */}
      {tab === "adsense" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 text-sm">
            <p>
              <strong>Estratégia recomendada:</strong> híbrida (blocos manuais
              responsivos com <code>min-h</code> fixo + Âncora/Vinheta após
              aprovação; desative anúncios automáticos dentro do conteúdo).
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Flag <code>NEXT_PUBLIC_ADSENSE_ENABLED</code>:{" "}
              <strong>{envStatus.adsenseEnabled ? "true" : "false"}</strong> ·
              Publisher ID válido:{" "}
              <strong>
                {envStatus.adsensePublisherValid ? "Sim" : "Não"}
              </strong>
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-border bg-surface-subtle text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Slot</th>
                  <th className="px-4 py-3">Localização</th>
                  <th className="px-4 py-3">Formato</th>
                  <th className="px-4 py-3">Configurado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {(Object.keys(AD_SLOT_LABELS) as AdSlotKey[]).map((key) => (
                  <tr key={key}>
                    <td className="px-4 py-3 font-mono text-xs">{key}</td>
                    <td className="px-4 py-3 text-foreground/90">
                      {AD_SLOT_LABELS[key].onde}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {AD_SLOT_LABELS[key].formato}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold">
                      {envStatus.adsenseSlotsConfigured[key]
                        ? "Sim"
                        : "Pendente"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAXONOMIA & EXPANSÃO UNIVERSAL */}
      {tab === "taxonomia" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase text-muted-foreground">
                Departamentos modelados
              </div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {departamentos.length}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {departamentos.filter((d) => d.status === "ativo").length}{" "}
                ativos ·{" "}
                {departamentos.filter((d) => d.status === "em_expansao").length}{" "}
                em expansão
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase text-muted-foreground">
                Tipos de produto (schemas)
              </div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {tiposProduto.length}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {tiposProduto.filter((t) => t.status === "ativo").length} ativos
                · {tiposProduto.filter((t) => t.status === "em_expansao").length}{" "}
                blueprints prontos
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase text-muted-foreground">
                Jornadas por necessidade
              </div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {jornadasNecessidade.length}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {jornadasNecessidade.filter((j) => j.status === "ativo").length}{" "}
                ativas no explorador
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="border-b border-border bg-surface-subtle uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Tipo de Produto</th>
                  <th className="px-4 py-3">Departamento</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Níveis Contextuais</th>
                  <th className="px-4 py-3">Atributos Dinâmicos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {tiposProduto.map((t) => (
                  <tr key={t.slug}>
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {t.nomePlural}
                      <div className="font-mono text-[10px] font-normal text-muted-foreground">
                        {t.slug}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-foreground/90">
                      {t.departamentoSlug}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          t.status === "ativo"
                            ? "bg-positive-soft text-positive"
                            : "bg-warning-soft text-warning"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {t.escalaNiveis.map((n) => n.rotulo).join(" → ")}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                      {t.atributosDefinidos.map((a) => a.codigo).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gerador de Blueprint para Novo Tipo de Produto */}
          <form
            onSubmit={handleGenerateBlueprint}
            className="space-y-4 rounded-xl border border-border bg-card p-6"
          >
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Gerar Blueprint de Expansão (Novo Tipo de Produto)
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Define departamento, escala contextual própria e atributos
                dinâmicos sem gravar no disco da Vercel. O JSON validado por Zod
                nasce em <code>status: &quot;em_expansao&quot;</code> pronto para colar em{" "}
                <code>data/taxonomia.ts</code>.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block text-xs font-semibold text-foreground/90">
                Slug (ex.: monitor-gamer)
                <input
                  value={bpSlug}
                  onChange={(e) => setBpSlug(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-input px-3 py-2 font-mono text-xs"
                />
              </label>
              <label className="block text-xs font-semibold text-foreground/90">
                Nome singular
                <input
                  value={bpNome}
                  onChange={(e) => setBpNome(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-input px-3 py-2 text-xs"
                />
              </label>
              <label className="block text-xs font-semibold text-foreground/90">
                Nome plural
                <input
                  value={bpNomePlural}
                  onChange={(e) => setBpNomePlural(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-input px-3 py-2 text-xs"
                />
              </label>
              <label className="block text-xs font-semibold text-foreground/90">
                Departamento
                <select
                  value={bpDepartamento}
                  onChange={(e) => setBpDepartamento(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input px-3 py-2 text-xs"
                >
                  {departamentos.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.nome} ({d.status})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs font-semibold text-foreground/90">
              Descrição editorial do tipo
              <input
                value={bpDescricao}
                onChange={(e) => setBpDescricao(e.target.value)}
                required
                placeholder="Ex.: Monitores para trabalho e jogos avaliados por painel IPS/OLED, resolução e taxa de atualização."
                className="mt-1 w-full rounded-lg border border-input px-3 py-2 text-xs"
              />
            </label>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="block text-xs font-semibold text-foreground/90">
                Escala contextual de níveis (1 por linha)
                <textarea
                  rows={4}
                  value={bpNiveis}
                  onChange={(e) => setBpNiveis(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input p-2.5 font-mono text-xs"
                />
              </label>
              <label className="block text-xs font-semibold text-foreground/90">
                Atributos dinâmicos (codigo|Rótulo|numero/enum/booleano|unidade)
                <textarea
                  rows={4}
                  value={bpAtributos}
                  onChange={(e) => setBpAtributos(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-input p-2.5 font-mono text-xs"
                />
              </label>
            </div>

            <Button type="submit" disabled={bpLoading}>
              {bpLoading ? "Validando..." : "Validar e gerar snippet TipoProduto"}
            </Button>

            {bpResult && (
              <div className="space-y-3 rounded-lg border border-border bg-surface-subtle p-4">
                {bpResult.erros.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 text-xs text-destructive">
                    {bpResult.erros.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                )}
                {bpResult.checklistExpansao.length > 0 && (
                  <ul className="space-y-1 text-xs text-foreground/90">
                    {bpResult.checklistExpansao.map((c) => (
                      <li key={c.etapa}>
                        {c.concluido ? "✓" : "○"} {c.etapa}
                      </li>
                    ))}
                  </ul>
                )}
                {bpResult.snippetTs && (
                  <pre className="max-h-72 overflow-auto rounded-lg border border-border bg-surface-subtle p-3 font-mono text-[11px] text-foreground">
                    {bpResult.snippetTs}
                  </pre>
                )}
              </div>
            )}
          </form>
        </div>
      )}

      {/* SEO & ENV */}
      {tab === "seo" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { label: "NEXT_PUBLIC_SITE_URL", ok: envStatus.siteUrlConfigured },
            {
              label: "NEXT_PUBLIC_CONTACT_EMAIL",
              ok: envStatus.contactEmailConfigured,
            },
            {
              label: "NEXT_PUBLIC_GA4_MEASUREMENT_ID",
              ok: envStatus.ga4Configured,
            },
            {
              label: "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
              ok: envStatus.searchConsoleConfigured,
            },
            {
              label: "NEXT_PUBLIC_AMAZON_AFFILIATE_TAG",
              ok: envStatus.amazonTagConfigured,
            },
            {
              label: "MERCADOLIVRE_ACCESS_TOKEN (opcional)",
              ok: envStatus.mlTokenConfigured,
            },
            {
              label: "CRON_SECRET (Vercel Cron)",
              ok: envStatus.cronSecretConfigured,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm"
            >
              <span className="font-mono text-xs text-foreground">
                {item.label}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  item.ok
                    ? "bg-positive-soft text-positive"
                    : "bg-warning-soft text-warning"
                }`}
              >
                {item.ok ? "Configurada" : "Pendente"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
