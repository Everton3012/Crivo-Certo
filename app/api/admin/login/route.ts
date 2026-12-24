import { NextResponse } from "next/server"
import { z } from "zod"
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/auth/admin"

const LoginSchema = z.object({
  password: z.string().min(1).max(200),
})

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Painel administrativo desativado: configure ADMIN_PASSWORD e ADMIN_SESSION_SECRET (mín. 16 caracteres).",
      },
      { status: 503 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 })
  }

  const parsed = LoginSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Senha obrigatória." }, { status: 400 })
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    return NextResponse.json({ error: "Credenciais inválidas." }, { status: 401 })
  }

  const token = createSessionToken()
  const response = NextResponse.json({ ok: true })
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  })

  return response
}
