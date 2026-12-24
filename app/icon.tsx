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
          background: BRAND_COLORS.petrol,
          position: "relative",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 40 40"
          fill="none"
        >
          <path
            d="M20 6L32 13V27L20 34L8 27V13L20 6Z"
            fill={BRAND_COLORS.petrolDark}
            stroke={BRAND_COLORS.cream}
            strokeWidth="2"
            strokeOpacity="0.38"
          />
          <path
            d="M13.5 20.5L18.2 25.2L27 15.2"
            stroke={BRAND_COLORS.cream}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="10.5" r="3.4" fill={BRAND_COLORS.coral} />
        </svg>
      </div>
    ),
    { ...size }
  )
}
