import test from "node:test"
import assert from "node:assert/strict"
import { importarCsvAfiliados } from "../lib/affiliates/csv-importer"
import {
  compararProdutosContextualmente,
  filtrarCatalogo,
  gerarBlueprintTipoProduto,
  getDepartamentoAtivoBySlug,
  getDepartamentosAtivos,
  getDepartamentosEmExpansao,
  getProdutosEnriquecidos,
  getTodosDepartamentos,
  getTodosTiposProduto,
  validarIntegridadeTaxonomia,
} from "../lib/discovery"
import { produtos } from "../data/produtos"
import { comparativos } from "../data/comparativos"
import {
  alternativasProdutos,
  analisesIndividuais,
  comparacoesMultiplas,
  selecoesNecessidade,
  selecoesOrcamento,
} from "../data/experiencias"
import { getGuiasPublicados, getRankingsPublicados } from "../lib/catalogo"
import { TEMAS_EDITORIAIS } from "../lib/editorial-themes"

test("taxonomia universal inteira passa na validação Zod e integridade referencial", () => {
  const res = validarIntegridadeTaxonomia()
  assert.deepEqual(res.erros, [])
  assert.equal(res.valido, true)
})

test("cobre 18 departamentos ativos com no mínimo 3 rankings publicados em cada", () => {
  const todos = getTodosDepartamentos()
  const ativos = getDepartamentosAtivos()
  const expansao = getDepartamentosEmExpansao()
  const pubRanks = getRankingsPublicados()

  assert.equal(todos.length, 18)
  assert.equal(ativos.length, 18)
  assert.equal(expansao.length, 0)
  assert.ok(getDepartamentoAtivoBySlug("automotivo"))
  assert.ok(getDepartamentoAtivoBySlug("casa-decoracao-e-moveis"))
  assert.ok(getDepartamentoAtivoBySlug("tecnologia-e-eletronicos"))
  assert.equal(getDepartamentoAtivoBySlug("slug-inexistente"), undefined)

  for (const dept of ativos) {
    const count = pubRanks.filter((r) =>
      dept.categoriasSlugs.includes(r.categoriaSlug)
    ).length
    assert.ok(
      count >= 3,
      `Departamento "${dept.slug}" tem apenas ${count} rankings (mínimo exigido: 3)`
    )
  }
})

test("todos os 500 produtos possuem classificação multidimensional (incl. intensidadeUso), nível contextual e atributos estruturados", () => {
  const enriquecidos = getProdutosEnriquecidos()
  assert.equal(enriquecidos.length, produtos.length)
  assert.equal(enriquecidos.length, 500)

  for (const item of enriquecidos) {
    assert.ok(item.classificacao.intensidadeUso)
  }

  const cafeteiraEntusiasta = enriquecidos.find(
    (e) => e.produto.id === "oster-primalatte"
  )
  assert.ok(cafeteiraEntusiasta)
  assert.equal(cafeteiraEntusiasta.tipoProduto.slug, "cafeteira")
  assert.equal(cafeteiraEntusiasta.nivelContextual.slug, "entusiasta")
  assert.equal(cafeteiraEntusiasta.classificacao.intensidadeUso, "intensivo")
})

test("filtro por intensidadeUso e facetas funcionam sem opções vazias", () => {
  const geral = filtrarCatalogo({})
  assert.equal(geral.facetas.intensidadesUso.length, 4)
  for (const opt of geral.facetas.intensidadesUso) {
    assert.ok(opt.contagem > 0)
  }

  const intensivo = filtrarCatalogo({ intensidadeUso: "intensivo" })
  assert.ok(intensivo.total >= 5)
  for (const item of intensivo.itens) {
    assert.equal(item.classificacao.intensidadeUso, "intensivo")
  }
})

test("filtros dinâmicos nunca retornam opções vazias e exibem atributos específicos apenas para o tipo ativo", () => {
  const geral = filtrarCatalogo({})
  assert.equal(geral.total, 500)
  assert.equal(geral.facetas.atributosDinamicos.length, 0)
  for (const d of geral.facetas.departamentos) {
    assert.ok(d.contagem > 0)
  }

  const airFryers = filtrarCatalogo({ tipoProduto: "air-fryer" })
  assert.equal(airFryers.total, 15)
  assert.ok(airFryers.facetas.niveisContextuais.length >= 3)
  assert.ok(
    airFryers.facetas.atributosDinamicos.some((a) => a.codigo === "painel")
  )
  assert.equal(
    airFryers.facetas.atributosDinamicos.some((a) => a.codigo === "camera_ois"),
    false
  )

  const oven = filtrarCatalogo({
    tipoProduto: "air-fryer",
    atributos: { formato: "Oven (Forno)" },
  })
  assert.equal(oven.total, 4)

  const robosSlim = filtrarCatalogo({
    tipoProduto: "aspirador-robo",
    atributos: { perfil_slim: "true" },
  })
  assert.equal(robosSlim.total, 1)
  assert.equal(robosSlim.itens[0].produto.id, "electrolux-erb20")
})

test("comparação inteligente contextual compara modelos compatíveis e bloqueia tipos incompatíveis", () => {
  const incompativel = compararProdutosContextualmente([
    "mondial-afn-50-bi",
    "logitech-g305-lightspeed",
  ])
  assert.equal(incompativel.compativel, false)

  const compativel = compararProdutosContextualmente([
    "samsung-galaxy-a55-5g",
    "motorola-moto-g84-5g",
    "xiaomi-redmi-note-13-5g",
  ])
  assert.equal(compativel.compativel, true)
  if (compativel.compativel) {
    assert.equal(compativel.tipoProduto.slug, "smartphone")
    assert.ok(compativel.linhas.some((l) => l.codigo === "camera_ois"))
    assert.ok(compativel.linhas.some((l) => l.codigo === "protecao_ip"))
  }
})

test("importador CSV valida colunas opcionais de taxonomia e rejeita nível incompatível com tipo", () => {
  const csvValido = [
    "produtoId;lojaId;urlAfiliado;termoBusca;departamentoSlug;tipoProdutoSlug;nivelContextualSlug",
    "mondial-afn-40-bi;mercadolivre;https://meli.la/abc123;Air Fryer Mondial;casa-e-cozinha;air-fryer;essencial",
  ].join("\n")
  const ok = importarCsvAfiliados(csvValido)
  assert.equal(ok.validas, 1)
  assert.equal(ok.invalidas, 0)

  const csvNivelInvalido = [
    "produtoId;lojaId;departamentoSlug;tipoProdutoSlug;nivelContextualSlug",
    "mondial-afn-40-bi;mercadolivre;casa-e-cozinha;air-fryer;workstation",
  ].join("\n")
  const bad = importarCsvAfiliados(csvNivelInvalido)
  assert.equal(bad.invalidas, 1)
})

test("gerador de blueprint de expansão valida novo TipoProduto e o cria em status em_expansao", () => {
  const bp = gerarBlueprintTipoProduto({
    slug: "monitor-produtividade",
    nome: "Monitor",
    nomePlural: "Monitores",
    departamentoSlug: "tecnologia-e-eletronicos",
    descricao: "Monitores para trabalho e estudo avaliados por painel IPS, resolução e ergonomia.",
    niveisTexto: "Entrada\nIntermediário\nProfissional",
    atributosTexto:
      "tamanho_pol|Tamanho (pol)|numero|pol\npainel|Painel|enum\najuste_altura|Ajuste de altura|booleano",
  })
  assert.equal(bp.valido, true)
  assert.ok(bp.snippetTs?.includes('"status": "em_expansao"'))
  assert.equal(getTodosTiposProduto().length, 63)
})

test("todos os 6 temas editoriais possuem no mínimo 9 guias publicados e 9 listas distintas", () => {
  const guiasPub = getGuiasPublicados()
  const ranksPub = getRankingsPublicados()

  assert.equal(guiasPub.length, 54)
  for (const tema of TEMAS_EDITORIAIS) {
    const belongs = (x: { categoriaSlug: string }) =>
      tema.categoriasSlugs.includes(x.categoriaSlug)
    const guiasCount = guiasPub.filter(belongs).length
    const listasCount =
      ranksPub.filter(belongs).length +
      comparativos.filter(belongs).length +
      comparacoesMultiplas.filter(belongs).length +
      selecoesNecessidade.filter(belongs).length +
      selecoesOrcamento.filter(belongs).length +
      alternativasProdutos.filter(belongs).length +
      analisesIndividuais.filter(belongs).length

    assert.ok(
      guiasCount >= 9,
      `Tema "${tema.slug}" tem apenas ${guiasCount} guias (mínimo: 9)`
    )
    assert.ok(
      listasCount >= 9,
      `Tema "${tema.slug}" tem apenas ${listasCount} listas (mínimo: 9)`
    )
  }
})
