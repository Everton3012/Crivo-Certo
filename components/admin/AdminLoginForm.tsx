"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AdminLoginForm() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = (await res.json()) as { error?: string }

      if (!res.ok) {
        setError(data.error ?? "Falha ao autenticar.")
        setLoading(false)
        return
      }

      setPassword("")
      router.refresh()
    } catch {
      setError("Erro de comunicação ao autenticar.")
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6"
    >
      <div className="flex items-center gap-2 text-primary">
        <Lock className="size-5" aria-hidden="true" />
        <h1 className="font-heading text-xl font-bold text-foreground">
          Acesso Administrativo
        </h1>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Informe a senha configurada na variável{" "}
        <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-xs text-foreground">
          ADMIN_PASSWORD
        </code>{" "}
        para visualizar o painel editorial.
      </p>

      <div className="mt-5">
        <label
          htmlFor="admin-password"
          className="block text-sm font-medium text-foreground"
        >
          Senha administrativa
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-input bg-surface-subtle px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" disabled={loading} className="mt-5 w-full">
        {loading ? "Verificando..." : "Entrar no painel"}
      </Button>
    </form>
  )
}
