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
          borderRadius: "8px",
          background: BRAND_COLORS.canvas,
          border: `1.5px solid ${BRAND_COLORS.border}`,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
          <path
            d="M9.5 21.5L16.5 28L30.5 12.5"
            stroke={BRAND_COLORS.coral}
            strokeWidth="4.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect
            x="26.5"
            y="25.5"
            width="6"
            height="6"
            rx="1.5"
            fill={BRAND_COLORS.gold}
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
