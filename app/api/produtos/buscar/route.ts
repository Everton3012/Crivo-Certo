import { z } from "zod"
import { buscarNoPortal } from "@/lib/catalogo"
import { buscarProdutosMlSeguro } from "@/lib/services/mercadolivre"

const QuerySchema = z.object({
  q: z.string().trim().min(1).max(100),
  live: z.enum(["0", "1"]).optional(),
})

export async function GET(request: Request) {
  const url = new URL(request.url)
  const parsed = QuerySchema.safeParse({
    q: url.searchParams.get("q") ?? "",
    live: url.searchParams.get("live") ?? undefined,
  })

  if (!parsed.success) {
    return Response.json(
      { error: "Informe um termo de busca válido (1 a 100 caracteres)." },
      { status: 400 }
    )
  }

  const local = buscarNoPortal(parsed.data.q)
  let liveMl: {
    status: "ok" | "unconfigured" | "error" | "skipped"
    items: unknown[]
    message?: string
  } = { status: "skipped", items: [] }

  if (parsed.data.live === "1") {
    liveMl = await buscarProdutosMlSeguro(parsed.data.q, 8)
  }

  return Response.json({
    termo: local.termo,
    catalogo: {
      total: local.total,
      rankings: local.rankings.map((r) => ({
        titulo: r.titulo,
        url: `/${r.categoriaSlug}/${r.slug}`,
      })),
      produtos: local.produtos.map(({ produto, ranking }) => ({
        id: produto.id,
        nome: produto.nome,
        marca: produto.marca,
        categoriaSlug: produto.categoriaSlug,
        rankingUrl: ranking
          ? `/${ranking.categoriaSlug}/${ranking.slug}#produto-${produto.id}`
          : null,
      })),
    },
    mercadoLivreApi: liveMl,
  })
}
