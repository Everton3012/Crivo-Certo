"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  ArrowRightLeft,
  ArrowUpRight,
  SlidersHorizontal,
  X,
} from "lucide-react"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { getLoja } from "@/data/lojas"
import {
  FAIXA_MERCADO_LABELS,
  NIVEL_TECNICO_LABELS,
  POSICIONAMENTO_LABELS,
} from "@/data/taxonomia"
import { resolverLinkOferta } from "@/lib/affiliates"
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
    <div className="border-t border-[#D6D1C7] py-4 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52504B]">
          {title}
        </span>
        {selectedValue && (
          <button
            type="button"
            onClick={() => onSelect(undefined)}
            className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#A63429] hover:underline"
          >
            Limpar
          </button>
        )}
      </div>

      <ul className="mt-2.5 space-y-1">
        {options.map((opt) => {
          const active = selectedValue === opt.valor
          return (
            <li key={opt.valor}>
              <button
                type="button"
                onClick={() => onSelect(active ? undefined : opt.valor)}
                aria-pressed={active}
                className={cn(
                  "flex min-h-[38px] w-full items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]",
                  active
                    ? "bg-[#111111] font-medium text-[#F7F5F0]"
                    : "text-[#222220] hover:bg-[#EDEAE2]"
                )}
              >
                <span className="truncate">{opt.rotulo}</span>
                <span
                  className={cn(
                    "font-mono-tech shrink-0 text-[10.5px] tabular-nums",
                    active ? "text-[#E6887D]" : "text-[#6B6861]"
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

  const activeFilterCount = useMemo(() => {
    let n = 0
    if (filtro.busca?.trim()) n += 1
    if (filtro.departamento) n += 1
    if (filtro.categoria) n += 1
    if (filtro.tipoProduto) n += 1
    if (filtro.nivelContextual) n += 1
    if (filtro.faixaMercado) n += 1
    if (filtro.nivelTecnico) n += 1
    if (filtro.posicionamento) n += 1
    if (filtro.finalidade) n += 1
    if (filtro.marca) n += 1
    if (filtro.loja) n += 1
    if (filtro.atributos) {
      n += Object.values(filtro.atributos).filter(Boolean).length
    }
    return n
  }, [filtro])

  const updateFilter = (patch: Partial<FiltroCatalogo>) => {
    setFiltro((prev) => {
      const next: FiltroCatalogo = { ...prev, ...patch, pagina: 1 }
      // Ao mudar de departamento ou tipo de produto, limpa filtros contextuais que não se aplicam mais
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

      {/* Nível contextual específico do tipo de produto selecionado */}
      {resultado.facetas.tipoProdutoAtivo &&
        resultado.facetas.niveisContextuais.length > 0 && (
          <div className="border-t-2 border-[#A63429] bg-[#F7F5F0] px-3 py-4">
            <span className="font-mono-tech block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A63429]">
              Escala contextual · {resultado.facetas.tipoProdutoAtivo.nomePlural}
            </span>
            <FilterGroup
              title="Nível nesta categoria"
              options={resultado.facetas.niveisContextuais}
              selectedValue={filtro.nivelContextual}
              onSelect={(v) => updateFilter({ nivelContextual: v })}
            />
          </div>
        )}

      {/* Atributos dinâmicos específicos do tipo ativo (zero campos irrelevantes!) */}
      {resultado.facetas.atributosDinamicos.length > 0 && (
        <div className="border-t-2 border-[#111111] bg-[#EDEAE2]/55 px-3 py-4">
          <span className="font-mono-tech block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111111]">
            Atributos específicos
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
        title="Finalidade de uso"
        options={resultado.facetas.finalidades}
        selectedValue={filtro.finalidade}
        onSelect={(v) => updateFilter({ finalidade: v })}
      />

      <FilterGroup
        title="Patamar de mercado"
        options={resultado.facetas.faixasMercado}
        selectedValue={filtro.faixaMercado}
        onSelect={(v) => updateFilter({ faixaMercado: v as FaixaMercado | undefined })}
      />

      <FilterGroup
        title="Nível técnico"
        options={resultado.facetas.niveisTecnicos}
        selectedValue={filtro.nivelTecnico}
        onSelect={(v) => updateFilter({ nivelTecnico: v as NivelTecnico | undefined })}
      />

      <FilterGroup
        title="Posicionamento"
        options={resultado.facetas.posicionamentos}
        selectedValue={filtro.posicionamento}
        onSelect={(v) =>
          updateFilter({ posicionamento: v as PosicionamentoProduto | undefined })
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
      {/* DESCOBERTA ORIENTADA À NECESSIDADE */}
      <section
        aria-label="Atalhos por necessidade"
        className="border-y border-[#D6D1C7] bg-[#EDEAE2] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rubric text-[#A63429]">
            Comece pelo problema que você quer resolver
          </span>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#A63429] underline underline-offset-4 hover:text-[#111111]"
            >
              Limpar {activeFilterCount} filtro
              {activeFilterCount === 1 ? "" : "s"}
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
                  "inline-flex min-h-[40px] items-center border px-3 py-1.5 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]",
                  active
                    ? "border-[#111111] bg-[#111111] text-[#F7F5F0]"
                    : "border-[#B8B2A6] bg-white text-[#111111] hover:border-[#111111]"
                )}
              >
                {j.titulo}
              </button>
            )
          })}
        </div>
      </section>

      {/* BARRA DE BUSCA + BOTÃO MOBILE DE FILTROS */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="explorar-busca-input" className="sr-only">
            Filtrar catálogo por texto
          </label>
          <input
            id="explorar-busca-input"
            type="search"
            value={filtro.busca ?? ""}
            onChange={(e) =>
              updateFilter({ busca: e.target.value || undefined })
            }
            placeholder="Filtrar por modelo, marca, atributo (ex.: 5000 Pa, OIS, ABNT2, 5L)..."
            className="min-h-[44px] w-full border border-[#111111] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#6B6861] focus:outline-none focus:ring-2 focus:ring-[#A63429]"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          aria-expanded={mobileFiltersOpen}
          className="font-mono-tech inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#111111] bg-white px-4 text-xs font-medium uppercase tracking-[0.08em] text-[#111111] lg:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span>
            Filtros {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </span>
        </button>
      </div>

      {/* DRAWER DE FILTROS NO MOBILE (< lg) */}
      {mobileFiltersOpen && (
        <div className="mt-4 border border-[#111111] bg-white p-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-[#111111] pb-2">
            <span className="rubric text-[#111111]">Filtros contextuais</span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Fechar filtros"
              className="inline-flex size-9 items-center justify-center border border-[#D6D1C7]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {filterSidebarContent}
        </div>
      )}

      {/* PAINEL DE COMPARAÇÃO INTELIGENTE CONTEXTUAL (2–4 PRODUTOS MARCADOS) */}
      {compareIds.length > 0 && (
        <section
          aria-label="Comparação contextual selecionada"
          className="mt-6 border-t-2 border-[#A63429] border-x border-b border-[#D6D1C7] bg-white p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rubric text-[#A63429]">
                Comparador inteligente ({compareIds.length}/4)
              </span>
              <p className="mt-0.5 text-xs text-[#52504B]">
                {compareIds.length < 2
                  ? "Marque mais 1 modelo do mesmo tipo para gerar a matriz contextual."
                  : comparacao?.compativel
                    ? `Comparando ${comparacao.itens.length} ${comparacao.tipoProduto.nomePlural.toLowerCase()} pelos atributos oficiais da categoria.`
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
                    "font-mono-tech inline-flex min-h-[38px] items-center gap-2 border px-3 text-[11px] uppercase tracking-[0.08em]",
                    onlyDifferences
                      ? "border-[#111111] bg-[#111111] text-[#F7F5F0]"
                      : "border-[#B8B2A6] bg-white text-[#111111]"
                  )}
                >
                  Somente diferenças
                </button>
              )}
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="font-mono-tech inline-flex min-h-[38px] items-center border border-[#D6D1C7] px-3 text-[11px] uppercase tracking-[0.08em] text-[#52504B] hover:border-[#111111] hover:text-[#111111]"
              >
                Limpar seleção
              </button>
            </div>
          </div>

          {comparacao && !comparacao.compativel && (
            <div
              role="alert"
              className="mt-4 border-l-2 border-[#A63429] bg-[#F7EBE9] px-4 py-3 text-xs leading-relaxed text-[#7F231A]"
            >
              <strong>Tipos incompatíveis selecionados:</strong>{" "}
              {comparacao.tiposEncontrados.join(" × ")}. {comparacao.motivo}
            </div>
          )}

          {comparacao?.compativel && (
            <div className="mt-4 overflow-x-auto border-t border-[#111111]">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#111111] bg-[#F7F5F0]">
                    <th className="sticky left-0 z-10 w-[165px] bg-[#F7F5F0] px-3 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                      Atributo
                    </th>
                    {comparacao.itens.map((entry) => (
                      <th
                        key={entry.produto.id}
                        className="border-l border-[#D6D1C7] px-3 py-2.5 font-editorial text-sm font-medium text-[#111111]"
                      >
                        {entry.produto.nome}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDEAE2]">
                  {comparacao.linhas
                    .filter((l) => (!onlyDifferences ? true : l.differs))
                    .map((linha) => (
                      <tr key={linha.codigo}>
                        <th className="sticky left-0 z-10 bg-white px-3 py-2.5 font-semibold text-[#111111]">
                          {linha.rotulo}
                        </th>
                        {linha.valores.map((val, idx) => {
                          const scale = linha.scales[idx]
                          return (
                            <td
                              key={`${linha.codigo}-${idx}`}
                              className="border-l border-[#EDEAE2] px-3 py-2.5 text-[#222220]"
                            >
                              <div className="tabular-nums font-medium">
                                {val}
                              </div>
                              {scale && (
                                <div
                                  aria-hidden="true"
                                  className="mt-1 h-[3px] w-full max-w-[110px] bg-[#EDEAE2]"
                                >
                                  <div
                                    className={cn(
                                      "h-full",
                                      scale.percent === 100
                                        ? "bg-[#A63429]"
                                        : "bg-[#111111]"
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

      {/* GRADE PRINCIPAL: SIDEBAR CONTEXTUAL + LISTA EDITORIAL */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[268px_1fr]">
        <aside
          aria-label="Filtros do catálogo"
          className="hidden border-t-2 border-[#111111] bg-white p-5 lg:block lg:self-start"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#111111] pb-2">
            <span className="rubric font-semibold text-[#111111]">
              Filtros dinâmicos
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#A63429] hover:underline"
              >
                Resetar
              </button>
            )}
          </div>
          {filterSidebarContent}
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111] pb-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#111111] tabular-nums">
              {resultado.total} produto{resultado.total === 1 ? "" : "s"}{" "}
              encontrado{resultado.total === 1 ? "" : "s"}
              {resultado.facetas.tipoProdutoAtivo
                ? ` · ${resultado.facetas.tipoProdutoAtivo.nomePlural}`
                : ""}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[#52504B]">
              <ArrowRightLeft className="size-3 text-[#A63429]" aria-hidden="true" />
              Marque 2–4 modelos iguais para comparar
            </span>
          </div>

          {resultado.itens.length === 0 ? (
            <div className="mt-6 border border-[#D6D1C7] bg-white p-8 text-center">
              <h2 className="font-editorial text-2xl font-medium text-[#111111]">
                Nenhum produto combina com todos os filtros selecionados
              </h2>
              <p className="mt-2 text-sm text-[#52504B]">
                Remova um dos filtros ou redefina a seleção para explorar o
                acervo completo.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="font-mono-tech mt-4 inline-flex min-h-[44px] items-center border border-[#111111] bg-[#111111] px-4 text-xs uppercase tracking-[0.08em] text-[#F7F5F0] hover:bg-[#A63429] hover:border-[#A63429]"
              >
                Ver todos os produtos
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#D6D1C7] border-b border-[#D6D1C7]">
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
                      "py-6 transition-colors",
                      isSelected ? "bg-[#F7EBE9]/40 px-4" : ""
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-mono-tech flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] uppercase tracking-[0.08em]">
                          <span className="font-semibold text-[#A63429]">
                            {tipoProduto.nome} · {nivelContextual.rotulo}
                          </span>
                          <span aria-hidden="true" className="text-[#B8B2A6]">
                            /
                          </span>
                          <span className="text-[#52504B]">
                            {departamento.nome}
                          </span>
                          <span aria-hidden="true" className="text-[#B8B2A6]">
                            /
                          </span>
                          <span className="text-[#52504B]">{produto.marca}</span>
                        </div>

                        <h2 className="font-editorial mt-1.5 text-2xl font-medium leading-snug text-[#111111]">
                          {produto.nome}
                        </h2>
                      </div>

                      <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#D6D1C7] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111]">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleCompare(produto.id)}
                          aria-label={`Comparar ${produto.nome}`}
                          className="size-4 accent-[#111111]"
                        />
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.06em]">
                          {isSelected ? "Selecionado" : "Comparar"}
                        </span>
                      </label>
                    </div>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#3A3936]">
                      {produto.resumo}
                    </p>

                    {/* Classificação Multidimensional verificável */}
                    <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#EDEAE2] bg-white/80 px-3.5 py-2.5 text-xs sm:grid-cols-4">
                      <div>
                        <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[#52504B]">
                          Patamar
                        </dt>
                        <dd className="font-medium text-[#111111]">
                          {FAIXA_MERCADO_LABELS[classificacao.faixaMercado]}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[#52504B]">
                          Nível técnico
                        </dt>
                        <dd className="font-medium text-[#111111]">
                          {NIVEL_TECNICO_LABELS[classificacao.nivelTecnico]}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[#52504B]">
                          Posicionamento
                        </dt>
                        <dd className="font-medium text-[#111111]">
                          {POSICIONAMENTO_LABELS[classificacao.posicionamento]}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[#52504B]">
                          Destaques oficiais
                        </dt>
                        <dd className="font-mono-tech text-[11px] font-medium text-[#111111]">
                          {produto.destaquesCurtos.join(" · ")}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-2.5 text-xs text-[#52504B]">
                      <strong className="font-semibold text-[#111111]">
                        Critério verificável:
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

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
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
                          className="font-mono-tech inline-flex min-h-[38px] items-center gap-1 text-[11px] uppercase tracking-[0.06em] text-[#111111] underline underline-offset-4 hover:text-[#A63429]"
                        >
                          Ver no ranking
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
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
