import { z } from "zod"
import { isAdminAuthenticated } from "@/lib/auth/admin"
import { gerarBlueprintTipoProduto } from "@/lib/discovery"

const TaxonomyBlueprintRequestSchema = z.object({
  slug: z.string().trim().min(2).max(80),
  nome: z.string().trim().min(2).max(80),
  nomePlural: z.string().trim().min(2).max(80),
  departamentoSlug: z.string().trim().min(2).max(80),
  descricao: z.string().trim().min(10).max(240),
  niveisTexto: z.string().trim().min(4).max(1000),
  atributosTexto: z.string().trim().min(6).max(2000),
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

  const parsed = TaxonomyBlueprintRequestSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Preencha todos os campos do tipo de produto corretamente." },
      { status: 400 }
    )
  }

  const result = gerarBlueprintTipoProduto(parsed.data)
  return Response.json(result, { status: result.valido ? 200 : 422 })
}
