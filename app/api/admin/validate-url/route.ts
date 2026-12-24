import { z } from "zod"
import { validarUrlLoja } from "@/lib/affiliates"
import { isAdminAuthenticated } from "@/lib/auth/admin"
import { LojaIdSchema } from "@/lib/validators/catalogo"

const ValidateUrlSchema = z.object({
  lojaId: LojaIdSchema,
  url: z.string().trim().min(1).max(2048),
})

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated()
  if (!authenticated) {
    return Response.json({ error: "Não autorizado." }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "JSON inválido." }, { status: 400 })
  }

  const parsed = ValidateUrlSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Informe lojaId e URL válidos." },
      { status: 400 }
    )
  }

  const resultado = validarUrlLoja(parsed.data.url, parsed.data.lojaId)
  return Response.json(resultado)
}
