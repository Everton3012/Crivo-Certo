import { writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { gerarLotePendentesLoja } from "../lib/affiliates/batch-workflow"

const TAMANHO_BLOCO = 25

function main() {
  const lote = gerarLotePendentesLoja("mercadolivre", TAMANHO_BLOCO)

  if (lote.totalPendentes === 0) {
    console.log(
      "Todos os produtos do catálogo já possuem link de afiliado do Mercado Livre configurado!"
    )
    return
  }

  const lines: string[] = [
    "# ============================================================================",
    `# CRIVO CERTO — LOTE MERCADO LIVRE (${lote.totalPendentes} PRODUTOS PENDENTES)`,
    "# ============================================================================",
    "# PASSO A PASSO (3 MINUTOS, 100% OFICIAL):",
    "# 1. Acesse o Link Builder oficial: https://www.mercadolivre.com.br/afiliados",
    "# 2. Copie TODAS as URLs de um bloco abaixo e cole no Link Builder oficial",
    "#    usando a sua etiqueta (ex.: crivo-certo).",
    "# 3. Copie os links curtos gerados (meli.la ou mercadolivre.com/sec/...)",
    "#    na MESMA ORDEM e salve em: data/ml-links-gerados.txt",
    "#    (Se fizer em 2 blocos, cole o Bloco 1 e logo abaixo o Bloco 2 no mesmo arquivo.)",
    "# 4. Rode: npm run affiliates:ml-import",
    "# 5. Rode: npm test",
    "# ============================================================================",
    "",
  ]

  for (const bloco of lote.blocos) {
    lines.push(
      `# ---------- BLOCO ${bloco.numero} (itens ${bloco.inicio} a ${bloco.fim}) — COPIE SÓ AS URLS ABAIXO ----------`
    )
    for (const item of bloco.itens) {
      lines.push(item.urlOficial)
    }
    lines.push("")
  }

  lines.push("# ---------- REFERÊNCIA DA ORDEM (NÃO COPIAR PARA O ML) ----------")
  for (const item of lote.itens) {
    lines.push(
      `# ${String(item.indice).padStart(2, "0")}. ${item.produtoId} — ${item.produtoNome}`
    )
  }

  const txtPath = resolve(process.cwd(), "data/ml-lote-pendentes.txt")
  const ordemPath = resolve(process.cwd(), "data/ml-lote-ordem.json")

  writeFileSync(txtPath, `${lines.join("\n")}\n`, "utf8")
  writeFileSync(
    ordemPath,
    JSON.stringify(
      {
        lojaId: "mercadolivre",
        geradoEm: new Date().toISOString(),
        total: lote.totalPendentes,
        produtoIds: lote.itens.map((i) => i.produtoId),
      },
      null,
      2
    ),
    "utf8"
  )

  console.log(`Exportadas ${lote.totalPendentes} URLs pendentes do Mercado Livre em ${lote.blocos.length} bloco(s):`)
  console.log(`  - URLs para copiar no Link Builder: data/ml-lote-pendentes.txt`)
  console.log(`  - Mapa de ordem automático:         data/ml-lote-ordem.json`)
  console.log("")
  console.log("Próximo passo:")
  console.log("  1. Converta os blocos em https://www.mercadolivre.com.br/afiliados")
  console.log("  2. Salve os links curtos gerados (um por linha) em: data/ml-links-gerados.txt")
  console.log("  3. Execute: npm run affiliates:ml-import")
}

main()
