import { getEstatisticasCatalogo } from "@/lib/catalogo"

export const dynamic = "force-dynamic"

export async function GET() {
  const stats = getEstatisticasCatalogo()
  return Response.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    catalog: {
      categoriasAtivas: stats.categoriasAtivas,
      rankingsPublicados: stats.rankingsPublicados,
      produtos: stats.produtosTotal,
      guiasPublicados: stats.guiasPublicados,
      comparativosPublicados: stats.comparativosPublicados,
    },
  })
}
