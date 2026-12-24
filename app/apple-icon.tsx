import { ImageResponse } from "next/og"
import { BRAND_COLORS } from "@/lib/brand"

export const size = {
  width: 180,
  height: 180,
}
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          background: BRAND_COLORS.ink,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 36 36" fill="none">
          <rect
            x="3"
            y="3"
            width="30"
            height="30"
            stroke={BRAND_COLORS.paper}
            strokeWidth="1.2"
            strokeOpacity="0.32"
          />
          <path
            d="M9.5 18.5L15 24L26 12"
            stroke={BRAND_COLORS.paper}
            strokeWidth="2.8"
            strokeLinecap="square"
          />
          <rect
            x="24"
            y="23"
            width="5.2"
            height="5.2"
            fill={BRAND_COLORS.seal}
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
