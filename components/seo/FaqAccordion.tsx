import { ChevronDown } from "lucide-react"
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
        <div className="mb-5">
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
            Tire suas dúvidas
          </span>
          <Heading className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#1F2937] sm:text-3xl">
            {title}
          </Heading>
        </div>
      )}
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.pergunta}
            className="group rounded-2xl border border-slate-200 bg-white shadow-2xs transition-colors open:border-blue-200 open:bg-blue-50/25"
          >
            <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-bold leading-snug text-[#1F2937] transition-colors marker:content-none hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]">
              <span>{item.pergunta}</span>
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#475569] transition-all duration-200 group-open:rotate-180 group-open:bg-[#2563EB] group-open:text-white"
                aria-hidden="true"
              >
                <ChevronDown className="size-4" />
              </span>
            </summary>
            <div className="max-w-[68ch] px-5 pb-5 text-[15px] leading-relaxed text-[#475569]">
              {item.resposta}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
