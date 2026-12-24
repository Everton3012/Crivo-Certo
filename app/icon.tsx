import { ImageResponse } from "next/og"
import { BRAND_COLORS } from "@/lib/brand"

export const size = {
  width: 32,
  height: 32,
}
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "2px",
          background: BRAND_COLORS.ink,
        }}
      >
        <svg width="26" height="26" viewBox="0 0 36 36" fill="none">
          <rect
            x="3"
            y="3"
            width="30"
            height="30"
            stroke={BRAND_COLORS.paper}
            strokeWidth="1.4"
            strokeOpacity="0.3"
          />
          <path
            d="M9.5 18.5L15 24L26 12"
            stroke={BRAND_COLORS.paper}
            strokeWidth="3.2"
            strokeLinecap="square"
          />
          <rect
            x="24"
            y="23"
            width="5.5"
            height="5.5"
            fill={BRAND_COLORS.seal}
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
