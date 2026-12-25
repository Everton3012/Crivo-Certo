import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  aplicarAtualizacoesNoArquivoLinks,
  gerarLotePendentesLoja,
  type AtualizacaoLinkLote,
} from "../lib/affiliates/batch-workflow"
import { ShopeeProvider } from "../lib/affiliates/providers/shopee"
import { loadEnvLocal } from "./load-env-local"

async function main() {
  loadEnvLocal()

  const dryRun = process.argv.includes("--dry-run")
  const limitArg = process.argv.find((a) => a.startsWith("--limit="))
  const limit = limitArg ? Math.max(1, Number(limitArg.split("=")[1]) || 47) : 47

  const status = ShopeeProvider.getConfigStatus(process.env)
  if (!status.configured) {
    console.error(
      "Shopee Affiliate Open API não configurada. Defina SHOPEE_APP_ID e SHOPEE_APP_SECRET no arquivo .env.local e tente novamente."
    )
    console.error(`Variáveis ausentes: ${status.envVarsMissing.join(", ")}`)
    process.exit(1)
  }

  const lote = gerarLotePendentesLoja("shopee")
  if (lote.totalPendentes === 0) {
    console.log("Todos os produtos já possuem link oficial da Shopee configurado!")
    return
  }

  const alvo = lote.itens.slice(0, limit)
  console.log(
    `Consultando Shopee Affiliate Open API para ${alvo.length} produto(s) pendente(s)${dryRun ? " (DRY RUN)" : ""}...`
  )

  const atualizacoes: AtualizacaoLinkLote[] = []
  const falhas: string[] = []

  for (const item of alvo) {
    const search = await ShopeeProvider.searchProducts(
      item.produtoNome,
      1,
      process.env
    )

    let linkAfiliado: string | undefined

    if (search.status === "ok" && search.items.length > 0) {
      const primeiro = search.items[0]
      if (primeiro.urlAfiliado) {
        linkAfiliado = primeiro.urlAfiliado
      } else {
        const gen = await ShopeeProvider.generateAffiliateLink(
          primeiro.urlOriginal,
          { subIds: ["crivocerto", item.produtoId], env: process.env }
        )
        if (gen.status === "ok" && gen.affiliateUrl) {
          linkAfiliado = gen.affiliateUrl
        }
      }
    } else {
      // Fallback oficial: gera shortLink rastreado apontando para a busca oficial na Shopee
      const genSearch = await ShopeeProvider.generateAffiliateLink(
        item.urlOficial,
        { subIds: ["crivocerto", item.produtoId], env: process.env }
      )
      if (genSearch.status === "ok" && genSearch.affiliateUrl) {
        linkAfiliado = genSearch.affiliateUrl
      }
    }

    if (linkAfiliado && ShopeeProvider.validateAffiliateUrl(linkAfiliado).valido) {
      atualizacoes.push({
        produtoId: item.produtoId,
        lojaId: "shopee",
        urlAfiliado: linkAfiliado,
      })
      console.log(`  [OK] ${item.produtoId} -> ${linkAfiliado}`)
    } else {
      falhas.push(`${item.produtoId}: não foi possível obter link oficial da Shopee.`)
      console.warn(`  [PENDENTE] ${item.produtoId}`)
    }
  }

  if (dryRun) {
    console.log(
      `\nDRY RUN concluído: ${atualizacoes.length} links válidos prontos, ${falhas.length} pendentes. Nenhum arquivo alterado.`
    )
    return
  }

  if (atualizacoes.length > 0) {
    const linksPath = resolve(process.cwd(), "data/links-afiliados.ts")
    const conteudoAtual = readFileSync(linksPath, "utf8")
    const { conteudo, aplicados } = aplicarAtualizacoesNoArquivoLinks(
      conteudoAtual,
      atualizacoes
    )
    writeFileSync(linksPath, conteudo, "utf8")
    console.log(
      `\nGravados ${aplicados} link(s) oficiais da Shopee em data/links-afiliados.ts.`
    )
  }

  if (falhas.length > 0) {
    console.warn(`Pendentes (${falhas.length}): ${falhas.join(" | ")}`)
  }
  console.log("Execute `npm test` para validar todos os links.")
}

main().catch((err) => {
  console.error("Erro inesperado no sync da Shopee:", err)
  process.exit(1)
})
