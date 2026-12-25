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
          <span className="inline-flex rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
            Tire suas dúvidas
          </span>
          <Heading className="font-heading mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {title}
          </Heading>
        </div>
      )}
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.pergunta}
            className="group rounded-2xl border border-border bg-card transition-colors open:border-primary/50 open:bg-surface-subtle"
          >
            <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-bold leading-snug text-foreground transition-colors marker:content-none hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span>{item.pergunta}</span>
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted-foreground transition-all duration-200 group-open:rotate-180 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground"
                aria-hidden="true"
              >
                <ChevronDown className="size-4" />
              </span>
            </summary>
            <div className="max-w-[68ch] px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">
              {item.resposta}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
