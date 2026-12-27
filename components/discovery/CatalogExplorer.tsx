"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  ArrowRight,
  ArrowRightLeft,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { getLoja } from "@/data/lojas"
import {
  FAIXA_MERCADO_LABELS,
  INTENSIDADE_USO_LABELS,
  NIVEL_TECNICO_LABELS,
  POSICIONAMENTO_LABELS,
} from "@/data/taxonomia"
import { resolverLinkOferta } from "@/lib/affiliates"
import { formatBrlRange } from "@/lib/products/price-reference"
import {
  compararProdutosContextualmente,
  filtrarCatalogo,
  type FiltroCatalogo,
  type OpcaoFaceta,
  type ProdutoEnriquecido,
} from "@/lib/discovery"
import type { LojaId } from "@/lib/validators/catalogo"
import type {
  FaixaMercado,
  IntensidadeUso,
  JornadaNecessidade,
  NivelTecnico,
  PosicionamentoProduto,
} from "@/lib/validators/taxonomia"
import { cn } from "@/lib/utils"

type CatalogExplorerProps = {
  produtosEnriquecidos: ProdutoEnriquecido[]
  jornadasAtivas: JornadaNecessidade[]
  initialFilter?: FiltroCatalogo
}

function FilterGroup({
  title,
  options,
  selectedValue,
  onSelect,
}: {
  title: string
  options: OpcaoFaceta[]
  selectedValue?: string
  onSelect: (val: string | undefined) => void
}) {
  if (options.length === 0) return null

  return (
    <div className="border-t border-border/70 py-3.5 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-foreground/90">{title}</span>
        {selectedValue && (
          <button
            type="button"
            onClick={() => onSelect(undefined)}
            className="text-[11px] font-semibold text-primary hover:underline"
          >
            Limpar
          </button>
        )}
      </div>

      <ul className="mt-2 space-y-1">
        {options.map((opt) => {
          const active = selectedValue === opt.valor
          return (
            <li key={opt.valor}>
              <button
                type="button"
                onClick={() => onSelect(active ? undefined : opt.valor)}
                aria-pressed={active}
                className={cn(
                  "flex min-h-[38px] w-full items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-primary font-semibold text-primary-foreground shadow-2xs"
                    : "text-foreground/90 hover:bg-surface-elevated"
                )}
              >
                <span className="truncate">{opt.rotulo}</span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold tabular-nums",
                    active
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-surface-elevated text-muted-foreground"
                  )}
                >
                  {opt.contagem}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function CatalogExplorer({
  produtosEnriquecidos,
  jornadasAtivas,
  initialFilter = {},
}: CatalogExplorerProps) {
  const [filtro, setFiltro] = useState<FiltroCatalogo>(initialFilter)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [onlyDifferences, setOnlyDifferences] = useState(false)

  const resultado = useMemo(
    () => filtrarCatalogo(filtro, produtosEnriquecidos),
    [filtro, produtosEnriquecidos]
  )

  const comparacao = useMemo(() => {
    if (compareIds.length < 2) return null
    return compararProdutosContextualmente(compareIds, produtosEnriquecidos)
  }, [compareIds, produtosEnriquecidos])

  const updateFilter = (patch: Partial<FiltroCatalogo>) => {
    setFiltro((prev) => {
      const next: FiltroCatalogo = { ...prev, ...patch, pagina: 1 }
      if ("departamento" in patch || "tipoProduto" in patch) {
        next.nivelContextual = undefined
        next.atributos = undefined
      }
      if ("departamento" in patch) {
        next.categoria = undefined
        next.tipoProduto = undefined
      }
      return next
    })
  }

  const updateAtributo = (codigo: string, valor: string | undefined) => {
    setFiltro((prev) => {
      const nextAttrs = { ...(prev.atributos ?? {}) }
      if (valor) {
        nextAttrs[codigo] = valor
      } else {
        delete nextAttrs[codigo]
      }
      return {
        ...prev,
        atributos: Object.keys(nextAttrs).length > 0 ? nextAttrs : undefined,
        pagina: 1,
      }
    })
  }

  const clearAllFilters = () => {
    setFiltro({})
  }

  // Chips de filtros ativos estilo Baymard para remoção em 1 clique
  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; onRemove: () => void }> = []
    if (filtro.busca?.trim()) {
      chips.push({
        key: "busca",
        label: `Busca: "${filtro.busca.trim()}"`,
        onRemove: () => updateFilter({ busca: undefined }),
      })
    }
    if (filtro.departamento) {
      const rotulo =
        resultado.facetas.departamentos.find((d) => d.valor === filtro.departamento)
          ?.rotulo ?? filtro.departamento
      chips.push({
        key: "departamento",
        label: `Departamento: ${rotulo}`,
        onRemove: () => updateFilter({ departamento: undefined }),
      })
    }
    if (filtro.tipoProduto) {
      const rotulo =
        resultado.facetas.tiposProduto.find((t) => t.valor === filtro.tipoProduto)
          ?.rotulo ?? filtro.tipoProduto
      chips.push({
        key: "tipo",
        label: `Tipo: ${rotulo}`,
        onRemove: () => updateFilter({ tipoProduto: undefined }),
      })
    }
    if (filtro.nivelContextual) {
      const rotulo =
        resultado.facetas.niveisContextuais.find(
          (n) => n.valor === filtro.nivelContextual
        )?.rotulo ?? filtro.nivelContextual
      chips.push({
        key: "nivelContextual",
        label: `Nível: ${rotulo}`,
        onRemove: () => updateFilter({ nivelContextual: undefined }),
      })
    }
    if (filtro.faixaMercado) {
      chips.push({
        key: "faixa",
        label: `Faixa: ${FAIXA_MERCADO_LABELS[filtro.faixaMercado]}`,
        onRemove: () => updateFilter({ faixaMercado: undefined }),
      })
    }
    if (filtro.intensidadeUso) {
      chips.push({
        key: "intensidade",
        label: `Uso: ${INTENSIDADE_USO_LABELS[filtro.intensidadeUso]}`,
        onRemove: () => updateFilter({ intensidadeUso: undefined }),
      })
    }
    if (filtro.nivelTecnico) {
      chips.push({
        key: "nivelTecnico",
        label: `Técnico: ${NIVEL_TECNICO_LABELS[filtro.nivelTecnico]}`,
        onRemove: () => updateFilter({ nivelTecnico: undefined }),
      })
    }
    if (filtro.posicionamento) {
      chips.push({
        key: "posicionamento",
        label: `Perfil: ${POSICIONAMENTO_LABELS[filtro.posicionamento]}`,
        onRemove: () => updateFilter({ posicionamento: undefined }),
      })
    }
    if (filtro.finalidade) {
      const rotulo =
        resultado.facetas.finalidades.find((f) => f.valor === filtro.finalidade)
          ?.rotulo ?? filtro.finalidade
      chips.push({
        key: "finalidade",
        label: `Objetivo: ${rotulo}`,
        onRemove: () => updateFilter({ finalidade: undefined }),
      })
    }
    if (filtro.marca) {
      chips.push({
        key: "marca",
        label: `Marca: ${filtro.marca}`,
        onRemove: () => updateFilter({ marca: undefined }),
      })
    }
    if (filtro.loja) {
      chips.push({
        key: "loja",
        label: `Loja: ${getLoja(filtro.loja).nomeCurto}`,
        onRemove: () => updateFilter({ loja: undefined }),
      })
    }
    if (filtro.atributos) {
      for (const [cod, val] of Object.entries(filtro.atributos)) {
        if (!val) continue
        const def = resultado.facetas.atributosDinamicos.find(
          (a) => a.codigo === cod
        )
        const opt = def?.opcoes.find((o) => o.valor === val)
        chips.push({
          key: `attr-${cod}`,
          label: `${def?.rotulo ?? cod}: ${opt?.rotulo ?? val}`,
          onRemove: () => updateAtributo(cod, undefined),
        })
      }
    }
    return chips
  }, [filtro, resultado.facetas])

  const activeFilterCount = activeChips.length

  const toggleCompare = (produtoId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(produtoId)) {
        return prev.filter((id) => id !== produtoId)
      }
      if (prev.length >= 4) return prev
      return [...prev, produtoId]
    })
  }

  const filterSidebarContent = (
    <div className="space-y-1">
      <FilterGroup
        title="Departamento"
        options={resultado.facetas.departamentos}
        selectedValue={filtro.departamento}
        onSelect={(v) => updateFilter({ departamento: v })}
      />

      <FilterGroup
        title="Tipo de produto"
        options={resultado.facetas.tiposProduto}
        selectedValue={filtro.tipoProduto}
        onSelect={(v) => updateFilter({ tipoProduto: v })}
      />

      {/* Nível contextual específico do tipo ativo */}
      {resultado.facetas.tipoProdutoAtivo &&
        resultado.facetas.niveisContextuais.length > 0 && (
          <div className="rounded-xl border border-border bg-accent p-3">
            <span className="block text-[11px] font-bold text-primary">
              Níveis em {resultado.facetas.tipoProdutoAtivo.nomePlural}
            </span>
            <FilterGroup
              title="Escolha o patamar ideal"
              options={resultado.facetas.niveisContextuais}
              selectedValue={filtro.nivelContextual}
              onSelect={(v) => updateFilter({ nivelContextual: v })}
            />
          </div>
        )}

      {/* Atributos dinâmicos específicos do tipo ativo */}
      {resultado.facetas.atributosDinamicos.length > 0 && (
        <div className="rounded-xl border border-positive-border bg-positive-soft p-3">
          <span className="block text-[11px] font-bold text-positive">
            Características técnicas
          </span>
          {resultado.facetas.atributosDinamicos.map((attr) => (
            <FilterGroup
              key={attr.codigo}
              title={attr.rotulo}
              options={attr.opcoes}
              selectedValue={filtro.atributos?.[attr.codigo]}
              onSelect={(v) => updateAtributo(attr.codigo, v)}
            />
          ))}
        </div>
      )}

      <FilterGroup
        title="Faixa de investimento"
        options={resultado.facetas.faixasMercado}
        selectedValue={filtro.faixaMercado}
        onSelect={(v) =>
          updateFilter({ faixaMercado: v as FaixaMercado | undefined })
        }
      />

      <FilterGroup
        title="Intensidade de uso"
        options={resultado.facetas.intensidadesUso}
        selectedValue={filtro.intensidadeUso}
        onSelect={(v) =>
          updateFilter({ intensidadeUso: v as IntensidadeUso | undefined })
        }
      />

      <FilterGroup
        title="Objetivo / necessidade"
        options={resultado.facetas.finalidades}
        selectedValue={filtro.finalidade}
        onSelect={(v) => updateFilter({ finalidade: v })}
      />

      <FilterGroup
        title="Nível técnico"
        options={resultado.facetas.niveisTecnicos}
        selectedValue={filtro.nivelTecnico}
        onSelect={(v) =>
          updateFilter({ nivelTecnico: v as NivelTecnico | undefined })
        }
      />

      <FilterGroup
        title="Posicionamento"
        options={resultado.facetas.posicionamentos}
        selectedValue={filtro.posicionamento}
        onSelect={(v) =>
          updateFilter({
            posicionamento: v as PosicionamentoProduto | undefined,
          })
        }
      />

      <FilterGroup
        title="Marca"
        options={resultado.facetas.marcas}
        selectedValue={filtro.marca}
        onSelect={(v) => updateFilter({ marca: v })}
      />

      <FilterGroup
        title="Loja parceira"
        options={resultado.facetas.lojas}
        selectedValue={filtro.loja}
        onSelect={(v) => updateFilter({ loja: v as LojaId | undefined })}
      />
    </div>
  )

  return (
    <div>
      {/* ATALHOS POR NECESSIDADE */}
      <section
        aria-label="Atalhos por necessidade"
        className="rounded-2xl border border-border bg-accent p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Atalhos rápidos por necessidade
          </span>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-bold text-primary hover:underline"
            >
              Limpar tudo ({activeFilterCount})
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {jornadasAtivas.map((j) => {
            const active = filtro.finalidade === j.finalidadeFiltro
            return (
              <button
                key={j.slug}
                type="button"
                onClick={() =>
                  updateFilter({
                    finalidade: active ? undefined : j.finalidadeFiltro,
                  })
                }
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-[40px] items-center rounded-full border px-3.5 py-1.5 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                )}
              >
                {j.titulo}
              </button>
            )
          })}
        </div>
      </section>

      {/* BARRA DE BUSCA + BOTÃO MOBILE DE FILTROS */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="explorar-busca-input" className="sr-only">
            Filtrar catálogo por texto
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="explorar-busca-input"
            type="search"
            value={filtro.busca ?? ""}
            onChange={(e) =>
              updateFilter({ busca: e.target.value || undefined })
            }
            placeholder="Filtrar por modelo, marca ou recurso (ex.: 5000 Pa, OIS, ABNT2, 5L)..."
            className="min-h-[46px] w-full rounded-xl border border-border bg-card pr-4 pl-10 text-sm text-foreground shadow-2xs placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          aria-expanded={mobileFiltersOpen}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-2xs transition-colors hover:border-primary lg:hidden"
        >
          <SlidersHorizontal className="size-4 text-primary" aria-hidden="true" />
          <span>
            Filtros {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </span>
        </button>
      </div>

      {/* BARRA DE CHIPS DE FILTROS ATIVOS (PADRÃO BAYMARD) */}
      {activeChips.length > 0 && (
        <div
          aria-label="Filtros aplicados"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-border bg-accent px-3 text-xs font-semibold text-primary transition-colors hover:bg-surface-elevated"
            >
              <span>{chip.label}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex min-h-[34px] items-center rounded-full px-2.5 text-xs font-bold text-muted-foreground hover:text-foreground"
          >
            Limpar tudo
          </button>
        </div>
      )}

      {/* DRAWER DE FILTROS NO MOBILE (< lg) */}
      {mobileFiltersOpen && (
        <div className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-lg lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-3">
            <span className="font-heading text-sm font-bold text-foreground">
              Filtros inteligentes
            </span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Fechar filtros"
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border text-muted-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {filterSidebarContent}
        </div>
      )}

      {/* COMPARADOR INTELIGENTE CONTEXTUAL */}
      {compareIds.length > 0 && (
        <section
          aria-label="Comparação contextual selecionada"
          className="mt-6 overflow-hidden rounded-2xl border-2 border-primary bg-card p-5 shadow-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary">
                <ArrowRightLeft className="size-3.5" aria-hidden="true" />
                Comparador inteligente ({compareIds.length}/4)
              </span>
              <p className="mt-1 text-xs text-muted-foreground">
                {compareIds.length < 2
                  ? "Marque mais 1 modelo do mesmo tipo para comparar lado a lado."
                  : comparacao?.compativel
                    ? `Comparando ${comparacao.itens.length} ${comparacao.tipoProduto.nomePlural.toLowerCase()} pelos atributos oficiais.`
                    : comparacao?.motivo}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {comparacao?.compativel && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={onlyDifferences}
                  onClick={() => setOnlyDifferences((p) => !p)}
                  className={cn(
                    "inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors",
                    onlyDifferences
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground"
                  )}
                >
                  Somente diferenças
                </button>
              )}
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="inline-flex min-h-[38px] items-center rounded-xl border border-border px-3 text-xs font-semibold text-muted-foreground hover:bg-surface-subtle"
              >
                Limpar seleção
              </button>
            </div>
          </div>

          {comparacao && !comparacao.compativel && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-attention-border bg-attention-soft px-4 py-3 text-xs leading-relaxed text-attention"
            >
              <strong>Tipos diferentes marcados:</strong>{" "}
              {comparacao.tiposEncontrados.join(" × ")}. {comparacao.motivo}
            </div>
          )}

          {comparacao?.compativel && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle">
                    <th className="sticky left-0 z-10 w-[165px] bg-surface-subtle px-3 py-2.5 font-bold text-muted-foreground">
                      Atributo
                    </th>
                    {comparacao.itens.map((entry) => (
                      <th
                        key={entry.produto.id}
                        className="border-l border-border px-3 py-2.5 font-heading text-sm font-bold text-foreground"
                      >
                        {entry.produto.nome}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {comparacao.linhas
                    .filter((l) => (!onlyDifferences ? true : l.differs))
                    .map((linha) => (
                      <tr key={linha.codigo}>
                        <th className="sticky left-0 z-10 bg-card px-3 py-2.5 font-bold text-foreground">
                          {linha.rotulo}
                        </th>
                        {linha.valores.map((val, idx) => {
                          const scale = linha.scales[idx]
                          return (
                            <td
                              key={`${linha.codigo}-${idx}`}
                              className="border-l border-border/70 px-3 py-2.5 text-foreground/90"
                            >
                              <div className="tabular-nums font-semibold text-foreground">
                                {val}
                              </div>
                              {scale && (
                                <div
                                  aria-hidden="true"
                                  className="mt-1 h-1.5 w-full max-w-[110px] overflow-hidden rounded-full bg-surface-elevated"
                                >
                                  <div
                                    className={cn(
                                      "h-full rounded-full",
                                      scale.percent === 100
                                        ? "bg-positive"
                                        : "bg-primary"
                                    )}
                                    style={{ width: `${scale.percent}%` }}
                                  />
                                </div>
                              )}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* GRADE PRINCIPAL: SIDEBAR + CARDS DE PRODUTOS */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[276px_1fr]">
        <aside
          aria-label="Filtros do catálogo"
          className="hidden rounded-2xl border border-border bg-card p-5 shadow-2xs lg:block lg:self-start"
        >
          <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-3">
            <span className="font-heading text-sm font-bold text-foreground">
              Filtros inteligentes
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Limpar
              </button>
            )}
          </div>
          {filterSidebarContent}
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <span className="text-sm font-bold text-foreground tabular-nums">
              {resultado.total} produto{resultado.total === 1 ? "" : "s"}{" "}
              encontrado{resultado.total === 1 ? "" : "s"}
              {resultado.facetas.tipoProdutoAtivo
                ? ` em ${resultado.facetas.tipoProdutoAtivo.nomePlural}`
                : ""}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <ArrowRightLeft className="size-3.5 text-primary" aria-hidden="true" />
              Marque 2 a 4 modelos do mesmo tipo para comparar
            </span>
          </div>

          {resultado.itens.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-2xs">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Nenhum produto combina com todos os filtros escolhidos
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Remova um dos filtros acima ou limpe a busca para explorar todos
                os produtos disponíveis.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Ver todos os produtos
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {resultado.itens.map((entry) => {
                const {
                  produto,
                  classificacao,
                  departamento,
                  tipoProduto,
                  nivelContextual,
                  rankingPrincipal,
                } = entry
                const isSelected = compareIds.includes(produto.id)
                const ofertas = produto.ofertas
                  .filter(
                    (o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo"
                  )
                  .map((o) => resolverLinkOferta(o, produto))

                return (
                  <article
                    key={produto.id}
                    className={cn(
                      "rounded-2xl border bg-card p-5 shadow-2xs transition-all hover:shadow-md",
                      isSelected
                        ? "border-primary ring-1 ring-primary/25"
                        : "border-border"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="rounded-full bg-accent px-2.5 py-0.5 font-bold text-primary">
                            {tipoProduto.nome} · {nivelContextual.rotulo}
                          </span>
                          <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 font-semibold text-muted-foreground">
                            {departamento.nome}
                          </span>
                          <span className="font-semibold text-muted-foreground">
                            {produto.marca}
                          </span>
                        </div>

                        <h2 className="font-heading mt-2 text-lg font-extrabold leading-snug text-foreground sm:text-xl">
                          {produto.nome}
                        </h2>
                      </div>

                      <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface-subtle px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleCompare(produto.id)}
                          aria-label={`Comparar ${produto.nome}`}
                          className="size-4 rounded accent-primary"
                        />
                        <span>{isSelected ? "Selecionado" : "Comparar"}</span>
                      </label>
                    </div>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                      {produto.resumo}
                    </p>

                    {/* Classificação Multidimensional verificável */}
                    <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-border/70 bg-surface-subtle p-3 text-xs sm:grid-cols-4">
                      <div>
                        <dt className="text-[11px] font-medium text-muted-foreground">
                          Faixa
                        </dt>
                        <dd className="mt-0.5 font-bold text-foreground">
                          {FAIXA_MERCADO_LABELS[classificacao.faixaMercado]}
                          {produto.faixaPrecoReferencia && (
                            <span className="block font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
                              {formatBrlRange(produto.faixaPrecoReferencia)}{" "}
                              (ref.)
                            </span>
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium text-muted-foreground">
                          Intensidade de uso
                        </dt>
                        <dd className="mt-0.5 font-bold text-foreground">
                          {INTENSIDADE_USO_LABELS[classificacao.intensidadeUso]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium text-muted-foreground">
                          Perfil
                        </dt>
                        <dd className="mt-0.5 font-bold text-positive">
                          {POSICIONAMENTO_LABELS[classificacao.posicionamento]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium text-muted-foreground">
                          Destaques oficiais
                        </dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                          {produto.destaquesCurtos.join(" · ")}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-2.5 text-xs text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        Por que se destaca:
                      </strong>{" "}
                      {classificacao.criterioVerificavel}
                      {classificacao.variantes &&
                        classificacao.variantes.length > 0 && (
                          <span>
                            {" "}
                            ·{" "}
                            {classificacao.variantes
                              .map((v) => `${v.rotulo}: ${v.valores.join(" / ")}`)
                              .join(" · ")}
                          </span>
                        )}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5">
                      <div className="flex flex-wrap gap-2">
                        {ofertas.map((oferta, oIdx) => (
                          <AffiliateButton
                            key={oferta.lojaId}
                            oferta={oferta}
                            produtoId={produto.id}
                            produtoNome={produto.nome}
                            contexto={`explorar:${tipoProduto.slug}`}
                            compact
                            emphasis={oIdx === 0 ? "primary" : "secondary"}
                          />
                        ))}
                      </div>

                      {rankingPrincipal && (
                        <Link
                          href={`/${rankingPrincipal.categoriaSlug}/${rankingPrincipal.slug}#produto-${produto.id}`}
                          className="inline-flex min-h-[38px] items-center gap-1 text-xs font-bold text-primary hover:underline underline-offset-4"
                        >
                          Ver no ranking
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
