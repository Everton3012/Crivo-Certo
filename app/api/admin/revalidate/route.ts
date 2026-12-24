import { revalidatePath } from "next/cache"
import { z } from "zod"
import { isAdminAuthenticated } from "@/lib/auth/admin"

const ALLOWED_STATIC_PATHS = new Set([
  "/",
  "/explorar",
  "/departamentos",
  "/rankings",
  "/categorias",
  "/guias",
  "/comparativos",
  "/comparar",
  "/para",
  "/orcamento",
  "/alternativas",
  "/analises",
  "/selecoes",
  "/sitemap.xml",
])

const RevalidateSchema = z.object({
  paths: z.array(z.string().trim().min(1).max(160)).min(1).max(10),
})

function isPathAllowed(path: string): boolean {
  if (ALLOWED_STATIC_PATHS.has(path)) return true
  return /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(path) && !path.startsWith("/admin") && !path.startsWith("/api")
}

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

  const parsed = RevalidateSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: "Informe paths válidos." }, { status: 400 })
  }

  const revalidated: string[] = []
  const rejected: string[] = []

  for (const path of parsed.data.paths) {
    if (!isPathAllowed(path)) {
      rejected.push(path)
      continue
    }
    revalidatePath(path)
    revalidated.push(path)
  }

  return Response.json({
    ok: rejected.length === 0,
    revalidated,
    rejected,
    timestamp: new Date().toISOString(),
  })
}
