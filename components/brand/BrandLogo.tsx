import {
  DEFAULT_BRAND_SUBTITLE,
  getBrandName,
} from "@/lib/brand"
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

  const bgFill = isMono
    ? isDark
      ? "#FAF8F4"
      : "#182026"
    : "#0F4C5C"
  const outerStroke = isMono
    ? isDark
      ? "#182026"
      : "#FAF8F4"
    : "#FAF8F4"
  const facetFill = isMono
    ? isDark
      ? "rgba(24,32,38,0.14)"
      : "rgba(250,248,244,0.14)"
    : "#0A3844"
  const accentDot = isMono
    ? isDark
      ? "#182026"
      : "#FAF8F4"
    : "#C85A3A"

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", sizeClass)}
    >
      <rect width="40" height="40" rx="11" fill={bgFill} />
      {/* Faceted editorial prism / precision lens */}
      <path
        d="M20 7.5L30.5 13.6V26.4L20 32.5L9.5 26.4V13.6L20 7.5Z"
        fill={facetFill}
        stroke={outerStroke}
        strokeWidth="1.5"
        strokeOpacity="0.32"
      />
      {/* Integrated check facet */}
      <path
        d="M14.2 20.6L18.2 24.6L26.2 15.8"
        stroke={outerStroke}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Coral editorial precision mark */}
      <circle cx="28.2" cy="11.8" r="2.6" fill={accentDot} />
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
  const titleColor = isDark ? "text-[#FAF8F4]" : "text-[#182026]"
  const subtitleColor = isDark ? "text-[#BAC4CD]" : "text-[#4B5762]"

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <EmblemSvg variant={variant} tone={tone} sizeClass={sizeClass} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-editorial font-bold tracking-tight",
            variant === "compact" ? "text-base" : "text-lg",
            titleColor
          )}
        >
          {brandName}
        </span>
        {variant === "primary" && (
          <span
            className={cn(
              "mt-0.5 hidden text-[11px] font-medium tracking-wide sm:block",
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
