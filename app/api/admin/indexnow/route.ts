import { NextResponse } from "next/server"
import { z } from "zod"
import { isAdminAuthenticated } from "@/lib/auth/admin"
import { submitIndexNowUrls } from "@/lib/seo/indexnow"

const IndexNowBodySchema = z.object({
  urls: z.array(z.string().url()).min(1).max(1000),
  dryRun: z.boolean().optional(),
})

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated()
  if (!authenticated) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 })
  }

  const parsed = IndexNowBodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Payload inválido.", detalhes: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const result = await submitIndexNowUrls(parsed.data.urls, {
    dryRun: parsed.data.dryRun ?? false,
  })

  // Não vaza o valor da chave na resposta administrativa
  return NextResponse.json(
    {
      ok: result.ok,
      status: result.status,
      httpStatus: result.httpStatus,
      submittedCount: result.submittedCount,
      rejectedCount: result.rejectedUrls.length,
      rejectedUrls: result.rejectedUrls.slice(0, 20),
      message: result.message,
    },
    { status: result.ok ? 200 : result.status === "not_configured" ? 503 : 422 }
  )
}
