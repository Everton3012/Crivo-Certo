import { gerarConteudoAdsTxt } from "@/lib/ads/config"

export const dynamic = "force-dynamic"

export async function GET() {
  const body = gerarConteudoAdsTxt()
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
