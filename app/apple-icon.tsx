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
          borderRadius: "40px",
          background: BRAND_COLORS.blue,
        }}
      >
        <svg width="130" height="130" viewBox="0 0 40 40" fill="none">
          <path
            d="M10.5 21L17 27L29.5 13.5"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="28" r="4" fill={BRAND_COLORS.yellow} />
        </svg>
      </div>
    ),
    { ...size }
  )
}
