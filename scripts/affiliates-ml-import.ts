import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  aplicarAtualizacoesNoArquivoLinks,
  gerarLotePendentesLoja,
  processarRetornoLoteLinks,
} from "../lib/affiliates/batch-workflow"

function main() {
  const argFile = process.argv[2]?.trim()
  const inputPath = resolve(
    process.cwd(),
    argFile || "data/ml-links-gerados.txt"
  )

  if (!existsSync(inputPath)) {
    console.error(`Arquivo de links não encontrado: ${inputPath}`)
    console.error(
      "Crie o arquivo data/ml-links-gerados.txt com os links gerados no Link Builder do Mercado Livre (1 por linha) ou informe o caminho: npm run affiliates:ml-import -- caminho/do/arquivo.txt"
    )
    process.exit(1)
  }

  const ordemPath = resolve(process.cwd(), "data/ml-lote-ordem.json")
  let produtoIdsNaOrdem: string[]
  if (existsSync(ordemPath)) {
    const parsed = JSON.parse(readFileSync(ordemPath, "utf8")) as {
      produtoIds?: string[]
    }
    produtoIdsNaOrdem = parsed.produtoIds ?? []
  } else {
    produtoIdsNaOrdem = gerarLotePendentesLoja("mercadolivre").itens.map(
      (i) => i.produtoId
    )
  }

  const texto = readFileSync(inputPath, "utf8")
  const resultado = processarRetornoLoteLinks(
    "mercadolivre",
    produtoIdsNaOrdem,
    texto
  )

  if (resultado.erros.length > 0) {
    console.error("Foram encontrados problemas na validação do lote:")
    for (const err of resultado.erros) {
      console.error(`  - ${err}`)
    }
    if (resultado.validas === 0) {
      process.exit(1)
    }
    console.error(
      "\nNenhum arquivo foi alterado porque há linhas inválidas. Corrija as linhas acima e rode novamente."
    )
    process.exit(1)
  }

  const linksPath = resolve(process.cwd(), "data/links-afiliados.ts")
  const conteudoAtual = readFileSync(linksPath, "utf8")
  const { conteudo, aplicados, naoEncontrados } =
    aplicarAtualizacoesNoArquivoLinks(conteudoAtual, resultado.atualizacoes)

  writeFileSync(linksPath, conteudo, "utf8")

  console.log(
    `Sucesso! ${aplicados} link(s) oficiais do Mercado Livre gravados em data/links-afiliados.ts (modo ${resultado.modoDetectado}).`
  )
  if (naoEncontrados.length > 0) {
    console.warn(`Produtos não encontrados no mapa: ${naoEncontrados.join(", ")}`)
  }
  console.log("Agora execute `npm test` para confirmar 100% de integridade e allowlist.")
}

main()
