import { getIndexNowConfig } from "@/lib/seo/indexnow"

export const dynamic = "force-dynamic"

export async function GET() {
  const config = getIndexNowConfig()

  if (!config.configured || !config.key) {
    return new Response("IndexNow key not configured.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    })
  }

  return new Response(config.key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
