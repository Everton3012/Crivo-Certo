"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <span className="inline-flex rounded-full bg-[#FFF1EE] px-3 py-1 text-xs font-bold text-[#C2410C]">
        Erro inesperado
      </span>
      <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-[#1F2937]">
        Não foi possível carregar esta página
      </h1>
      <p className="mt-3 text-base text-slate-600">
        Ocorreu uma falha temporária ao exibir este conteúdo. Você pode tentar
        novamente ou voltar para a página inicial.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" onClick={reset}>
          Tentar novamente
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Voltar para a Home</Link>
        </Button>
      </div>
    </div>
  )
}
