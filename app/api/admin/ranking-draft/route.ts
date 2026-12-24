import {
  DraftRankingInputSchema,
  gerarRascunhoRanking,
} from "@/lib/rankings/draft-builder"
import { isAdminAuthenticated } from "@/lib/auth/admin"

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

  const parsed = DraftRankingInputSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      {
        error: "Dados inválidos para rascunho de ranking.",
        detalhes: parsed.error.issues.map(
          (i) => `${i.path.join(".") || "campo"}: ${i.message}`
        ),
      },
      { status: 400 }
    )
  }

  const result = gerarRascunhoRanking(parsed.data)
  return Response.json(result, { status: result.valido ? 200 : 400 })
}
