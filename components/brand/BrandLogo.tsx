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
  tone?: "light" | "dark"
  name?: string
  subtitle?: string
  className?: string
}

function EmblemSvg({
  variant,
  tone,
  sizeClass,
}: {
  variant: BrandLogoVariant
  tone: "light" | "dark"
  sizeClass: string
}) {
  const isMono = variant === "mono"
  const isDark = tone === "dark"

  const bgFill = isMono ? (isDark ? "#FFFFFF" : "#1F2937") : "#2563EB"
  const checkStroke = isMono ? (isDark ? "#0F172A" : "#FFFFFF") : "#FFFFFF"
  const sparkFill = isMono ? (isDark ? "#2563EB" : "#FFFFFF") : "#FACC15"

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", sizeClass)}
    >
      <rect width="40" height="40" rx="12" fill={bgFill} />
      {/* Check amigável arredondado */}
      <path
        d="M11.5 20.8L17.2 26.2L28.5 14.5"
        stroke={checkStroke}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ponto de destaque amarelo acolhedor */}
      <circle cx="29.5" cy="27.5" r="3.6" fill={sparkFill} />
    </svg>
  )
}

export function BrandLogo({
  variant = "primary",
  tone = "light",
  name,
  subtitle = DEFAULT_BRAND_SUBTITLE,
  className,
}: BrandLogoProps) {
  const brandName = name ?? getBrandName()
  const isDark = tone === "dark"

  if (variant === "icon") {
    return (
      <EmblemSvg
        variant="icon"
        tone={tone}
        sizeClass={cn("size-9", className)}
      />
    )
  }

  const sizeClass = variant === "compact" ? "size-8" : "size-9"
  const titleColor = isDark ? "text-white" : "text-[#1F2937]"
  const subtitleColor = isDark ? "text-slate-300" : "text-[#475569]"

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <EmblemSvg variant={variant} tone={tone} sizeClass={sizeClass} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-extrabold tracking-tight",
            variant === "compact" ? "text-lg" : "text-xl",
            titleColor
          )}
        >
          {brandName}
        </span>
        {variant === "primary" && (
          <span
            className={cn(
              "mt-0.5 hidden text-[11px] font-medium sm:block",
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
