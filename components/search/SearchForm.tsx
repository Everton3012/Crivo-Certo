import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SITE_NAME } from "@/lib/seo/site"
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
  placeholder = "Buscar air fryer, celular, notebook...",
  size = "sm",
  className,
  autoFocus = false,
}: SearchFormProps) {
  return (
    <form
      action="/buscar"
      method="GET"
      role="search"
      aria-label={`Buscar no ${SITE_NAME}`}
      className={cn(
        "flex w-full gap-2",
        size === "lg" ? "flex-col sm:flex-row sm:items-center" : "items-center",
        className
      )}
    >
      <div className="relative flex-1">
        <Search
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#4B5762]",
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
            "w-full rounded-xl border border-[#C9C1B4] bg-white text-[#182026] placeholder:text-[#5B6773] transition-colors focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20",
            size === "lg"
              ? "h-12 pr-4 pl-11 text-base shadow-2xs"
              : "h-10 pr-3 pl-9 text-sm"
          )}
        />
      </div>
      <Button
        type="submit"
        size={size === "lg" ? "lg" : "default"}
        className={cn(
          "shrink-0 rounded-xl bg-[#0F4C5C] font-semibold text-white hover:bg-[#0A3844]",
          size === "lg"
            ? "h-12 min-h-[44px] w-full px-6 text-sm sm:w-auto"
            : "h-10 min-h-[40px] px-4"
        )}
      >
        Buscar
      </Button>
    </form>
  )
}
