import { z } from "zod"
import { importarCsvAfiliados } from "@/lib/affiliates/csv-importer"
import { isAdminAuthenticated } from "@/lib/auth/admin"

const ImportCsvSchema = z.object({
  csv: z.string().min(1).max(200_000),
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

  const parsed = ImportCsvSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Envie conteúdo CSV válido (máximo 200 KB)." },
      { status: 400 }
    )
  }

  const result = importarCsvAfiliados(parsed.data.csv)
  return Response.json(result)
}
