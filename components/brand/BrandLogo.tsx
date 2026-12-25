import { DEFAULT_BRAND_SUBTITLE, getBrandName } from "@/lib/brand"
import { cn } from "@/lib/utils"

export type BrandLogoVariant =
  | "primary"
  | "horizontal"
  | "compact"
  | "mono"
  | "icon"

type BrandLogoProps = {
  variant?: BrandLogoVariant
  tone?: "auto" | "light" | "dark"
  name?: string
  subtitle?: string
  className?: string
}

function EmblemSvg({
  variant,
  sizeClass,
}: {
  variant: BrandLogoVariant
  sizeClass: string
}) {
  const isMono = variant === "mono"

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", sizeClass)}
    >
      {/* Emblema editorial Revista Noturna: carvão com corte geométrico Coral Brasa */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill={isMono ? "currentColor" : "#18181B"}
        stroke={isMono ? "none" : "#2E2E36"}
        strokeWidth="1.5"
      />
      {/* Faixa diagonal de crivo / seleção editorial */}
      <path
        d="M11 21.5L17 27.2L29.5 13.5"
        stroke={isMono ? "#111113" : "#FF6B4A"}
        strokeWidth="3.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Ponto de precisão dourado */}
      <rect
        x="26.5"
        y="25.5"
        width="5.5"
        height="5.5"
        rx="1.5"
        fill={isMono ? "#111113" : "#FBBF24"}
      />
    </svg>
  )
}

function splitBrandWords(brandName: string): [string, string | null] {
  const parts = brandName.trim().split(/\s+/)
  if (parts.length < 2) return [brandName, null]
  return [parts.slice(0, -1).join(" "), parts[parts.length - 1]]
}

export function BrandLogo({
  variant = "primary",
  tone = "auto",
  name,
  subtitle = DEFAULT_BRAND_SUBTITLE,
  className,
}: BrandLogoProps) {
  const brandName = name ?? getBrandName()
  const [firstPart, accentWord] = splitBrandWords(brandName)

  if (variant === "icon") {
    return (
      <EmblemSvg variant="icon" sizeClass={cn("size-9", className)} />
    )
  }

  const sizeClass = variant === "compact" ? "size-8" : "size-9"
  const titleColor =
    tone === "dark"
      ? "text-[#F4F4F5]"
      : tone === "light"
        ? "text-[#18181B]"
        : "text-foreground"
  const accentColor =
    tone === "dark"
      ? "text-[#FF6B4A]"
      : tone === "light"
        ? "text-[#D9482B]"
        : "text-primary"
  const subtitleColor =
    tone === "dark"
      ? "text-[#A1A1AA]"
      : tone === "light"
        ? "text-[#52525B]"
        : "text-muted-foreground"

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <EmblemSvg variant={variant} sizeClass={sizeClass} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-bold tracking-tight",
            variant === "compact" ? "text-lg" : "text-xl",
            titleColor
          )}
        >
          {firstPart}
          {accentWord ? (
            <>
              {" "}
              <span className={accentColor}>{accentWord}</span>
            </>
          ) : null}
        </span>
        {variant === "primary" && (
          <span
            className={cn(
              "mt-0.5 hidden font-mono text-[10px] font-medium uppercase tracking-wider sm:block",
              subtitleColor
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  )
}
