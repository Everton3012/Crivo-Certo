import Link from "next/link"
import { ChevronRight } from "lucide-react"

export type BreadcrumbItem = {
  name: string
  path: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Caminho de navegação" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4B5762]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="size-3.5 text-[#66737F]"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-[#182026]">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-[#0F4C5C] hover:underline underline-offset-2"
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
