import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SITE_NAME } from "@/lib/seo/site"
import { cn } from "@/lib/utils"

type SearchFormProps = {
  defaultValue?: string
  placeholder?: string
  buttonLabel?: string
  size?: "sm" | "lg"
  className?: string
  autoFocus?: boolean
}

export function SearchForm({
  defaultValue = "",
  placeholder = "O que você está procurando? Ex: air fryer, notebook para estudar...",
  buttonLabel = "Buscar",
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
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
            size === "lg" ? "left-4 size-5" : "left-3.5 size-4"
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
            "w-full rounded-xl border border-input bg-card text-foreground placeholder:text-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25",
            size === "lg"
              ? "h-12 pr-4 pl-11 text-base"
              : "h-10 pr-3 pl-10 text-sm"
          )}
        />
      </div>
      <Button
        type="submit"
        size={size === "lg" ? "lg" : "default"}
        className={cn(
          "shrink-0 font-bold",
          size === "lg"
            ? "h-12 min-h-[44px] w-full px-6 text-sm sm:w-auto"
            : "h-10 min-h-[40px] px-4 text-sm"
        )}
      >
        {buttonLabel}
      </Button>
    </form>
  )
}
