import { createHash, timingSafeEqual } from "node:crypto"
import { auditarLinksAfiliados } from "@/lib/affiliates/link-manager"
import { getProvidersStatusReport } from "@/lib/affiliates/providers/registry"
import { validarIntegridadeCatalogo } from "@/lib/catalogo"
import { validarIntegridadeTaxonomia } from "@/lib/discovery"

export const dynamic = "force-dynamic"

function safeBearerEquals(authHeader: string | null, secret: string): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false
  const provided = authHeader.slice(7).trim()
  if (!provided) return false
  const hashA = createHash("sha256").update(provided, "utf8").digest()
  const hashB = createHash("sha256").update(secret, "utf8").digest()
  return timingSafeEqual(hashA, hashB)
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim()
  if (!secret || secret.length < 16) {
    return Response.json(
      {
        error:
          "Cron desativado (fail-closed): configure CRON_SECRET com ao menos 16 caracteres.",
      },
      { status: 503 }
    )
  }

  const authHeader = request.headers.get("authorization")
  if (!safeBearerEquals(authHeader, secret)) {
    return Response.json({ error: "Não autorizado." }, { status: 401 })
  }

  const integridade = validarIntegridadeCatalogo()
  const taxonomia = validarIntegridadeTaxonomia()
  const links = auditarLinksAfiliados()
  const provedores = getProvidersStatusReport().map((p) => ({
    lojaId: p.lojaId,
    status: p.status,
    configured: p.configured,
  }))

  return Response.json({
    ok: integridade.valido && taxonomia.valido && links.totalInvalidos === 0,
    executedAt: new Date().toISOString(),
    integridade: {
      valido: integridade.valido,
      erros: integridade.erros,
    },
    taxonomia: {
      valido: taxonomia.valido,
      erros: taxonomia.erros,
    },
    links: {
      totalOfertas: links.totalOfertas,
      configurados: links.totalConfigurados,
      pendentes: links.totalPendentes,
      invalidos: links.totalInvalidos,
      percentualGeral: links.percentualGeral,
    },
    provedores,
  })
}
