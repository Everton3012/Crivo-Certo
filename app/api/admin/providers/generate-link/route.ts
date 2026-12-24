import { z } from "zod"
import { getProvider } from "@/lib/affiliates/providers/registry"
import { isAdminAuthenticated } from "@/lib/auth/admin"
import { LojaIdSchema } from "@/lib/validators/catalogo"

const GenerateLinkSchema = z.object({
  lojaId: LojaIdSchema,
  originUrl: z.string().trim().min(1).max(2048),
  subIds: z.array(z.string().trim().min(1).max(32)).max(5).optional(),
})

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado." }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "JSON inválido." }, { status: 400 })
  }

  const parsed = GenerateLinkSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Informe lojaId e originUrl válidos." },
      { status: 400 }
    )
  }

  const provider = getProvider(parsed.data.lojaId)
  const result = await provider.generateAffiliateLink(parsed.data.originUrl, {
    subIds: parsed.data.subIds,
  })
  return Response.json(result)
}
