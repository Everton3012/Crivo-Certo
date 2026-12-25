import Link from "next/link"
import { SearchForm } from "@/components/search/SearchForm"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
        Erro 404
      </span>
      <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-base text-slate-600">
        O conteúdo que você procurou não existe, foi movido ou ainda não foi
        publicado. Tente buscar pelo nome do produto ou explore nossos rankings.
      </p>

      <div className="mx-auto mt-8 max-w-md">
        <SearchForm placeholder="Buscar air fryer, celular, notebook..." size="lg" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="default">
          <Link href="/">Voltar para a Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/explorar">Explorar Catálogo</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/rankings">Ver Rankings</Link>
        </Button>
      </div>
    </div>
  )
}
