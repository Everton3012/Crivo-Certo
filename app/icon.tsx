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
          borderRadius: "10px",
          background: BRAND_COLORS.blue,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
          <path
            d="M10.5 21L17 27L29.5 13.5"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="28" r="4.2" fill={BRAND_COLORS.yellow} />
        </svg>
      </div>
    ),
    { ...size }
  )
}
