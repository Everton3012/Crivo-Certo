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
          borderRadius: "38px",
          background: BRAND_COLORS.canvas,
          border: `6px solid ${BRAND_COLORS.border}`,
        }}
      >
        <svg width="128" height="128" viewBox="0 0 40 40" fill="none">
          <path
            d="M9.5 21.5L16.5 28L30.5 12.5"
            stroke={BRAND_COLORS.coral}
            strokeWidth="4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect
            x="26.5"
            y="25.5"
            width="5.8"
            height="5.8"
            rx="1.4"
            fill={BRAND_COLORS.gold}
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
