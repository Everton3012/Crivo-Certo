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

  const bgFill = isDark ? "#F7F5F0" : "#111111"
  const strokeInk = isDark ? "#111111" : "#F7F5F0"
  const sealFill = isMono ? (isDark ? "#111111" : "#F7F5F0") : "#A63429"

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", sizeClass)}
    >
      <rect width="36" height="36" rx="2" fill={bgFill} />
      {/* Precision architectural inner frame */}
      <rect
        x="4.5"
        y="4.5"
        width="27"
        height="27"
        stroke={strokeInk}
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      {/* Sharp editorial check rule */}
      <path
        d="M10.5 18.5L15.4 23.4L25.5 12.6"
        stroke={strokeInk}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Vermelho-Lacre precision square */}
      <rect x="24.5" y="23.5" width="4.5" height="4.5" fill={sealFill} />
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
        sizeClass={cn("size-8", className)}
      />
    )
  }

  const sizeClass = variant === "compact" ? "size-7" : "size-8"
  const titleColor = isDark ? "text-[#F7F5F0]" : "text-[#111111]"
  const subtitleColor = isDark ? "text-[#B5B0A6]" : "text-[#52504B]"

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <EmblemSvg variant={variant} tone={tone} sizeClass={sizeClass} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-editorial font-semibold tracking-[-0.02em]",
            variant === "compact" ? "text-[18px]" : "text-[20px]",
            titleColor
          )}
        >
          {brandName}
        </span>
        {variant === "primary" && (
          <span
            className={cn(
              "font-mono-tech mt-0.5 hidden text-[9.5px] uppercase tracking-[0.12em] sm:block",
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
