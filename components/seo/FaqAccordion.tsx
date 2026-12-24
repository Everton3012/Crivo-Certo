import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

export type FaqItem = {
  pergunta: string
  resposta: string
}

type FaqAccordionProps = {
  items: FaqItem[]
  title?: string
  headingLevel?: "h2" | "h3"
  className?: string
}

export function FaqAccordion({
  items,
  title = "Perguntas frequentes",
  headingLevel = "h2",
  className,
}: FaqAccordionProps) {
  if (items.length === 0) return null

  const Heading = headingLevel

  return (
    <div className={cn(className)}>
      {title && (
        <Heading className="font-editorial text-2xl font-bold tracking-tight text-[#182026]">
          {title}
        </Heading>
      )}
      <div className={cn(title ? "mt-4" : "", "space-y-2.5")}>
        {items.map((item) => (
          <details
            key={item.pergunta}
            className="group overflow-hidden rounded-xl border border-[#E5DFD5] bg-white transition-colors open:border-[#0F4C5C]/45 open:shadow-2xs"
          >
            <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[15px] font-semibold leading-snug text-[#182026] transition-colors marker:content-none hover:bg-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C5C]">
              <span>{item.pergunta}</span>
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#0F4C5C] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#0F4C5C] group-open:text-white"
                aria-hidden="true"
              >
                <Plus className="size-4" />
              </span>
            </summary>
            <div className="border-t border-[#F2EFE9] px-5 pt-3 pb-4 text-sm leading-7 text-[#2C363F]">
              {item.resposta}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
