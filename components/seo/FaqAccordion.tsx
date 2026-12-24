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
        <div className="border-t-2 border-[#111111] pt-4">
          <span className="rubric text-[#A63429]">Dúvidas comuns</span>
          <Heading className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#111111] sm:text-3xl">
            {title}
          </Heading>
        </div>
      )}
      <div
        className={cn(
          title ? "mt-6" : "",
          "divide-y divide-[#D6D1C7] border-y border-[#D6D1C7]"
        )}
      >
        {items.map((item) => (
          <details key={item.pergunta} className="group">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium leading-snug text-[#111111] transition-colors marker:content-none hover:text-[#A63429] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]">
              <span>{item.pergunta}</span>
              <span
                className="flex size-7 shrink-0 items-center justify-center text-[#111111] transition-transform duration-200 group-open:rotate-45 group-open:text-[#A63429]"
                aria-hidden="true"
              >
                <Plus className="size-4" />
              </span>
            </summary>
            <div className="max-w-[65ch] pb-5 text-[15px] leading-7 text-[#3A3936]">
              {item.resposta}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
