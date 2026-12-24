import Link from "next/link"
import { ChevronRight } from "lucide-react"

export type BreadcrumbItem = {
  name: string
  path: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Caminho de navegação" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="size-3.5 text-slate-400"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-slate-900">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-teal-800 hover:underline underline-offset-2"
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
