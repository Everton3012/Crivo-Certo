import { categorias } from "@/data/categorias"
import { classificacoesProdutos } from "@/data/classificacao-produtos"
import { getLoja, lojas } from "@/data/lojas"
import { produtos } from "@/data/produtos"
import {
  departamentos,
  FAIXA_MERCADO_LABELS,
  INTENSIDADE_USO_LABELS,
  jornadasNecessidade,
  NIVEL_TECNICO_LABELS,
  POSICIONAMENTO_LABELS,
  RESERVED_DISCOVERY_PREFIXES,
  subcategorias,
  tiposProduto,
} from "@/data/taxonomia"
import {
  getRankingPrincipalDoProduto,
  getRankingsPublicados,
} from "@/lib/catalogo"
import {
  columnHasDifferences,
  computeColumnScales,
  type ColumnScaleEntry,
} from "@/lib/rankings/spec-scales"
import type { LojaId, ProdutoCatalogo, Ranking } from "@/lib/validators/catalogo"
import {
  ClassificacaoProdutoSchema,
  DepartamentoSchema,
  JornadaNecessidadeSchema,
  SubcategoriaSchema,
  TipoProdutoSchema,
  type ClassificacaoProduto,
  type DefinicaoAtributo,
  type Departamento,
  type FaixaMercado,
  type IntensidadeUso,
  type JornadaNecessidade,
  type NivelContextual,
  type NivelTecnico,
  type PosicionamentoProduto,
  type Subcategoria,
  type TipoProduto,
} from "@/lib/validators/taxonomia"

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

// =============================================================================
// CONSULTAS DE TAXONOMIA
// =============================================================================

export function getTodosDepartamentos(): Departamento[] {
  return [...departamentos].sort((a, b) => a.ordem - b.ordem)
}

export function getDepartamentosAtivos(): Departamento[] {
  return getTodosDepartamentos().filter((d) => d.status === "ativo")
}

export function getDepartamentosEmExpansao(): Departamento[] {
  return getTodosDepartamentos().filter((d) => d.status === "em_expansao")
}

export function getDepartamentoAtivoBySlug(
  slug: string
): Departamento | undefined {
  return getDepartamentosAtivos().find((d) => d.slug === slug)
}

export function getDepartamentoBySlug(slug: string): Departamento | undefined {
  return departamentos.find((d) => d.slug === slug)
}

export function getTodasSubcategorias(): Subcategoria[] {
  return subcategorias
}

export function getTodosTiposProduto(): TipoProduto[] {
  return tiposProduto
}

export function getTiposProdutoAtivos(): TipoProduto[] {
  return tiposProduto.filter((t) => t.status === "ativo")
}

export function getTipoProdutoBySlug(slug: string): TipoProduto | undefined {
  return tiposProduto.find((t) => t.slug === slug)
}

export function getTiposProdutoPorDepartamento(
  departamentoSlug: string
): TipoProduto[] {
  return tiposProduto.filter((t) => t.departamentoSlug === departamentoSlug)
}

export function getTodasJornadasNecessidade(): JornadaNecessidade[] {
  return jornadasNecessidade
}

export function getJornadasNecessidadeAtivas(): JornadaNecessidade[] {
  return jornadasNecessidade.filter((j) => j.status === "ativo")
}

const classificacoesMap = new Map<string, ClassificacaoProduto>(
  classificacoesProdutos.map((c) => [c.produtoId, c])
)

export function getClassificacaoDoProduto(
  produtoId: string
): ClassificacaoProduto | undefined {
  return classificacoesMap.get(produtoId)
}

// =============================================================================
// PRODUTO ENRIQUECIDO COM TAXONOMIA & CLASSIFICAÇÃO MULTIDIMENSIONAL
// =============================================================================

export type ProdutoEnriquecido = {
  produto: ProdutoCatalogo
  classificacao: ClassificacaoProduto
  departamento: Departamento
  tipoProduto: TipoProduto
  nivelContextual: NivelContextual
  rankingPrincipal?: Ranking
}

export function getProdutosEnriquecidos(): ProdutoEnriquecido[] {
  const resultado: ProdutoEnriquecido[] = []
  for (const produto of produtos) {
    const classificacao = classificacoesMap.get(produto.id)
    if (!classificacao) continue
    const departamento = getDepartamentoBySlug(classificacao.departamentoSlug)
    const tipoProduto = getTipoProdutoBySlug(classificacao.tipoProdutoSlug)
    if (!departamento || !tipoProduto) continue
    const nivelContextual = tipoProduto.escalaNiveis.find(
      (n) => n.slug === classificacao.nivelContextualSlug
    )
    if (!nivelContextual) continue

    resultado.push({
      produto,
      classificacao,
      departamento,
      tipoProduto,
      nivelContextual,
      rankingPrincipal: getRankingPrincipalDoProduto(produto.id),
    })
  }
  return resultado
}

// =============================================================================
// MOTOR DE FILTROS DINÂMICOS E FACETAS CONTEXTUAIS (ZERO FILTROS VAZIOS)
// =============================================================================

export type FiltroCatalogo = {
  busca?: string
  departamento?: string
  categoria?: string
  tipoProduto?: string
  nivelContextual?: string
  faixaMercado?: FaixaMercado
  nivelTecnico?: NivelTecnico
  intensidadeUso?: IntensidadeUso
  posicionamento?: PosicionamentoProduto
  perfilUso?: string
  finalidade?: string
  marca?: string
  loja?: LojaId
  atributos?: Record<string, string>
  pagina?: number
  limite?: number
}

export type OpcaoFaceta = {
  valor: string
  rotulo: string
  contagem: number
}

export type FacetaAtributoDinamico = {
  codigo: string
  rotulo: string
  unidade?: string
  tipo: DefinicaoAtributo["tipo"]
  opcoes: OpcaoFaceta[]
}

export type FacetasDisponiveis = {
  departamentos: OpcaoFaceta[]
  categorias: OpcaoFaceta[]
  tiposProduto: OpcaoFaceta[]
  niveisContextuais: OpcaoFaceta[]
  faixasMercado: OpcaoFaceta[]
  niveisTecnicos: OpcaoFaceta[]
  intensidadesUso: OpcaoFaceta[]
  posicionamentos: OpcaoFaceta[]
  finalidades: OpcaoFaceta[]
  marcas: OpcaoFaceta[]
  lojas: OpcaoFaceta[]
  atributosDinamicos: FacetaAtributoDinamico[]
  tipoProdutoAtivo?: TipoProduto
}

export type ResultadoFiltroCatalogo = {
  total: number
  pagina: number
  totalPaginas: number
  itens: ProdutoEnriquecido[]
  facetas: FacetasDisponiveis
}

const FINALIDADE_LABELS: Record<string, string> = {
  "cozinha-pratica": "Cozinha prática",
  "espaco-compacto": "Apartamento / espaço compacto",
  "uso-diario-5g": "Uso diário com 5G",
  "produtividade-estudos": "Estudos e home office",
  "foco-silencio": "Foco e silêncio",
  "limpeza-automatizada": "Limpeza automatizada",
  "precisao-competitiva": "Precisão competitiva / FPS",
  "sono-conforto": "Sono e conforto diário",
  "seguranca-residencial": "Segurança residencial",
  "ergonomia-home-office": "Ergonomia no home office",
  "cuidados-pessoais": "Cuidados pessoais",
  "saude-domestica": "Monitoramento e saúde em casa",
  "moda-conforto-treino": "Conforto e treino diário",
  "corrida-iniciante": "Corrida e esportes",
  "mobilidade-pedal": "Pedal urbano e trilha leve",
  "manutencao-automotiva": "Manutenção e segurança no carro",
  "oficina-domestica": "Oficina doméstica e reparos",
  "bem-estar-pet": "Higiene e bem-estar pet",
  "seguranca-infantil": "Segurança infantil no carro",
  "viagem-bordo": "Viagens de bordo (ANAC)",
  "criacao-hobbies": "Criação de conteúdo e música",
  "consumo-sustentavel": "Consumo sustentável e café",
  "comercio-presentes": "Escritório, comércio e presentes",
  "entretenimento-casa": "Entretenimento, TV e áudio",
  "audio-foco": "Áudio portátil e foco",
  "comunicacao-mobilidade": "Smartwatches e mobilidade",
  "home-office-ergonomico": "Ergonomia no home office",
  "conforto-sono": "Sono e conforto diário",
  "moda-funcional": "Moda casual e funcional",
  "seguranca-veicular": "Manutenção e segurança no carro",
  "cuidados-pets": "Higiene e bem-estar pet",
  "hobbies-criativos": "Criação de conteúdo e música",
  "cafe-sustentavel": "Consumo sustentável e café",
  "produtividade-comercial": "Escritório, comércio e presentes",
}

function formatarValorAtributo(
  valor: string | number | boolean,
  def?: DefinicaoAtributo
): string {
  if (typeof valor === "boolean") {
    return valor ? "Sim" : "Não"
  }
  if (typeof valor === "number" && def?.unidade) {
    return `${String(valor).replace(".", ",")} ${def.unidade}`
  }
  return String(valor)
}

function correspondeAtributo(
  valorProduto: string | number | boolean | undefined,
  valorFiltro: string
): boolean {
  if (valorProduto === undefined) return false
  if (typeof valorProduto === "boolean") {
    return String(valorProduto) === valorFiltro
  }
  return String(valorProduto) === valorFiltro
}

function aplicaFiltroBase(
  itens: ProdutoEnriquecido[],
  filtro: FiltroCatalogo,
  ignorarCampo?: keyof FiltroCatalogo | `attr:${string}`
): ProdutoEnriquecido[] {
  const tokens = filtro.busca
    ? normalizar(filtro.busca).split(/\s+/).filter(Boolean)
    : []

  return itens.filter((entry) => {
    const { produto, classificacao, departamento, tipoProduto, nivelContextual } =
      entry

    if (tokens.length > 0 && ignorarCampo !== "busca") {
      const alvo = normalizar(
        `${produto.nome} ${produto.marca} ${produto.modelo} ${produto.resumo} ${departamento.nome} ${tipoProduto.nome} ${nivelContextual.rotulo} ${classificacao.perfisUso.join(" ")} ${classificacao.finalidades.join(" ")} ${produto.especificacoes.map((e) => `${e.chave} ${e.valor}`).join(" ")}`
      )
      if (!tokens.every((t) => alvo.includes(t))) return false
    }

    if (
      filtro.departamento &&
      ignorarCampo !== "departamento" &&
      classificacao.departamentoSlug !== filtro.departamento
    ) {
      return false
    }

    if (
      filtro.categoria &&
      ignorarCampo !== "categoria" &&
      classificacao.categoriaSlug !== filtro.categoria
    ) {
      return false
    }

    if (
      filtro.tipoProduto &&
      ignorarCampo !== "tipoProduto" &&
      classificacao.tipoProdutoSlug !== filtro.tipoProduto
    ) {
      return false
    }

    if (
      filtro.nivelContextual &&
      ignorarCampo !== "nivelContextual" &&
      classificacao.nivelContextualSlug !== filtro.nivelContextual
    ) {
      return false
    }

    if (
      filtro.faixaMercado &&
      ignorarCampo !== "faixaMercado" &&
      classificacao.faixaMercado !== filtro.faixaMercado
    ) {
      return false
    }

    if (
      filtro.nivelTecnico &&
      ignorarCampo !== "nivelTecnico" &&
      classificacao.nivelTecnico !== filtro.nivelTecnico
    ) {
      return false
    }

    if (
      filtro.intensidadeUso &&
      ignorarCampo !== "intensidadeUso" &&
      classificacao.intensidadeUso !== filtro.intensidadeUso
    ) {
      return false
    }

    if (
      filtro.posicionamento &&
      ignorarCampo !== "posicionamento" &&
      classificacao.posicionamento !== filtro.posicionamento
    ) {
      return false
    }

    if (
      filtro.perfilUso &&
      ignorarCampo !== "perfilUso" &&
      !classificacao.perfisUso.includes(filtro.perfilUso)
    ) {
      return false
    }

    if (
      filtro.finalidade &&
      ignorarCampo !== "finalidade" &&
      !classificacao.finalidades.includes(filtro.finalidade)
    ) {
      return false
    }

    if (
      filtro.marca &&
      ignorarCampo !== "marca" &&
      normalizar(produto.marca) !== normalizar(filtro.marca)
    ) {
      return false
    }

    if (
      filtro.loja &&
      ignorarCampo !== "loja" &&
      !produto.ofertas.some(
        (o) =>
          o.lojaId === filtro.loja &&
          o.statusLink !== "inativo" &&
          getLoja(o.lojaId).ativo
      )
    ) {
      return false
    }

    if (filtro.atributos) {
      for (const [codigo, valFiltro] of Object.entries(filtro.atributos)) {
        if (!valFiltro) continue
        if (ignorarCampo === `attr:${codigo}`) continue
        const valProd = classificacao.atributosEstruturados[codigo]
        if (!correspondeAtributo(valProd, valFiltro)) return false
      }
    }

    return true
  })
}

function contarOpcoes(
  entries: ProdutoEnriquecido[],
  extrator: (e: ProdutoEnriquecido) => Array<{ valor: string; rotulo: string }>
): OpcaoFaceta[] {
  const mapa = new Map<string, { rotulo: string; contagem: number }>()
  for (const e of entries) {
    for (const item of extrator(e)) {
      const atual = mapa.get(item.valor)
      if (atual) {
        atual.contagem += 1
      } else {
        mapa.set(item.valor, { rotulo: item.rotulo, contagem: 1 })
      }
    }
  }
  return Array.from(mapa.entries())
    .map(([valor, meta]) => ({
      valor,
      rotulo: meta.rotulo,
      contagem: meta.contagem,
    }))
    .filter((o) => o.contagem > 0)
    .sort((a, b) => b.contagem - a.contagem || a.rotulo.localeCompare(b.rotulo, "pt-BR"))
}

export function construirFacetasDisponiveis(
  todos: ProdutoEnriquecido[],
  filtro: FiltroCatalogo
): FacetasDisponiveis {
  const paraDept = aplicaFiltroBase(todos, filtro, "departamento")
  const paraCat = aplicaFiltroBase(todos, filtro, "categoria")
  const paraTipo = aplicaFiltroBase(todos, filtro, "tipoProduto")
  const paraNivelCtx = aplicaFiltroBase(todos, filtro, "nivelContextual")
  const paraFaixa = aplicaFiltroBase(todos, filtro, "faixaMercado")
  const paraNivelTec = aplicaFiltroBase(todos, filtro, "nivelTecnico")
  const paraIntensidade = aplicaFiltroBase(todos, filtro, "intensidadeUso")
  const paraPosic = aplicaFiltroBase(todos, filtro, "posicionamento")
  const paraFin = aplicaFiltroBase(todos, filtro, "finalidade")
  const paraMarca = aplicaFiltroBase(todos, filtro, "marca")
  const paraLoja = aplicaFiltroBase(todos, filtro, "loja")

  const filtrados = aplicaFiltroBase(todos, filtro)
  const tiposPresentes = new Set(
    filtrados.map((e) => e.tipoProduto.slug)
  )
  const tipoProdutoAtivo = filtro.tipoProduto
    ? getTipoProdutoBySlug(filtro.tipoProduto)
    : tiposPresentes.size === 1
      ? getTipoProdutoBySlug(Array.from(tiposPresentes)[0])
      : undefined

  // Atributos dinâmicos contextuais: só aparecem quando há 1 tipo de produto ativo
  // e nunca geram filtros vazios ou com opção única inútil.
  const atributosDinamicos: FacetaAtributoDinamico[] = []
  if (tipoProdutoAtivo) {
    const defsFiltraveis = tipoProdutoAtivo.atributosDefinidos
      .filter((a) => a.filtravel)
      .sort((a, b) => a.ordemComparacao - b.ordemComparacao)

    for (const def of defsFiltraveis) {
      const baseAttr = aplicaFiltroBase(todos, filtro, `attr:${def.codigo}`)
      const opcoes = contarOpcoes(baseAttr, (entry) => {
        const val = entry.classificacao.atributosEstruturados[def.codigo]
        if (val === undefined) return []
        return [
          {
            valor: String(val),
            rotulo: formatarValorAtributo(val, def),
          },
        ]
      })
      if (opcoes.length >= 2 || Boolean(filtro.atributos?.[def.codigo])) {
        atributosDinamicos.push({
          codigo: def.codigo,
          rotulo: def.rotulo,
          unidade: def.unidade,
          tipo: def.tipo,
          opcoes,
        })
      }
    }
  }

  const catNomeMap = new Map(categorias.map((c) => [c.slug, c.nome]))
  const lojasAtivas = new Map(
    lojas.filter((l) => l.ativo).map((l) => [l.id, l.nomeCurto])
  )

  return {
    departamentos: contarOpcoes(paraDept, (e) => [
      { valor: e.departamento.slug, rotulo: e.departamento.nome },
    ]),
    categorias: contarOpcoes(paraCat, (e) => [
      {
        valor: e.classificacao.categoriaSlug,
        rotulo:
          catNomeMap.get(e.classificacao.categoriaSlug) ??
          e.classificacao.categoriaSlug,
      },
    ]),
    tiposProduto: contarOpcoes(paraTipo, (e) => [
      { valor: e.tipoProduto.slug, rotulo: e.tipoProduto.nomePlural },
    ]),
    niveisContextuais: tipoProdutoAtivo
      ? contarOpcoes(paraNivelCtx, (e) =>
          e.tipoProduto.slug === tipoProdutoAtivo.slug
            ? [
                {
                  valor: e.nivelContextual.slug,
                  rotulo: e.nivelContextual.rotulo,
                },
              ]
            : []
        )
      : [],
    faixasMercado: contarOpcoes(paraFaixa, (e) => [
      {
        valor: e.classificacao.faixaMercado,
        rotulo: FAIXA_MERCADO_LABELS[e.classificacao.faixaMercado],
      },
    ]),
    niveisTecnicos: contarOpcoes(paraNivelTec, (e) => [
      {
        valor: e.classificacao.nivelTecnico,
        rotulo: NIVEL_TECNICO_LABELS[e.classificacao.nivelTecnico],
      },
    ]),
    intensidadesUso: contarOpcoes(paraIntensidade, (e) => [
      {
        valor: e.classificacao.intensidadeUso,
        rotulo: INTENSIDADE_USO_LABELS[e.classificacao.intensidadeUso],
      },
    ]),
    posicionamentos: contarOpcoes(paraPosic, (e) => [
      {
        valor: e.classificacao.posicionamento,
        rotulo: POSICIONAMENTO_LABELS[e.classificacao.posicionamento],
      },
    ]),
    finalidades: contarOpcoes(paraFin, (e) =>
      e.classificacao.finalidades.map((f) => ({
        valor: f,
        rotulo: FINALIDADE_LABELS[f] ?? f,
      }))
    ),
    marcas: contarOpcoes(paraMarca, (e) => [
      { valor: e.produto.marca, rotulo: e.produto.marca },
    ]),
    lojas: contarOpcoes(paraLoja, (e) =>
      e.produto.ofertas
        .filter((o) => o.statusLink !== "inativo" && lojasAtivas.has(o.lojaId))
        .map((o) => ({
          valor: o.lojaId,
          rotulo: lojasAtivas.get(o.lojaId) ?? o.lojaId,
        }))
    ),
    atributosDinamicos,
    tipoProdutoAtivo,
  }
}

export function filtrarCatalogo(
  filtro: FiltroCatalogo = {},
  base?: ProdutoEnriquecido[]
): ResultadoFiltroCatalogo {
  const todos = base ?? getProdutosEnriquecidos()
  const filtrados = aplicaFiltroBase(todos, filtro)
  const facetas = construirFacetasDisponiveis(todos, filtro)

  const limite = Math.max(1, Math.min(100, filtro.limite ?? 48))
  const total = filtrados.length
  const totalPaginas = Math.max(1, Math.ceil(total / limite))
  const pagina = Math.max(1, Math.min(totalPaginas, filtro.pagina ?? 1))
  const inicio = (pagina - 1) * limite

  return {
    total,
    pagina,
    totalPaginas,
    itens: filtrados.slice(inicio, inicio + limite),
    facetas,
  }
}

// =============================================================================
// COMPARAÇÃO INTELIGENTE CONTEXTUAL (RECUSA COMPARAR CATEGORIAS INCOMPATÍVEIS)
// =============================================================================

export type LinhaComparacaoContextual = {
  codigo: string
  rotulo: string
  valores: string[]
  differs: boolean
  scales: Array<ColumnScaleEntry | null>
}

export type ResultadoComparacaoContextual =
  | {
      compativel: true
      tipoProduto: TipoProduto
      itens: ProdutoEnriquecido[]
      linhas: LinhaComparacaoContextual[]
    }
  | {
      compativel: false
      motivo: string
      tiposEncontrados: string[]
    }

export function compararProdutosContextualmente(
  produtoIds: string[],
  base?: ProdutoEnriquecido[]
): ResultadoComparacaoContextual {
  const todos = base ?? getProdutosEnriquecidos()
  const porId = new Map(todos.map((e) => [e.produto.id, e]))
  const selecionados = produtoIds
    .map((id) => porId.get(id))
    .filter((e): e is ProdutoEnriquecido => e !== undefined)

  if (selecionados.length < 2) {
    return {
      compativel: false,
      motivo: "Selecione ao menos 2 produtos do mesmo tipo para comparar.",
      tiposEncontrados: selecionados.map((s) => s.tipoProduto.nome),
    }
  }

  const tiposUnicos = Array.from(
    new Set(selecionados.map((s) => s.tipoProduto.slug))
  )

  if (tiposUnicos.length > 1) {
    return {
      compativel: false,
      motivo:
        "Não comparamos atributos técnicos entre tipos de produto incompatíveis. Selecione apenas modelos do mesmo tipo (ex.: apenas Air Fryers ou apenas Smartphones).",
      tiposEncontrados: Array.from(
        new Set(selecionados.map((s) => s.tipoProduto.nome))
      ),
    }
  }

  const tipoProduto = selecionados[0].tipoProduto
  const atributosComparaveis = [...tipoProduto.atributosDefinidos]
    .filter((a) => a.comparavel)
    .sort((a, b) => a.ordemComparacao - b.ordemComparacao)

  const linhas: LinhaComparacaoContextual[] = [
    {
      codigo: "_nivel_contextual",
      rotulo: `Nível em ${tipoProduto.nomePlural}`,
      valores: selecionados.map((s) => s.nivelContextual.rotulo),
      differs: columnHasDifferences(
        selecionados.map((s) => s.nivelContextual.rotulo)
      ),
      scales: selecionados.map(() => null),
    },
    {
      codigo: "_faixa_mercado",
      rotulo: "Patamar de mercado",
      valores: selecionados.map(
        (s) => FAIXA_MERCADO_LABELS[s.classificacao.faixaMercado]
      ),
      differs: columnHasDifferences(
        selecionados.map((s) => s.classificacao.faixaMercado)
      ),
      scales: selecionados.map(() => null),
    },
    {
      codigo: "_intensidade_uso",
      rotulo: "Intensidade de uso",
      valores: selecionados.map(
        (s) => INTENSIDADE_USO_LABELS[s.classificacao.intensidadeUso]
      ),
      differs: columnHasDifferences(
        selecionados.map((s) => s.classificacao.intensidadeUso)
      ),
      scales: selecionados.map(() => null),
    },
    {
      codigo: "_posicionamento",
      rotulo: "Posicionamento",
      valores: selecionados.map(
        (s) => POSICIONAMENTO_LABELS[s.classificacao.posicionamento]
      ),
      differs: columnHasDifferences(
        selecionados.map((s) => s.classificacao.posicionamento)
      ),
      scales: selecionados.map(() => null),
    },
  ]

  for (const def of atributosComparaveis) {
    const valores = selecionados.map((s) => {
      const bruto = s.classificacao.atributosEstruturados[def.codigo]
      return bruto === undefined ? "Não declarado" : formatarValorAtributo(bruto, def)
    })
    linhas.push({
      codigo: def.codigo,
      rotulo: def.rotulo,
      valores,
      differs: columnHasDifferences(valores),
      scales: def.tipo === "numero" ? computeColumnScales(valores) : selecionados.map(() => null),
    })
  }

  return {
    compativel: true,
    tipoProduto,
    itens: selecionados,
    linhas,
  }
}

// =============================================================================
// GERADOR SEGURO DE BLUEPRINT DE EXPANSÃO (PARA /admin — ZERO ESCRITA EM DISCO)
// =============================================================================

export type BlueprintTipoProdutoInput = {
  slug: string
  nome: string
  nomePlural: string
  departamentoSlug: string
  descricao: string
  niveisTexto: string
  atributosTexto: string
}

export type BlueprintTipoProdutoResult = {
  valido: boolean
  erros: string[]
  checklistExpansao: Array<{ etapa: string; concluido: boolean }>
  snippetTs?: string
}

export function gerarBlueprintTipoProduto(
  input: BlueprintTipoProdutoInput
): BlueprintTipoProdutoResult {
  const erros: string[] = []
  const slug = input.slug.trim().toLowerCase()

  if (!/^[a-z0-9-]+$/.test(slug)) {
    erros.push("Slug deve conter apenas letras minúsculas, números e hífens.")
  }
  if (getTipoProdutoBySlug(slug)) {
    erros.push(`Já existe um TipoProduto com o slug "${slug}".`)
  }
  if (!getDepartamentoBySlug(input.departamentoSlug)) {
    erros.push(`Departamento inexistente: "${input.departamentoSlug}".`)
  }

  const niveisLinhas = input.niveisTexto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (niveisLinhas.length < 2) {
    erros.push("Informe ao menos 2 níveis contextuais (um por linha).")
  }

  const atributosLinhas = input.atributosTexto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (atributosLinhas.length < 3) {
    erros.push(
      "Informe ao menos 3 atributos específicos (formato: codigo|Rótulo|tipo|unidade opcional)."
    )
  }

  const escalaNiveis = niveisLinhas.map((rotulo, idx) => ({
    slug: normalizar(rotulo)
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "") || `nivel_${idx + 1}`,
    rotulo,
    descricao: `Nível contextual ${rotulo} para ${input.nomePlural.trim() || "o tipo de produto"}.`,
    ordem: idx + 1,
    criterioVerificavel: `Critério técnico oficial verificável para ${rotulo}.`,
  }))

  const atributosDefinidos = atributosLinhas.map((linha, idx) => {
    const [rawCod, rawRot, rawTipo, rawUnidade] = linha.split("|").map((p) => p.trim())
    const tipoValido =
      rawTipo === "numero" ||
      rawTipo === "enum" ||
      rawTipo === "booleano" ||
      rawTipo === "texto"
        ? rawTipo
        : "texto"
    const codigo =
      normalizar(rawCod || `atributo_${idx + 1}`)
        .replace(/[^a-z0-9_]+/g, "_")
        .replace(/^_|_$/g, "") || `atributo_${idx + 1}`

    return {
      codigo,
      rotulo: rawRot || rawCod || `Atributo ${idx + 1}`,
      tipo: tipoValido as DefinicaoAtributo["tipo"],
      ...(rawUnidade ? { unidade: rawUnidade } : {}),
      filtravel: tipoValido !== "texto",
      comparavel: true,
      ordemComparacao: idx + 1,
    }
  })

  const candidato: TipoProduto = {
    slug,
    nome: input.nome.trim(),
    nomePlural: input.nomePlural.trim(),
    departamentoSlug: input.departamentoSlug,
    descricao: input.descricao.trim(),
    status: "em_expansao",
    escalaNiveis,
    atributosDefinidos,
    criteriosComparacao: [
      `Especificações oficiais principais de ${input.nomePlural.trim() || slug}`,
      "Adequação por perfil de uso e durabilidade declarada",
    ],
  }

  const parsed = TipoProdutoSchema.safeParse(candidato)
  if (!parsed.success) {
    erros.push(...parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`))
  }

  const valido = erros.length === 0
  return {
    valido,
    erros,
    checklistExpansao: [
      { etapa: "1. Departamento associado", concluido: Boolean(getDepartamentoBySlug(input.departamentoSlug)) },
      { etapa: "2. Atributos específicos definidos (≥ 3)", concluido: atributosDefinidos.length >= 3 },
      { etapa: "3. Escala contextual de níveis (≥ 2)", concluido: escalaNiveis.length >= 2 },
      { etapa: "4. Nasce em status 'em_expansao' (zero páginas vazias)", concluido: true },
      { etapa: "5. Próximo passo: cadastrar produtos reais + links afiliados + revisão SEO", concluido: false },
    ],
    snippetTs: valido ? JSON.stringify(parsed.data, null, 2) : undefined,
  }
}

// =============================================================================
// AUDITORIA COMPLETA DE INTEGRIDADE DA TAXONOMIA UNIVERSAL
// =============================================================================

export function validarIntegridadeTaxonomia(): {
  valido: boolean
  erros: string[]
} {
  const erros: string[] = []
  const catSlugs = new Set(categorias.map((c) => c.slug))
  const prodIds = new Set(produtos.map((p) => p.id))
  const rankingSlugs = new Set(getRankingsPublicados().map((r) => r.slug))

  for (const prefixo of RESERVED_DISCOVERY_PREFIXES) {
    if (catSlugs.has(prefixo)) {
      erros.push(
        `Colisão de rota na raiz: categoria "${prefixo}" colide com rota de descoberta.`
      )
    }
  }

  const deptSlugs = new Set<string>()
  for (const dept of departamentos) {
    const res = DepartamentoSchema.safeParse(dept)
    if (!res.success) {
      erros.push(`Departamento inválido (${dept.slug}): ${res.error.message}`)
    }
    if (deptSlugs.has(dept.slug)) {
      erros.push(`Departamento duplicado: ${dept.slug}`)
    }
    deptSlugs.add(dept.slug)

    for (const cSlug of dept.categoriasSlugs) {
      if (!catSlugs.has(cSlug)) {
        erros.push(
          `Departamento ${dept.slug} referencia categoria inexistente: ${cSlug}`
        )
      }
    }
    if (dept.status === "ativo" && dept.categoriasSlugs.length === 0) {
      erros.push(`Departamento ativo sem categorias vinculadas: ${dept.slug}`)
    }
  }

  const subSlugs = new Set<string>()
  for (const sub of subcategorias) {
    const res = SubcategoriaSchema.safeParse(sub)
    if (!res.success) {
      erros.push(`Subcategoria inválida (${sub.slug}): ${res.error.message}`)
    }
    if (subSlugs.has(sub.slug)) {
      erros.push(`Subcategoria duplicada: ${sub.slug}`)
    }
    subSlugs.add(sub.slug)
    if (!deptSlugs.has(sub.departamentoSlug)) {
      erros.push(
        `Subcategoria ${sub.slug} referencia departamento inexistente: ${sub.departamentoSlug}`
      )
    }
    if (sub.categoriaSlug && !catSlugs.has(sub.categoriaSlug)) {
      erros.push(
        `Subcategoria ${sub.slug} referencia categoria inexistente: ${sub.categoriaSlug}`
      )
    }
  }

  const tipoMap = new Map<string, TipoProduto>()
  for (const tipo of tiposProduto) {
    const res = TipoProdutoSchema.safeParse(tipo)
    if (!res.success) {
      erros.push(`TipoProduto inválido (${tipo.slug}): ${res.error.message}`)
    }
    if (tipoMap.has(tipo.slug)) {
      erros.push(`TipoProduto duplicado: ${tipo.slug}`)
    }
    tipoMap.set(tipo.slug, tipo)
    if (!deptSlugs.has(tipo.departamentoSlug)) {
      erros.push(
        `TipoProduto ${tipo.slug} referencia departamento inexistente: ${tipo.departamentoSlug}`
      )
    }
    if (tipo.categoriaSlug && !catSlugs.has(tipo.categoriaSlug)) {
      erros.push(
        `TipoProduto ${tipo.slug} referencia categoria inexistente: ${tipo.categoriaSlug}`
      )
    }
    if (tipo.subcategoriaSlug && !subSlugs.has(tipo.subcategoriaSlug)) {
      erros.push(
        `TipoProduto ${tipo.slug} referencia subcategoria inexistente: ${tipo.subcategoriaSlug}`
      )
    }
  }

  const classificados = new Set<string>()
  for (const cls of classificacoesProdutos) {
    const res = ClassificacaoProdutoSchema.safeParse(cls)
    if (!res.success) {
      erros.push(
        `Classificação inválida (${cls.produtoId}): ${res.error.message}`
      )
    }
    if (classificados.has(cls.produtoId)) {
      erros.push(`Classificação duplicada para produto: ${cls.produtoId}`)
    }
    classificados.add(cls.produtoId)

    if (!prodIds.has(cls.produtoId)) {
      erros.push(`Classificação referencia produto inexistente: ${cls.produtoId}`)
    }
    if (!deptSlugs.has(cls.departamentoSlug)) {
      erros.push(
        `Classificação ${cls.produtoId} referencia departamento inexistente: ${cls.departamentoSlug}`
      )
    }
    if (!catSlugs.has(cls.categoriaSlug)) {
      erros.push(
        `Classificação ${cls.produtoId} referencia categoria inexistente: ${cls.categoriaSlug}`
      )
    }
    const tipo = tipoMap.get(cls.tipoProdutoSlug)
    if (!tipo) {
      erros.push(
        `Classificação ${cls.produtoId} referencia TipoProduto inexistente: ${cls.tipoProdutoSlug}`
      )
    } else {
      const nivelExiste = tipo.escalaNiveis.some(
        (n) => n.slug === cls.nivelContextualSlug
      )
      if (!nivelExiste) {
        erros.push(
          `Classificação ${cls.produtoId} usa nível "${cls.nivelContextualSlug}" fora da escala de "${tipo.slug}".`
        )
      }
      const codigosPermitidos = new Set(
        tipo.atributosDefinidos.map((a) => a.codigo)
      )
      for (const codAttr of Object.keys(cls.atributosEstruturados)) {
        if (!codigosPermitidos.has(codAttr)) {
          erros.push(
            `Classificação ${cls.produtoId} usa atributo "${codAttr}" não definido em "${tipo.slug}".`
          )
        }
      }
    }
  }

  for (const prod of produtos) {
    if (!classificados.has(prod.id)) {
      erros.push(
        `Produto sem classificação multidimensional em data/classificacao-produtos.ts: ${prod.id}`
      )
    }
  }

  const jornadaSlugs = new Set<string>()
  for (const jornada of jornadasNecessidade) {
    const res = JornadaNecessidadeSchema.safeParse(jornada)
    if (!res.success) {
      erros.push(`Jornada inválida (${jornada.slug}): ${res.error.message}`)
    }
    if (jornadaSlugs.has(jornada.slug)) {
      erros.push(`Jornada duplicada: ${jornada.slug}`)
    }
    jornadaSlugs.add(jornada.slug)

    for (const dSlug of jornada.departamentosSlugs) {
      if (!deptSlugs.has(dSlug)) {
        erros.push(
          `Jornada ${jornada.slug} referencia departamento inexistente: ${dSlug}`
        )
      }
    }
    for (const tSlug of jornada.tiposProdutoSlugs) {
      if (!tipoMap.has(tSlug)) {
        erros.push(
          `Jornada ${jornada.slug} referencia TipoProduto inexistente: ${tSlug}`
        )
      }
    }
    for (const rSlug of jornada.rankingSlugs) {
      if (!rankingSlugs.has(rSlug)) {
        erros.push(
          `Jornada ${jornada.slug} referencia ranking inexistente ou não publicado: ${rSlug}`
        )
      }
    }
  }

  return { valido: erros.length === 0, erros }
}
