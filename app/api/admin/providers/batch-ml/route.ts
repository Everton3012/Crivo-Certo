import { NextResponse } from "next/server"
import { z } from "zod"
import {
  gerarLotePendentesLoja,
  processarRetornoLoteLinks,
} from "@/lib/affiliates/batch-workflow"
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/auth/admin"
import { LojaIdSchema } from "@/lib/validators/catalogo"

const BatchSchema = z.object({
  lojaId: LojaIdSchema.default("mercadolivre"),
  produtoIdsNaOrdem: z.array(z.string().min(1)).optional(),
  textoLinks: z.string().min(1),
})

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Painel administrativo desativado por falta de credenciais." },
      { status: 503 }
    )
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 })
  }

  try {
    const body = (await request.json()) as unknown
    const parsed = BatchSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Informe lojaId válido e ao menos um link para validar." },
        { status: 400 }
      )
    }

    const ordem =
      parsed.data.produtoIdsNaOrdem && parsed.data.produtoIdsNaOrdem.length > 0
        ? parsed.data.produtoIdsNaOrdem
        : gerarLotePendentesLoja(parsed.data.lojaId).itens.map(
            (i) => i.produtoId
          )

    const result = processarRetornoLoteLinks(
      parsed.data.lojaId,
      ordem,
      parsed.data.textoLinks
    )
    return NextResponse.json(result)
  } catch {
    return NextResponse.json(
      { error: "Corpo JSON inválido." },
      { status: 400 }
    )
  }
}
