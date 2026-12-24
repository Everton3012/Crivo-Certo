import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SearchFormProps = {
  defaultValue?: string
  placeholder?: string
  size?: "sm" | "lg"
  className?: string
  autoFocus?: boolean
}

export function SearchForm({
  defaultValue = "",
  placeholder = "Buscar produtos, rankings ou guias (ex.: air fryer, celular, notebook)...",
  size = "sm",
  className,
  autoFocus = false,
}: SearchFormProps) {
  return (
    <form
      action="/buscar"
      method="GET"
      role="search"
      aria-label="Buscar no Afiliados ML"
      className={cn("flex w-full items-center gap-2", className)}
    >
      <div className="relative flex-1">
        <Search
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-slate-400",
            size === "lg" ? "left-3.5 size-5" : "left-3 size-4"
          )}
          aria-hidden="true"
        />
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          placeholder={placeholder}
          aria-label="Termo de busca"
          className={cn(
            "w-full rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20",
            size === "lg"
              ? "h-12 pr-4 pl-11 text-base shadow-sm"
              : "h-9 pr-3 pl-9 text-sm"
          )}
        />
      </div>
      <Button
        type="submit"
        size={size === "lg" ? "lg" : "default"}
        className={cn(
          "shrink-0 rounded-xl font-semibold",
          size === "lg" ? "h-12 px-6 text-sm" : "h-9 px-4"
        )}
      >
        Buscar
      </Button>
    </form>
  )
}
