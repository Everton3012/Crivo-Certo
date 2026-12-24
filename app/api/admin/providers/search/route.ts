import { z } from "zod"
import { getProvider } from "@/lib/affiliates/providers/registry"
import { isAdminAuthenticated } from "@/lib/auth/admin"
import { LojaIdSchema } from "@/lib/validators/catalogo"

const SearchProviderSchema = z.object({
  lojaId: LojaIdSchema,
  query: z.string().trim().min(2).max(120),
  limit: z.number().int().min(1).max(20).optional(),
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

  const parsed = SearchProviderSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Informe lojaId e query válidos." },
      { status: 400 }
    )
  }

  const provider = getProvider(parsed.data.lojaId)
  const result = await provider.searchProducts(
    parsed.data.query,
    parsed.data.limit ?? 8
  )
  return Response.json(result)
}
