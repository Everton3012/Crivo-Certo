"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { CheckCircle2, LogOut, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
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
import { AD_SLOT_LABELS, type AdSlotKey } from "@/lib/ads/config"

type AdminTab =
  | "rankings"
  | "produtos"
  | "lojas"
  | "categorias"
  | "conteudos"
  | "adsense"
  | "seo"
  | "novo"

type FormNovoLink = {
  id: string
  nome: string
  marca: string
  modelo: string
  categoriaSlug: string
  lojaId: LojaId
  urlAfiliado: string
}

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
  rankings: Ranking[]
  produtos: ProdutoCatalogo[]
  lojas: Loja[]
  categorias: Categoria[]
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
  }
}

const STATUS_BADGE: Record<StatusConteudo, string> = {
  publicado: "bg-emerald-100 text-emerald-900",
  rascunho: "bg-amber-100 text-amber-900",
  em_revisao: "bg-sky-100 text-sky-900",
  arquivado: "bg-slate-200 text-slate-700",
}

export function AdminDashboard({
  stats,
  rankings,
  produtos,
  lojas,
  categorias,
  guias,
  comparativos,
  envStatus,
}: AdminDashboardProps) {
  const router = useRouter()
  const [tab, setTab] = useState<AdminTab>("rankings")
  const [filtroStatus, setFiltroStatus] = useState<StatusConteudo | "todos">(
    "todos"
  )
  const [validacaoResultado, setValidacaoResultado] = useState<{
    valido: boolean
    motivo?: string
    snippet?: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormNovoLink>({
    defaultValues: {
      categoriaSlug: categorias[0]?.slug ?? "casa-e-cozinha",
      lojaId: "mercadolivre",
    },
  })

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.refresh()
  }

  const onValidateNewLink = async (data: FormNovoLink) => {
    setValidacaoResultado(null)
    const res = await fetch("/api/admin/validate-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lojaId: data.lojaId,
        url: data.urlAfiliado,
      }),
    })
    const result = (await res.json()) as {
      valido?: boolean
      motivo?: string
      error?: string
    }

    if (!res.ok) {
      setValidacaoResultado({
        valido: false,
        motivo: result.error ?? "Erro ao validar URL.",
      })
      return
    }

    if (!result.valido) {
      setValidacaoResultado({
        valido: false,
        motivo: result.motivo ?? "URL não permitida para a loja selecionada.",
      })
      return
    }

    const snippetObj = {
      id: data.id.trim().toLowerCase(),
      nome: data.nome.trim(),
      marca: data.marca.trim(),
      modelo: data.modelo.trim(),
      categoriaSlug: data.categoriaSlug,
      oferta: {
        lojaId: data.lojaId,
        termoBusca: data.nome.trim(),
        urlAfiliado: data.urlAfiliado.trim(),
        statusLink: "afiliado_configurado",
      },
    }

    setValidacaoResultado({
      valido: true,
      snippet: JSON.stringify(snippetObj, null, 2),
    })
  }

  const rankingsFiltrados =
    filtroStatus === "todos"
      ? rankings
      : rankings.filter((r) => r.status === filtroStatus)

  const TABS: Array<{ id: AdminTab; label: string }> = [
    { id: "rankings", label: "Rankings" },
    { id: "produtos", label: "Produtos" },
    { id: "lojas", label: "Lojas" },
    { id: "categorias", label: "Categorias" },
    { id: "conteudos", label: "Guias/Comparativos" },
    { id: "adsense", label: "Espaços AdSense" },
    { id: "seo", label: "Auditoria SEO" },
    { id: "novo", label: "Validador de Link" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Área autenticada · noindex
          </div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
            Painel Administrativo
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Na Vercel (filesystem serverless imutável), alterações permanentes
            de catálogo são versionadas via Git em <code>data/</code>. Use este
            painel para auditar status, links, SEO e AdSense.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="size-4" aria-hidden="true" />
          Sair
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">
            Rankings publicados
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {stats.rankingsPublicados}
            <span className="ml-1.5 text-xs font-medium text-amber-700">
              +{stats.rankingsRascunho} rascunho
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">
            Produtos catalogados
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {stats.produtosTotal}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">
            Links afiliados ativos
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {stats.ofertasAfiliadasConfiguradas}
            <span className="ml-1.5 text-xs font-medium text-slate-500">
              / {stats.ofertasTotal}
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">
            AdSense configurado
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {envStatus.adsenseEnabled && envStatus.adsensePublisherValid
              ? "Ativo"
              : "Pendente"}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <nav
        aria-label="Seções do painel administrativo"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              tab === t.id
                ? "bg-teal-700 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* Conteúdo das tabs */}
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
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Título</th>
                  <th className="px-4 py-3">Categoria</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Itens</th>
                  <th className="px-4 py-3">Atualizado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rankingsFiltrados.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {r.status === "publicado" ? (
                        <Link
                          href={`/${r.categoriaSlug}/${r.slug}`}
                          className="text-teal-800 hover:underline"
                        >
                          {r.titulo}
                        </Link>
                      ) : (
                        r.titulo
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.categoriaSlug}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[r.status]}`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.itens.length}</td>
                    <td className="px-4 py-3 text-slate-600">{r.atualizadoEm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "produtos" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Produto</th>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Ofertas</th>
                <th className="px-4 py-3">Fonte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {produtos.map((p) => {
                const configurados = p.ofertas.filter(
                  (o) =>
                    o.statusLink === "afiliado_configurado" &&
                    Boolean(o.urlAfiliado)
                ).length
                return (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {p.nome}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{p.marca}</td>
                    <td className="px-4 py-3 text-slate-600">{p.categoriaSlug}</td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {configurados}/{p.ofertas.length} links afiliados
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {p.fonteEspecificacoes}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "lojas" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {lojas.map((loja) => (
            <div
              key={loja.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">{loja.nome}</h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    loja.ativo
                      ? "bg-emerald-100 text-emerald-900"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {loja.ativo ? "Ativa" : "Stand-by"}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600">
                Domínios permitidos na allowlist:
              </p>
              <ul className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-mono text-slate-700">
                {loja.dominiosPermitidos.map((host) => (
                  <li
                    key={host}
                    className="rounded bg-slate-100 px-2 py-0.5"
                  >
                    {host}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === "categorias" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map((c) => (
            <div
              key={c.slug}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <Link
                href={`/${c.slug}`}
                className="font-bold text-teal-800 hover:underline"
              >
                {c.nome}
              </Link>
              <p className="mt-1 text-xs text-slate-600">{c.descricaoCurta}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "conteudos" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">
              Guias de Compra ({guias.length})
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guias.map((g) => (
                <li key={g.slug} className="flex items-center justify-between gap-2">
                  <Link
                    href={`/guias/${g.slug}`}
                    className="text-teal-800 hover:underline"
                  >
                    {g.titulo}
                  </Link>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${STATUS_BADGE[g.status]}`}
                  >
                    {g.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">
              Comparativos ({comparativos.length})
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {comparativos.map((c) => (
                <li key={c.slug} className="flex items-center justify-between gap-2">
                  <Link
                    href={`/comparativos/${c.slug}`}
                    className="text-teal-800 hover:underline"
                  >
                    {c.titulo}
                  </Link>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${STATUS_BADGE[c.status]}`}
                  >
                    {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "adsense" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm">
            <p>
              <strong>Flag de ativação:</strong>{" "}
              {envStatus.adsenseEnabled ? "true" : "false"} ·{" "}
              <strong>Publisher ID válido:</strong>{" "}
              {envStatus.adsensePublisherValid ? "Sim" : "Não configurado"}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Endpoint <code>/ads.txt</code> reflete automaticamente{" "}
              <code>NEXT_PUBLIC_ADSENSE_PUBLISHER_ID</code>.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Slot</th>
                  <th className="px-4 py-3">Localização</th>
                  <th className="px-4 py-3">Formato</th>
                  <th className="px-4 py-3">Configurado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(Object.keys(AD_SLOT_LABELS) as AdSlotKey[]).map((key) => (
                  <tr key={key}>
                    <td className="px-4 py-3 font-mono text-xs">{key}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {AD_SLOT_LABELS[key].onde}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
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

      {tab === "seo" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { label: "NEXT_PUBLIC_SITE_URL", ok: envStatus.siteUrlConfigured },
            { label: "NEXT_PUBLIC_CONTACT_EMAIL", ok: envStatus.contactEmailConfigured },
            { label: "NEXT_PUBLIC_GA4_MEASUREMENT_ID", ok: envStatus.ga4Configured },
            {
              label: "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
              ok: envStatus.searchConsoleConfigured,
            },
            { label: "NEXT_PUBLIC_AMAZON_AFFILIATE_TAG", ok: envStatus.amazonTagConfigured },
            { label: "MERCADOLIVRE_ACCESS_TOKEN (opcional)", ok: envStatus.mlTokenConfigured },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              <span className="font-mono text-xs text-slate-800">{item.label}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  item.ok
                    ? "bg-emerald-100 text-emerald-900"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {item.ok ? "Configurada" : "Pendente"}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "novo" && (
        <form
          onSubmit={handleSubmit(onValidateNewLink)}
          className="max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Validar URL de Afiliado e Gerar Trecho para <code>data/produtos.ts</code>
          </h2>
          <p className="text-xs text-slate-600">
            Valida apenas sintaxe HTTPS e allowlist de domínios da loja (sem
            SSRF). Nenhum dado é gravado no disco efêmero da Vercel.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                ID (slug)
              </label>
              <input
                {...register("id", { required: true })}
                placeholder="ex.: mondial-afn-40-bi"
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Nome do produto
              </label>
              <input
                {...register("nome", { required: true })}
                placeholder="Air Fryer Mondial AFN-40-BI"
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Marca
              </label>
              <input
                {...register("marca", { required: true })}
                placeholder="Mondial"
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Modelo
              </label>
              <input
                {...register("modelo", { required: true })}
                placeholder="AFN-40-BI"
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Categoria
              </label>
              <select
                {...register("categoriaSlug")}
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm bg-white"
              >
                {categorias.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Loja
              </label>
              <select
                {...register("lojaId")}
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm bg-white"
              >
                {lojas.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              URL de afiliado (HTTPS)
            </label>
            <input
              {...register("urlAfiliado", { required: true })}
              placeholder="https://produto.mercadolivre.com.br/..."
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm"
            />
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Validando..." : "Validar e gerar payload"}
          </Button>

          {validacaoResultado && (
            <div
              className={`rounded-xl border p-4 text-sm ${
                validacaoResultado.valido
                  ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                  : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {validacaoResultado.valido ? (
                <>
                  <p className="inline-flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    URL válida para a allowlist da loja!
                  </p>
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
                    {validacaoResultado.snippet}
                  </pre>
                </>
              ) : (
                <p className="font-medium">{validacaoResultado.motivo}</p>
              )}
            </div>
          )}
        </form>
      )}
    </div>
  )
}
